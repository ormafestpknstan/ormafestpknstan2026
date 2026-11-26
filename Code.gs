/**
 * ORMAFEST 2026 - API Backend (Google Apps Script)
 *
 * Mendukung:
 * 1. Login Akun Maba (NIM & Tanggal Lahir "yyyy/mm/dd" atau "yyyy-mm-dd")
 * 2. Scan QR Booth OrmaFair & pencatatan kunjungan unik per NIM
 * 3. Leaderboard realtime (Peringkat berdasarkan jumlah kunjungan + timestamp waktu tercepat)
 * 4. Pilihan OrmaExplore & Simpan Favorite Booth / Favorite Ormawa
 *
 * CARA PASANG & SETUP SPREADSHEET:
 * 1. Buat Google Spreadsheet baru.
 * 2. Buat sheet-sheet berikut dengan baris pertama (header) sama persis:
 *    - Sheet "Akun Maba":
 *      Kolom: NIM | Password | Nama
 *      (Password diisi tanggal lahir format yyyy/mm/dd, contoh: 2007/08/17)
 *    - Sheet "Presensi OrmaFair":
 *      Kolom: Timestamp | NIM | Nama | Kode Booth | Nama Ormawa
 *    - Sheet "Pilihan OrmaExplore":
 *      Kolom: NIM | Nama | Kategori | Ormawa | Sesi
 *    - Sheet "Favorit":
 *      Kolom: Timestamp | NIM | Favorite Booth | Favorite Ormawa
 *
 * 3. Buka Extensions > Apps Script, salin seluruh isi file ini ke sana.
 * 4. Klik Deploy > New deployment > Web app.
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 5. Salin Web app URL (berakhiran /exec) ke konstanta API di script.js.
 */

// ================== KONFIGURASI ==================
const SHEET_ID = '';                         // Kosongkan bila script dibuat dari dalam Spreadsheet
const SHEET_AKUN = 'Akun Maba';              // Sheet data 1000 akun maba
const SHEET_FAIR = 'Presensi OrmaFair';      // Sheet riwayat presensi booth OrmaFair
const SHEET_EXPLORE = 'Pilihan OrmaExplore'; // Sheet pembagian sesi OrmaExplore
const SHEET_FAV = 'Favorit';                 // Sheet pilihan favorit maba
const TOTAL_BOOTH = 53;
const MASK_LEADERBOARD = false;              // true = samarkan nama (Ra*** Wi****)

const AKUN_COLS = { nim: 'NIM', password: 'Password', nama: 'Nama' };
const FAIR_COLS = { time: 'Timestamp', nim: 'NIM', nama: 'Nama', booth: 'Kode Booth', ormawa: 'Nama Ormawa' };
const EXPLORE_COLS = { nim: 'NIM', nama: 'Nama', kategori: 'Kategori', ormawa: 'Ormawa', sesi: 'Sesi' };
const FAV_COLS = { time: 'Timestamp', nim: 'NIM', booth: 'Favorite Booth', ormawa: 'Favorite Ormawa' };
// =================================================

function doGet(e) {
  const p = (e && e.parameter) || {};
  let out;
  try {
    const act = p.action;
    if (act === 'login') out = login(p.nim, p.password);
    else if (act === 'scan') out = recordScan(p.nim, p.booth, p.ormawa);
    else if (act === 'leaderboard') out = leaderboard();
    else if (act === 'fair') out = fairByNim(p.nim);
    else if (act === 'explore') out = exploreByNim(p.nim);
    else if (act === 'save_favorites') out = saveFavorites(p.nim, p.booth, p.ormawa);
    else out = { status: 'error', message: 'Action tidak dikenal' };
  } catch (err) {
    out = { status: 'error', message: String(err) };
  }
  return ContentService.createTextOutput(JSON.stringify(out))
    .setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  // Support POST request as well
  let p = {};
  try {
    if (e && e.postData && e.postData.contents) {
      p = JSON.parse(e.postData.contents);
    }
  } catch (err) {
    p = (e && e.parameter) || {};
  }
  const fakeE = { parameter: p };
  return doGet(fakeE);
}

function getSS_() {
  return SHEET_ID ? SpreadsheetApp.openById(SHEET_ID) : SpreadsheetApp.getActiveSpreadsheet();
}

function rows_(name, cols) {
  const ss = getSS_();
  const sh = ss.getSheetByName(name);
  if (!sh) throw new Error('Sheet tidak ditemukan: ' + name);
  const v = sh.getDataRange().getValues();
  if (v.length < 2) return [];
  const head = v.shift().map(String);
  const idx = {};
  Object.keys(cols).forEach(function (k) {
    idx[k] = head.indexOf(cols[k]);
  });
  return v.map(function (r) {
    const o = {};
    Object.keys(idx).forEach(function (k) {
      o[k] = idx[k] < 0 ? '' : r[idx[k]];
    });
    return o;
  });
}

function nimKey_(x) {
  return String(x == null ? '' : x).replace(/\D/g, '');
}

function normPass_(p) {
  if (p instanceof Date) {
    const y = p.getFullYear();
    const m = String(p.getMonth() + 1).padStart(2, '0');
    const d = String(p.getDate()).padStart(2, '0');
    return y + m + d;
  }
  const s = String(p || '').trim();
  const match = s.match(/^(\d{4})[/-](\d{1,2})[/-](\d{1,2})$/);
  if (match) return match[1] + match[2].padStart(2, '0') + match[3].padStart(2, '0');
  return s.replace(/\D/g, '');
}

function mask_(name) {
  return String(name).split(' ').map(function (w) {
    return w.slice(0, 2) + new Array(Math.max(1, w.length - 2) + 1).join('*');
  }).join(' ');
}

// ================== FITUR LOGIN ==================
function login(nim, password) {
  const n = nimKey_(nim);
  const p = normPass_(password);
  if (!n || !p) return { status: 'error', message: 'NIM dan tanggal lahir wajib diisi.' };

  const users = rows_(SHEET_AKUN, AKUN_COLS);
  let found = null;
  for (let i = 0; i < users.length; i++) {
    const u = users[i];
    if (nimKey_(u.nim) === n) {
      if (normPass_(u.password) === p) {
        found = u;
        break;
      } else {
        return { status: 'error', message: 'Tanggal lahir (password) tidak cocok.' };
      }
    }
  }

  if (!found) {
    return { status: 'error', message: 'NIM tidak terdaftar. Periksa kembali NIM Anda.' };
  }

  // Ambil data kunjungan dan explore maba ini
  const fairData = fairByNim(n);
  const exploreData = exploreByNim(n);
  const favData = getFavoritesByNim_(n);

  return {
    status: 'ok',
    user: {
      nim: n,
      nama: String(found.nama).trim()
    },
    visited: fairData.visited_booths || [],
    explore: exploreData.pilihan || [],
    favorites: favData
  };
}

// ================== FITUR SCAN QR BOOTH ==================
function recordScan(nim, booth, ormawa) {
  const n = nimKey_(nim);
  const b = String(booth || '').trim().toUpperCase();
  const o = String(ormawa || '').trim();
  if (!n || !b) return { status: 'error', message: 'NIM dan Kode Booth wajib ada.' };

  // Cari nama maba dari sheet akun maba
  let nama = '';
  try {
    const users = rows_(SHEET_AKUN, AKUN_COLS);
    for (let i = 0; i < users.length; i++) {
      if (nimKey_(users[i].nim) === n) {
        nama = String(users[i].nama).trim();
        break;
      }
    }
  } catch (e) {}

  // Cek apakah booth ini sudah pernah dikunjungi oleh NIM ini
  const ss = getSS_();
  const sh = ss.getSheetByName(SHEET_FAIR);
  if (!sh) throw new Error('Sheet ' + SHEET_FAIR + ' tidak ditemukan.');

  const existing = rows_(SHEET_FAIR, FAIR_COLS);
  let alreadyVisited = false;
  const userVisits = [];

  for (let i = 0; i < existing.length; i++) {
    const row = existing[i];
    if (nimKey_(row.nim) === n) {
      const code = String(row.booth).trim().toUpperCase();
      if (!userVisits.includes(code)) userVisits.push(code);
      if (code === b) {
        alreadyVisited = true;
      }
    }
  }

  const now = new Date();
  if (!alreadyVisited) {
    sh.appendRow([now, n, nama, b, o]);
    userVisits.push(b);
    // Hapus cache leaderboard agar langsung terupdate
    try { CacheService.getScriptCache().remove('visits'); } catch (e) {}
  }

  return {
    status: 'ok',
    already_visited: alreadyVisited,
    booth: b,
    ormawa: o,
    visited_booths: userVisits,
    count: userVisits.length,
    timestamp: now.toISOString()
  };
}

// ================== DATA FAIR BY NIM ==================
function fairByNim(nim) {
  const n = nimKey_(nim);
  if (!n) return { status: 'notfound' };
  const allRows = rows_(SHEET_FAIR, FAIR_COLS);
  const visited = [];
  let nama = '';
  let lastTime = 0;

  allRows.forEach(function (r) {
    if (nimKey_(r.nim) === n) {
      if (!nama && r.nama) nama = String(r.nama).trim();
      const b = String(r.booth).trim().toUpperCase();
      if (b && !visited.includes(b)) {
        visited.push(b);
        const t = new Date(r.time).getTime() || 0;
        if (t > lastTime) lastTime = t;
      }
    }
  });

  return {
    status: 'ok',
    nama: nama,
    visited_booths: visited,
    visited: visited.length,
    total: TOTAL_BOOTH,
    last_time: lastTime ? new Date(lastTime).toISOString() : null
  };
}

// ================== DATA EXPLORE BY NIM ==================
function exploreByNim(nim) {
  const n = nimKey_(nim);
  if (!n) return { status: 'notfound' };
  try {
    const mine = rows_(SHEET_EXPLORE, EXPLORE_COLS).filter(function (r) { return nimKey_(r.nim) === n; });
    if (!mine.length) return { status: 'notfound', pilihan: [] };
    return {
      status: 'ok',
      nama: mine[0].nama,
      pilihan: mine.map(function (r) {
        return {
          kategori: String(r.kategori).trim(),
          ormawa: String(r.ormawa).trim(),
          sesi: Number(String(r.sesi).replace(/\D/g, '')) || 0
        };
      })
    };
  } catch (err) {
    return { status: 'notfound', pilihan: [] };
  }
}

// ================== SIMPAN FAVORIT ==================
function saveFavorites(nim, booth, ormawa) {
  const n = nimKey_(nim);
  if (!n) return { status: 'error', message: 'NIM tidak valid' };
  const ss = getSS_();
  let sh = ss.getSheetByName(SHEET_FAV);
  if (!sh) {
    sh = ss.insertSheet(SHEET_FAV);
    sh.appendRow(['Timestamp', 'NIM', 'Favorite Booth', 'Favorite Ormawa']);
  }
  sh.appendRow([new Date(), n, String(booth || '').trim(), String(ormawa || '').trim()]);
  return { status: 'ok' };
}

function getFavoritesByNim_(nim) {
  try {
    const rows = rows_(SHEET_FAV, FAV_COLS);
    for (let i = rows.length - 1; i >= 0; i--) {
      if (nimKey_(rows[i].nim) === nim) {
        return { booth: rows[i].booth, ormawa: rows[i].ormawa };
      }
    }
  } catch (e) {}
  return { booth: '', ormawa: '' };
}

// ================== LEADERBOARD ==================
// Urutan:
// 1. Jumlah kunjungan terbanyak (b.c - a.c)
// 2. Waktu mencapai kunjungan terakhir lebih awal (a.t - b.t)
function visits_() {
  const cache = CacheService.getScriptCache();
  const hit = cache.get('visits');
  if (hit) return JSON.parse(hit);

  const map = {};
  rows_(SHEET_FAIR, FAIR_COLS).forEach(function (r) {
    const n = nimKey_(r.nim), b = String(r.booth).trim().toUpperCase();
    if (!n || !b) return;
    const m = map[n] || (map[n] = {
      nama: String(r.nama || '').trim(),
      b: {},
      t: 0
    });
    if (!m.nama && r.nama) m.nama = String(r.nama).trim();
    if (!m.b[b]) {
      m.b[b] = 1;
      const t = new Date(r.time).getTime() || 0;
      if (t > m.t) m.t = t;
    }
  });

  const list = Object.keys(map).map(function (n) {
    return {
      n: n,
      nama: map[n].nama || ('Maba ' + n.slice(-4)),
      c: Object.keys(map[n].b).length,
      t: map[n].t
    };
  });

  try { cache.put('visits', JSON.stringify(list), 30); } catch (e) {}
  return list;
}

function sorted_() {
  return visits_().sort(function (a, b) {
    if (b.c !== a.c) return b.c - a.c;
    return a.t - b.t; // Lebih awal menang tie-breaker
  });
}

function leaderboard() {
  const list = sorted_();
  const topList = list.slice(0, 10).map(function (o, idx) {
    return {
      rank: idx + 1,
      nim: o.n,
      nama: MASK_LEADERBOARD ? mask_(o.nama) : o.nama,
      jumlah: o.c,
      timestamp: o.t ? new Date(o.t).toISOString() : null,
      waktu_label: o.t ? Utilities.formatDate(new Date(o.t), 'Asia/Jakarta', 'HH:mm:ss') : '-'
    };
  });
  return {
    status: 'ok',
    top: topList,
    total_peserta: list.length,
    updated: new Date().toISOString()
  };
}
