/**
 * ORMAFEST 2026 · Website & Passport Interaktif
 * Memuat:
 * 1. Data 53 Ormawa lengkap dengan Kode Unik Booth (O2601 - O2653)
 * 2. Sistem Autentikasi 1000 Akun Maba (NIM & Tanggal Lahir)
 * 3. Pemindai Kamera QR Code untuk Booth OrmaFair
 * 4. Paspor 2 Halaman (OrmaFair 4x4 & OrmaExplore 1x4 + Favorit)
 * 5. Leaderboard Realtime dengan Tie-breaker Waktu Tercepat
 * 6. Detail Filosofi Tema Terbungkus (Toggle Button)
 */

// ================== KONFIGURASI GLOBAL ==================
const LOGO_EVENT = "logo/ormafest.png";
const IMG_COVER = "img/cover.jpg";
const IMG_FIL = "img/rhapsody.jpg";
const LOGO = {};  // {"Nama Ormawa":"logo/ormawa/xxx.png"}
const VIDEO = {}; // {"Nama Ormawa":"https://youtu.be/..."}
const API = "";   // URL Google Apps Script Web App (/exec). Kosong = Mode Demo Otomatis
const FORM_EXPLORE = "";
const TOTAL_BOOTH = 53;
const SESI = { 1: "08.00–09.00", 2: "09.25–10.25", 3: "10.50–11.50", 4: "13.35–14.35" };
const MAPS = { ormafair: "", ormaexplore: "denah/ormaexplore.png" };

const TL = [
  { d: "Day 1", t: "4 Des", k: "Opening", p: "Drama musikal, penerjunan bendera, parade seluruh ormawa, dan flashmob bersama.", c: "#e8557a" },
  { d: "Day 1", t: "4 Des", k: "OrmaFair", p: "Berkeliling di 4 zona, mengenal ormawa lewat booth, dan mengumpulkan stempel di paspormu.", c: "#2c7bb6" },
  { d: "Day 2", t: "5 Des", k: "OrmaExplore", p: "Mini class dan open class untuk merasakan langsung kegiatan khas tiap ormawa dalam sesi 60 menit.", c: "#2f9aa3" },
  { d: "Day 2", t: "5 Des", k: "Closing", p: "Awarding Maba Miba Ter-Outstanding, Booth dan Ormawa Terfavorit, seremoni penutupan, serta mini concert.", c: "#c9731a" }
];

// ================== DATA 53 ORMAWA & KODE UNIK ==================
const ORMAWA_RAW = [
  // Keahlian Khusus (16)
  [1, "Keahlian Khusus", "Bambu Pelangi", "Bambu Pelangi merupakan Ormawa yang berada di bawah naungan Kementerian Sosial BEM PKN STAN, yang berfokus kepada bidang sosial dan pendidikan anak-anak. Bambu Pelangi berfokus kepada pendidikan adik-adik di lapak kampung sarmili untuk menumbuhkan rasa keingin tahuan dan membuka jendela adik-adik dalam melihat dunia luar. Sekaligus sebagai wadah bagi para anggotanya untuk dapat menyalurkan potensi nya agar memiliki dampak nyata dalam kehidupan bermasyarakat.", "O2601"],
  [2, "Keahlian Khusus", "Green House", "Green House adalah wadah kolaborasi mahasiswa PKN STAN yang didedikasikan untuk membangun kesadaran ekologis dan mewujudkan gaya hidup berkelanjutan melalui aksi nyata pelestarian alam.", "O2602"],
  [5, "Keahlian Khusus", "Keluarga Mahasiswa Hindu dan Buddha (KMHB)", "Keluarga Mahasiswa Hindu dan Buddha PKN STAN (KMHB PKN STAN) merupakan organisasi kemahasiswaan yang menaungi serta menjadi Grha (rumah) dan Brayat (keluarga) bagi mahasiswa beragama Hindu dan Buddha di Politeknik Keuangan Negara STAN.", "O2603"],
  [6, "Keahlian Khusus", "Keluarga Mahasiswa Katolik (KMK)", "Keluarga Mahasiswa Katolik PKN STAN (KMK PKN STAN) merupakan organisasi kemahasiswaan yang menaungi seluruh mahasiswa beragama Katolik untuk bertumbuh dan berkembang bersama dalam cahaya Kristus demi Gereja dan negara.", "O2604"],
  [7, "Keahlian Khusus", "Koperasi Mahasiswa PKN STAN", "Koperasi Mahasiswa (Kopma) PKN STAN merupakan organisasi kemahasiswaan yang berfokus pada pengembangan minat dan potensi mahasiswa di bidang kewirausahaan. Kopma berperan sebagai wadah pembelajaran praktis bagi mahasiswa dalam mengelola kegiatan ekonomi yang mandiri, sekaligus berfungsi sebagai penyedia utama kebutuhan penunjang perkuliahan dan kesejahteraan mahasiswa di lingkungan PKN STAN dengan berlandaskan asas kekeluargaan.", "O2605"],
  [3, "Keahlian Khusus", "Korps Sukarela Palang Merah Indonesia (KSR PMI)", "Korps Sukarela Palang Merah Indonesia (KSR PMI) Unit PKN STAN merupakan organisasi kemahasiswaan yang berfokus pada bidang kemanusiaan dan kepalangmerahan. KSR PMI bertujuan memberikan pengetahuan, pendidikan, dan pelatihan di bidang kepalangmerahan dan pengetahuan lainnya kepada para anggota agar siap mengabdi kepada kemanusiaan.", "O2606"],
  [8, "Keahlian Khusus", "Korps Utama (KORTAMA)", "Korps Utama (KORTAMA) merupakan organisasi kemahasiswaan yang berfokus pada pengembangan kemampuan mahasiswa Politeknik Keuangan Negara STAN di bidang upacara, Peraturan Baris Berbaris (PBB), dan kedisiplinan.", "O2607"],
  [9, "Keahlian Khusus", "Masjid Baitul Maal", "Masjid Baitul Maal (MBM) merupakan sebuah organisasi kemahasiswaan yang mewadahi seluruh mahasiswa yang beragama Islam dengan tujuan menjadi penggerak syiar dakwah Islam baik di dalam maupun di luar lingkungan kampus", "O2608"],
  [10, "Keahlian Khusus", "Master of Ceremony (Mercy)", "Mercy PKN STAN adalah sebuah Unit Kegiatan Mahasiswa yang bergerak di bidang public speaking khususnya dalam membawakan berbagai acara di dalam maupun di luar lingkup kampus PKN STAN", "O2609"],
  [12, "Keahlian Khusus", "Persekutuan Mahasiswa Kristen (PMK)", "Persekutuan Mahasiswa Kristen STAN (PMK STAN) merupakan sebuah organisasi kerohanian yang menjadi wadah mahasiswa beragama Kristen Protestan PKN STAN untuk bersekutu dan bertumbuh dalam Kristus.", "O2610"],
  [13, "Keahlian Khusus", "Program Kakak Asuh (PKA)", "Program Kakak Asuh (PKA) adalah Unit Kegiatan Mahasiswa (UKM) di bawah Kementerian Sosial BEM PKN STAN yang melaksanakan pembinaan rutin Awardee, menggalang dana dari donatur, serta menyalurkan dana tersebut kepada mahasiswa/i PKN STAN yang membutuhkan dukungan finansial dan telah terdaftar sebagai Awardee PKA PKN STAN.", "O2611"],
  [14, "Keahlian Khusus", "Radioblast", "RadioBlast PKN STAN merupakan sebuah kanal radio kampus yang telah berdiri sejak 1 Oktober 2013 yang berbasis di Politeknik Keuangan Negara STAN dengan fungsi sebagai sarana penyalur aspirasi, kreativitas, informasi tercepat dan terpercaya serta menjadi jembatan penghubung komunikasi antara alumni dan mahasiswa aktif melalui program-program siaran yang informatif, edukatif, dan menghibur.", "O2612"],
  [15, "Keahlian Khusus", "SCENE", "SCENE adalah organisasi kemahasiswaan di PKN STAN yang berfokus pada pengembangan minat dan bakat mahasiswa dalam perfilman dan sinematografi. Melalui kultur #actSCENE, kami menjadi wadah bagi setiap anggota untuk berkembang melalui proyek kolaborasi dan belajar bersama dalam ekosistem kreatif yang inklusif.", "O2613"],
  [16, "Keahlian Khusus", "Spesialisasi Anti Korupsi (Speak) PKN STAN", "Spesialisasi Antikorupsi (SPEAK) adalah organisasi kemahasiswaan yang bergerak di bidang pendidikan dan pergerakan antikorupsi yang bertujuan membentuk mahasiswa PKN STAN menjadi insan akademis yang berintegritas, berwawasan luas, berakhlak mulia, dan menjunjung tinggi nilai-nilai agama dalam kerangka keimanan dan ketaqwaan kepada Tuhan Yang Maha Esa.", "O2614"],
  [4, "Keahlian Khusus", "STAN Pecinta Alam (STAPALA)", "STAPALA merupakan perhimpunan mahasiswa pencinta alam di lingkungan Politeknik Keuangan Negara STAN yang berkomitmen menjaga kelestarian alam untuk masa depan. STAPALA menyelenggarakan berbagai kegiatan alam, sosial, dan kebudayaan dengan semangat “mencintai alam tanpa melupakan akademik.”", "O2615"],
  [17, "Keahlian Khusus", "Tim Protokoler", "Tim Protokoler adalah organisasi mahasiswa yang mewadahi mahasiswa PKN STAN dalam kegiatan keprotokoleran.", "O2616"],

  // Manajerial & Akademik (14)
  [18, "Manajerial dan Akademik", "AL-LUGHOH", "Al-Lughoh merupakan Unit Kegiatan Mahasiswa di bidang bahasa arab, Tujuan utamanya adalah mewadahi seluruh mahasiswa PKN STAN yang berminat belajar bahasa arab baik secara akademik maupun non-akademik", "O2617"],
  [19, "Manajerial dan Akademik", "Badan Asrama Mahasiswa (BAM)", "Badan Asrama Mahasiswa (BAM) adalah organisasi kemahasiswaan yang mengemban fungsi sebagai koordinator pembangunan karakter, representasi kepentingan, serta wadah aktualisasi minat, bakat, dan pengembangan diri bagi mahasiswa asrama.", "O2618"],
  [20, "Manajerial dan Akademik", "Badan Audit Kemahasiswaan (BAK)", "Badan Audit Kemahasiswaan (BAK) PKN STAN merupakan suatu organisasi mandiri yang mempunyai wewenang pemeriksaan sehingga mampu mewujudkan kehidupan organisasi yang sehat, transparan, dan akuntabel di lingkungan Keluarga Mahasiswa Politeknik Keuangan Negara STAN.", "O2619"],
  [21, "Manajerial dan Akademik", "Badan Eksekutif Mahasiswa", "Badan Eksekutif Mahasiswa (BEM) PKN STAN merupakan organisasi kemahasiswaan yang menjalankan fungsi eksekutif sebagai koordinator dan pelaksana kegiatan kemahasiswaan, serta berperan sebagai representasi mahasiswa PKN STAN dalam berbagai forum, kerja sama, dan kepentingan strategis di luar kampus", "O2620"],
  [22, "Manajerial dan Akademik", "Dewan Perwakilan Mahasiswa (DPM)", "Dewan Perwakilan Mahasiswa (DPM) Politeknik Keuangan Negara STAN adalah lembaga legislatif mahasiswa yang dipilih secara demokratis melalui Pemilihan Umum Raya untuk menjalankan fungsi legislasi, pengawasan, serta penyaluran aspirasi mahasiswa guna mewujudkan tata kelola organisasi kemahasiswaan yang transparan dan akuntabel di lingkungan kampus.", "O2621"],
  [23, "Manajerial dan Akademik", "Kelompok Studi Pasar Modal (KSPM)", "Kelompok Studi Pasar Modal PKN STAN adalah pusat studi yang berfokus pada edukasi, literasi, dan implementasi praktis di bidang pasar modal.", "O2622"],
  [11, "Manajerial dan Akademik", "Media Center", "Media Center merupakan salah satu organisasi kemahasiswaan yang bergerak di bidang jurnalistik dan kepenulisan. Menjalankan fungsi sebagai Lembaga Pers Mahasiswa (LPM) yang independen. Media Center dibentuk dengan tujuan memberikan suatu wadah bagi gagasan, ide, dan aspirasi mahasiswa agar bisa disalurkan dan dituangkan dalam bentuk jurnalistik.", "O2623"],
  [25, "Manajerial dan Akademik", "Pusat Kajian Akuntansi dan Keuangan Publik", "Pusat Kajian Akuntansi dan Keuangan Publik (PKAKP) adalah Organisasi Kemahasiswaan di PKN STAN yang telah berdiri sejak tahun 2007 dan berkomitmen sebagai wadah yang berfokus pada pengembangan minat serta bakat mahasiswa di bidang akuntansi dan keuangan publik.", "O2624"],
  [26, "Manajerial dan Akademik", "Pusat Studi Central for Treasury and Fiscal Policy (CENTURY)", "Pusat Studi Central for Treasury and Fiscal Policy (CENTURY) merupakan pusat studi mahasiswa yang menjadi wadah untuk memfasilitasi pengembangan minat dan peningkatan pemahaman di bidang perbendaharaan dan kebijakan fiskal melalui kegiatan edukasi, kajian fiskal, dan penelitian.", "O2625"],
  [27, "Manajerial dan Akademik", "Pusat Studi Kepabeanan dan Cukai", "Pusat Studi Kepabeanan dan Cukai adalah organisasi mahasiswa PKN STAN yang berfokus pada penelitian, pendidikan, dan pengembangan ilmu di bidang kepabeanan dan cukai.", "O2626"],
  [24, "Manajerial dan Akademik", "PUSPA", "Pusat Studi Perpajakan (PUSPA) PKN STAN adalah organisasi mahasiswa yang mendukung pengembangan minat dan kemampuan akademik di bidang perpajakan melalui kegiatan pendidikan, pembelajaran, penelitian, dan pencapaian akademik.", "O2627"],
  [28, "Manajerial dan Akademik", "STAN English Club", "STAN English Club (SEC) adalah organisasi mahasiswa di PKN STAN yang berdedikasi sebagai wadah pengembangan kompetensi bahasa Inggris secara komprehensif.", "O2628"],
  [29, "Manajerial dan Akademik", "STAN Informatic Club (SIC)", "STAN Informatics Club (SIC) mewadahi minat dan bakat mahasiswa di bidang informatika, teknologi informasi, dan pengembangan digital, sebagai ruang kolaborasi antara teknologi dan dunia akademik.", "O2629"],
  [30, "Manajerial dan Akademik", "STEMA", "Ormawa PKN STAN yang bertujuan sebagai wadah bagi mahasiswa untuk meningkatkan kompetensi, pengetahuan dan kreativitas ilmiah di bidang manajemen aset dan kekayaan negara.", "O2630"],

  // Olahraga (15)
  [31, "Olahraga", "Aikido STAN Dojo", "Aikido PKN STAN merupakan Unit Kegiatan Mahasiswa bela diri asal Jepang yang melatih disiplin, ketenangan, dan pengendalian diri melalui latihan Aikido.", "O2631"],
  [32, "Olahraga", "Aliwardhana E-sport Network (AEN) PKN STAN", "Aliwardhana Esports Network adalah Organisasi Kemahasiswaan yang berperan sebagai wadah pengembangan minat dan bakat mahasiswa PKN STAN di bidang Esports.", "O2632"],
  [33, "Olahraga", "Canon", "Community of STAN Badminton (CANON) merupakan Organisasi Kemahasiswan yang berperan sebagai wadah pengembangan bulu tangkis.", "O2633"],
  [34, "Olahraga", "Ikatan Pencak Silat Indonesia (IPSI) PKN STAN", "IPSI PKN STAN adalah organisasi kemahasiswaan di bidang olahraga bela diri pencak silat.", "O2634"],
  [35, "Olahraga", "PKN STAN CHESS CLUB", "PKN STAN Chess Club (PSCC) merupakan organisasi kemahasiswaan yang bergerak di bidang olahraga catur.", "O2635"],
  [36, "Olahraga", "PKN STAN Football Club (FC)", "PKN STAN Football Club (FC) merupakan organisasi kemahasiswaan yang bergerak di bidang futsal dan minisoccer.", "O2636"],
  [37, "Olahraga", "STAN Aquatic Club", "STAN Aquatic Club (SAC) berfokus pada pembinaan bakat dan minat olahraga renang.", "O2637"],
  [39, "Olahraga", "STAN Basketball Club", "STAN Basketball Club (SBC) adalah wadah pembinaan olahraga basket di lingkungan PKN STAN.", "O2638"],
  [38, "Olahraga", "STAN BILLIARD", "STAN Billiard (STABIL) merupakan organisasi mahasiswa di PKN STAN untuk olahraga biliar.", "O2639"],
  [40, "Olahraga", "STAN Karate Club", "STAN Karate Club adalah wadah pengembangan minat dan bakat seni bela diri karate.", "O2640"],
  [41, "Olahraga", "STAN Runners", "STAN Runners merupakan wadah bagi civitas mahasiswa untuk aktif berolahraga lari dan gaya hidup sehat.", "O2641"],
  [42, "Olahraga", "STAN Tennis Club (STC)", "STAN Tennis Club (STC) merupakan sarana pengembangan kemampuan tenis lapangan.", "O2642"],
  [43, "Olahraga", "STAN Volleyball Club", "STAN Volleyball Club (SVC) bergerak dalam bidang olahraga bola voli.", "O2643"],
  [44, "Olahraga", "STTC", "STAN Table Tennis Club (STTC) adalah UKM tenis meja di PKN STAN.", "O2644"],
  [45, "Olahraga", "Taekwondo PKN STAN", "Taekwondo PKN STAN mewadahi pengembangan olahraga bela diri Taekwondo.", "O2645"],

  // Seni (8)
  [46, "Seni", "Aktualisasi Sastra (Aksara) PKN STAN", "Aktualisasi Sastra (Aksara) PKN STAN adalah organisasi kemahasiswaan yang menjadi wadah pengembangan literasi, apresiasi, dan karya sastra.", "O2646"],
  [47, "Seni", "Animac", "ANIMAC merupakan wadah apresiasi seni dan kebudayaan Jepang dalam kerangka nilai kebangsaan.", "O2647"],
  [48, "Seni", "Marching Band Gita Dana Rakca", "Marching Band Gita Dana Rakca merupakan Unit Kegiatan Mahasiswa di bidang musik marching band.", "O2648"],
  [50, "Seni", "Sanggar Budaya Nusantara (Sabdanusa)", "Sabdanusa bergerak di bidang kesenian tari tradisional, angklung, gamelan, dan saman.", "O2649"],
  [49, "Seni", "STAN Music Community (SMC)", "STAN Music Community (SMC) berfokus pada kreativitas dan keterampilan bermusik.", "O2650"],
  [51, "Seni", "Teater Alir", "Teater Alir bergerak di bidang seni pertunjukan teater, drama, dan ekspresi panggung.", "O2651"],
  [52, "Seni", "Voca Wardhana Choir", "Voca Wardhana Choir hadir sebagai ruang pembinaan seni paduan suara mahasiswa PKN STAN.", "O2652"],
  [53, "Seni", "WADH", "WADH (We Are Dancing Here) adalah wadah eksplorasi ekspresi seni tari kontemporer, K-Pop, hip-hop, dan waacking.", "O2653"]
];

// Map data ke objek terstruktur
const BOOTHS = {};
const DESK = {};
const CATEGORY_MAP = {
  "Keahlian Khusus": { col: "#8a6bd6", desc: "Asah keterampilan khusus: sosial, kemanusiaan, kerohanian, pecinta alam, hingga media & protokoler.", list: [] },
  "Manajerial dan Akademik": { col: "#ee5d7f", desc: "Latih kepemimpinan, tata kelola, riset, akuntansi, pasar modal, fiskal, perpajakan, dan teknologi informasi.", list: [] },
  "Olahraga": { col: "#2f8fd0", desc: "Aktivitas fisik, sportivitas, dan prestasi olahraga bela diri, lari, raket, bola, hingga esports.", list: [] },
  "Seni": { col: "#f5a623", desc: "Salurkan kreativitas musik, vokal, tari nusantara, modern dance, teater, dan karya sastra.", list: [] }
};

ORMAWA_RAW.forEach(row => {
  const [no, cat, name, desc, code] = row;
  BOOTHS[code] = { no, cat, name, desc, code };
  DESK[name] = desc;
  if (CATEGORY_MAP[cat]) {
    CATEGORY_MAP[cat].list.push(name);
  }
});

const DATA = {
  "Keahlian Khusus": [CATEGORY_MAP["Keahlian Khusus"].col, CATEGORY_MAP["Keahlian Khusus"].desc, CATEGORY_MAP["Keahlian Khusus"].list],
  "Manajerial dan Akademik": [CATEGORY_MAP["Manajerial dan Akademik"].col, CATEGORY_MAP["Manajerial dan Akademik"].desc, CATEGORY_MAP["Manajerial dan Akademik"].list],
  "Olahraga": [CATEGORY_MAP["Olahraga"].col, CATEGORY_MAP["Olahraga"].desc, CATEGORY_MAP["Olahraga"].list],
  "Seni": [CATEGORY_MAP["Seni"].col, CATEGORY_MAP["Seni"].desc, CATEGORY_MAP["Seni"].list]
};

// ================== HELPER DOM ==================
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const R = (a, b) => a + Math.random() * (b - a);
const P = a => a[Math.floor(R(0, a.length))];
const esc = t => String(t == null ? "" : t).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

// ================== BRANDING & ASSETS ==================
if (LOGO_EVENT) {
  const im = '<img src="' + LOGO_EVENT + '" alt="Logo Ormafest 2026">';
  ["#lgo", "#lgc", "#lgf"].forEach(k => {
    const e = $(k);
    if (e) { e.innerHTML = im; e.classList.add("has"); }
  });
}
const cvbg = $("#cvbg"); if (cvbg) cvbg.style.backgroundImage = "url(" + IMG_COVER + ")";
const rf = $("#rf"); if (rf) rf.src = IMG_FIL;

// Inisialisasi SVG Sun dan Background Artistik
function sw(cx, cy, r0, r1, cols, len = 7, wd = 2.4) {
  let o = "";
  for (let r = r0; r <= r1; r += wd * 2.3) {
    const n = Math.floor(6.28 * r / (len * 2.3));
    for (let i = 0; i < n; i++) {
      const a = i / n * 6.28 + r * .07, x = cx + Math.cos(a) * r + R(-1, 1), y = cy + Math.sin(a) * r + R(-1, 1);
      o += `<ellipse cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" rx="${(len * R(.7, 1.2)).toFixed(1)}" ry="${wd}" fill="${P(cols)}" transform="rotate(${(a * 57.3 + 90).toFixed(0)} ${x.toFixed(0)} ${y.toFixed(0)})"/>`;
    }
  }
  return o;
}
function st(n, cols, y0, y1, op, a0 = -38, a1 = -18) {
  let o = "";
  for (let i = 0; i < n; i++) {
    const x = R(0, 1000), y = R(y0, y1);
    o += `<ellipse cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" rx="${R(12, 30).toFixed(0)}" ry="${R(3.4, 6).toFixed(1)}" fill="${P(cols)}" opacity="${op}" transform="rotate(${R(a0, a1).toFixed(0)} ${x.toFixed(0)} ${y.toFixed(0)})"/>`;
  }
  return o;
}
const fl = (x, y, s) => `<g class="sf" style="animation-delay:-${R(0, 4).toFixed(1)}s"><path d="M${x} ${y}V${y + 90}" stroke="#3f6b3a" stroke-width="5"/><g transform="translate(${x} ${y}) scale(${s})"><use href="#sun"/></g></g>`;
const BG = {
  sky: () => st(260, ["#6fb0f2", "#4a8fe0", "#a9d3f8", "#f6dc7a", "#ffffff", "#7fd3c4"], 0, 1000, .55) + sw(780, 210, 6, 120, ["#f6f2b0", "#f2c230", "#a9b8dc", "#8095c4"], 9, 2.8) + sw(170, 760, 4, 70, ["#f2c230", "#f6dc7a"], 7, 2.4),
  wheat: () => st(300, ["#f6e48a", "#ead66a", "#ffffff", "#c9d77a", "#e9c35a", "#f7c6d3", "#bfe3dc"], 0, 1000, .7) + fl(70, 860, .5) + fl(930, 520, .45) + fl(880, 900, .6),
  night: () => st(220, ["#3f82dc", "#5aa0ec", "#2a68c8", "#7cc0f0", "#fff3a8"], 0, 1000, .75, -20, 10) + sw(860, 130, 6, 95, ["#f6f2b0", "#f2c230", "#8fa0cc"], 9, 2.6) + sw(120, 300, 4, 60, ["#f2c230", "#f6dc7a"], 7, 2.4) + Array.from({ length: 40 }, () => `<circle class="st" cx="${R(0, 1000)}" cy="${R(0, 1000)}" r="${R(.8, 2)}" fill="#f6e9a0" style="animation-delay:${R(0, 3).toFixed(1)}s"/>`).join(""),
  blue: () => st(280, ["#c6d6ee", "#a9c0e6", "#dfe9f6", "#f6e48a", "#ffffff", "#f7c6d3", "#bfe3dc"], 0, 1000, .65) + sw(900, 180, 5, 80, ["#a9c0e6", "#7f9fd4", "#f6e48a"], 8, 2.4) + fl(80, 880, .5) + fl(920, 860, .55),
  field: () => st(160, ["#4a8fe0", "#6fb0f2", "#2a68c8"], 0, 500, .7, -20, 10) + sw(120, 120, 4, 40, ["#f2c230", "#f6dc7a"], 7, 2.4) + st(110, ["#eef0a8", "#f2c230", "#d9dd8a", "#2c4476"], 620, 1000, .4) + fl(110, 830, .55) + fl(330, 880, .7) + fl(600, 860, .6) + fl(860, 890, .75)
};
$$("[data-bg]").forEach(s => {
  const e = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  e.setAttribute("class", "bg");
  e.setAttribute("viewBox", "0 0 1000 1000");
  e.setAttribute("preserveAspectRatio", "xMidYMid slice");
  e.setAttribute("aria-hidden", "true");
  e.innerHTML = BG[s.dataset.bg]();
  s.prepend(e);
});

const sun = $("#sun");
if (sun) {
  sun.innerHTML = Array.from({ length: 14 }, (_, i) => `<ellipse cy="-30" rx="9" ry="19" fill="#f2a61e" transform="rotate(${i * 25.7})"/>`).join("") +
    Array.from({ length: 14 }, (_, i) => `<ellipse cy="-23" rx="7" ry="13" fill="#f6cf4a" transform="rotate(${i * 25.7 + 13})"/>`).join("") +
    '<circle r="14" fill="#5a3416"/><circle r="8" fill="#7a4a22"/>';
}

const tl = $("#tl");
if (tl) {
  tl.insertAdjacentHTML("beforeend", TL.map((e, i) => `<div class="ti rv${i % 2 ? "" : " l"}" style="--c:${e.c}"><div class="stamp"><span>${e.d}<b>${e.t}</b></span></div><div class="c"><h3>${e.k}</h3><p>${e.p}</p></div></div>`).join(""));
}
addEventListener("load", () => setTimeout(() => $("#ld") && $("#ld").classList.add("d"), 900));

// Navigation & Hamburger
const hb = $("#hb"), nv = $("#nv"), tg = o => { nv && nv.classList.toggle("o", o); hb && hb.classList.toggle("o", o); hb && hb.setAttribute("aria-expanded", o); };
if (hb) hb.onclick = () => tg(!nv.classList.contains("o"));
$$("#nv a").forEach(a => a.onclick = () => tg(false));

const secs = $$("main section[id]"), lk = $$("#nv a"), ly = $$("#cvbg");
function sc() {
  const y = scrollY;
  const hd = $("#hd"); if (hd) hd.classList.toggle("s", y > 40);
  if (y < innerHeight * 1.2) ly.forEach(g => g.style.transform = `translateY(${(y * g.dataset.s).toFixed(1)}px)`);
  const t = $("#tl");
  if (t) {
    const rect = t.getBoundingClientRect();
    const ln = $("#ln");
    if (ln) ln.style.height = Math.max(0, Math.min(rect.height, innerHeight * .65 - rect.top)) + "px";
  }
  let c = "";
  secs.forEach(s => { if (s.getBoundingClientRect().top < innerHeight * .4) c = s.id; });
  lk.forEach(a => a.classList.toggle("on", a.getAttribute("href") === "#" + c));
}
addEventListener("scroll", sc, { passive: true }); sc();

const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
}), { threshold: .15 });
$$(".rv").forEach(e => io.observe(e));

// ================== FITUR 6: FILOSOFI TEMA TOGGLE ==================
const btnToggleFil = $("#btn-toggle-filosofi");
const filDetail = $("#filosofi-detail");
const txtToggleFil = $("#txt-toggle-filosofi");

if (btnToggleFil && filDetail) {
  btnToggleFil.onclick = () => {
    const isHidden = filDetail.hasAttribute("hidden");
    if (isHidden) {
      filDetail.removeAttribute("hidden");
      btnToggleFil.classList.add("expanded");
      btnToggleFil.setAttribute("aria-expanded", "true");
      if (txtToggleFil) txtToggleFil.textContent = "Tutup Detail Filosofi Tema";
    } else {
      filDetail.setAttribute("hidden", "");
      btnToggleFil.classList.remove("expanded");
      btnToggleFil.setAttribute("aria-expanded", "false");
      if (txtToggleFil) txtToggleFil.textContent = "Buka Detail Filosofi Tema";
    }
  };
}

// ================== ORMAFINDER ==================
const cats = Object.keys(DATA);
let act = null, all = false, q = "";
const ALL = Object.values(BOOTHS).map(b => ({
  n: b.name,
  k: b.cat,
  code: b.code,
  c: (CATEGORY_MAP[b.cat] && CATEGORY_MAP[b.cat].col) || "#2c7bb6"
}));

const PH = '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="9" cy="9" r="1.8"/><path d="M21 16l-5-5-9 9"/></svg>';
const lg = n => LOGO[n] ? `<img src="${LOGO[n]}" alt="Logo ${n}">` : PH;

function renderFinder() {
  const sh = q || act || all;
  const l = !sh ? [] : q ? ALL.filter(o => o.n.toLowerCase().includes(q) || o.code.toLowerCase().includes(q)) : act ? ALL.filter(o => o.k === act) : ALL;
  const tabs = $("#tabs");
  if (tabs) {
    tabs.innerHTML = cats.map(k => `<button class="tab${k === act ? " on" : ""}" role="tab" style="--c:${DATA[k][0]}" data-c="${k}"><i class="dot"></i>${k}<b class="n">${DATA[k][2].length}</b></button>`).join("");
    $$("#tabs .tab").forEach(b => b.onclick = () => { act = act === b.dataset.c ? null : b.dataset.c; all = false; renderFinder(); });
  }
  const ds = $("#dsc"), es = $("#es"), cnt = $("#cnt"), og = $("#og");
  if (es) es.style.display = sh ? "none" : "";
  if (ds) {
    ds.style.setProperty("--c", act ? DATA[act][0] : "#f2c230");
    const d = act && !q ? DATA[act][1] : "";
    ds.style.display = d ? "" : "none";
    ds.textContent = d;
  }
  if (cnt) {
    cnt.textContent = !sh ? "" : q ? (l.length ? l.length + " ormawa ditemukan untuk “" + q + "”" : "Belum ada ormawa yang cocok dengan “" + q + "”.") : l.length + " ormawa";
  }
  if (og) {
    og.innerHTML = l.map((o, i) => `
      <button class="oc" style="--i:${Math.min(i, 20)};--c:${o.c}" data-code="${o.code}">
        <span class="lb">${lg(o.n)}</span>
        <div>
          <span style="display:block;font-weight:800">${esc(o.n)}</span>
          <small style="color:var(--cm);font-size:.76rem;font-weight:700">Kode Booth: <b>${o.code}</b></small>
        </div>
      </button>
    `).join("");
    $$(".oc").forEach(b => b.onclick = () => {
      const item = BOOTHS[b.dataset.code];
      if (item) showModal(item.name, (CATEGORY_MAP[item.cat] && CATEGORY_MAP[item.cat].col) || "#2c7bb6", item.cat, item.code);
    });
  }
}

function showModal(n, c, k, code) {
  const v = VIDEO[n];
  const mc = $("#mc"), md = $("#md");
  if (!mc || !md) return;
  mc.style.setProperty("--c", c);
  mc.innerHTML = `
    <div class="lb">${lg(n)}</div>
    <h3>${esc(n)}</h3>
    <div style="margin:8px 0"><small>${esc(k)}</small> <span class="badge-status" style="background:${c};margin-left:6px">Booth ${code || ""}</span></div>
    <p class="ds">${esc(DESK[n] || "Deskripsi ormawa segera ditambahkan.")}</p>
    ${v ? `<a class="btn" href="${v}" target="_blank" rel="noopener noreferrer">Lihat Video Profil</a>` : '<a class="btn" aria-disabled="true">Video profil ormawa</a>'}
    <button class="btn o" id="cl">Tutup</button>
  `;
  md.classList.add("o");
  const cl = $("#cl"); if (cl) { cl.focus({ preventScroll: true }); cl.onclick = () => md.classList.remove("o"); }
}

const md = $("#md");
if (md) md.onclick = e => { if (e.target.id === "md") md.classList.remove("o"); };
addEventListener("keydown", e => { if (e.key === "Escape" && md) md.classList.remove("o"); });
const qIn = $("#q"); if (qIn) qIn.oninput = e => { q = e.target.value.trim().toLowerCase(); renderFinder(); };
const allBtn = $("#all"); if (allBtn) allBtn.onclick = () => { all = true; act = null; renderFinder(); };
renderFinder();

// ================== MAPS / DENAH ==================
const ZF = '<svg viewBox="0 0 560 520" role="img" aria-label="Acuan zona OrmaFair"><g font-family="Nunito" font-weight="800" font-size="13" text-anchor="middle"><rect x="150" y="20" width="260" height="90" rx="8" fill="#b79cf0"/><text x="280" y="62">ZONA KEAHLIAN KHUSUS</text><text x="280" y="80" font-weight="600">16 ormawa</text><rect x="20" y="130" width="100" height="260" rx="8" fill="#ee5d7f"/><text x="70" y="250">MANAJERIAL</text><text x="70" y="268">&amp; AKADEMIK</text><text x="70" y="286" font-weight="600">14 ormawa</text><rect x="150" y="130" width="260" height="260" rx="8" fill="#f4b3b0"/><text x="280" y="262">STUDENT CENTER</text><rect x="440" y="130" width="100" height="260" rx="8" fill="#f2c27e"/><text x="490" y="258">ZONA SENI</text><text x="490" y="276" font-weight="600">8 ormawa</text><rect x="150" y="410" width="260" height="90" rx="8" fill="#86b6e8"/><text x="280" y="452">ZONA OLAHRAGA</text><text x="280" y="470" font-weight="600">15 ormawa</text></g><g fill="none" stroke="#16254a" stroke-width="3" stroke-linecap="round"><path d="M60 110V70q0-20 25-20h35m-12-12 12 12-12 12"/><path d="M430 50h50q20 0 20 20v40m-12-10 12 10 12-10"/><path d="M500 410v40q0 20-20 20h-40m10-12-10 12 10 12"/><path d="M130 470H90q-20 0-20-20v-40m-12 10 12-10 12 10"/></g></svg>';
const MP = {
  ormafair: ["OrmaFair", ZF, ""],
  ormaexplore: ["OrmaExplore", '<div>Denah kampus STAN beserta venue tiap ormawa akan tampil di sini.</div>', "Denah OrmaExplore akan menyusul dari panitia."]
};
let mk = "ormafair";
function rm() {
  const mt = $("#mt");
  if (mt) {
    mt.innerHTML = Object.keys(MP).map(k => `<button class="tab${k === mk ? " on" : ""}" style="--c:#2c7bb6" data-k="${k}">${MP[k][0]}</button>`).join("");
    $$("#mt .tab").forEach(b => b.onclick = () => { mk = b.dataset.k; rm(); });
  }
  const mp = $("#mp"), mc2 = $("#mc2");
  if (mp) mp.innerHTML = MAPS[mk] ? `<img src="${MAPS[mk]}" alt="Denah ${MP[mk][0]}">` : MP[mk][1];
  if (mc2) mc2.textContent = MAPS[mk] ? "" : MP[mk][2];
  const z = $("#mp img,#mp svg"); if (z) z.onclick = () => z.classList.toggle("z");
}
rm();

// ========================================================
// FITUR 1, 2, 3, 4, 7: LOGIN, PASSPORT, SCANNER & LEADERBOARD
// ========================================================

const STORAGE_KEY_USER = "ormafest_user_session";
const STORAGE_KEY_VISITS = "ormafest_user_visits_";
const STORAGE_KEY_FAVS = "ormafest_user_favs_";

// State Session Mahasiswa
let currentUser = null;
let currentVisits = []; // Array of booth codes ['O2601', 'O2615', ...]
let currentFavs = { booth: "", ormawa: "" };

// Helper API Fetch
async function apiCall(params) {
  if (!API) {
    // Mode Demo jika belum dihubungkan ke spreadsheet
    await new Promise(r => setTimeout(r, 400));
    return demoApiHandler(params);
  }
  const url = API + "?" + new URLSearchParams(params);
  const res = await fetch(url);
  return res.json();
}

function normalizePass(p) {
  const s = String(p || "").trim();
  const m = s.match(/^(\d{4})[/-](\d{1,2})[/-](\d{1,2})$/);
  if (m) {
    return m[1] + m[2].padStart(2, '0') + m[3].padStart(2, '0');
  }
  return s.replace(/\D/g, '');
}

// Mock handler untuk demonstrasi lokal / offline
function demoApiHandler(p) {
  const act = p.action;
  if (act === "login") {
    const nim = String(p.nim || "").replace(/\D/g, "");
    const pass = normalizePass(p.password);
    if (!nim || !pass) return { status: "error", message: "NIM dan tanggal lahir wajib diisi." };

    let namaMaba = "Mahasiswa Baru " + nim.slice(-4);
    if (window.MABA_ACCOUNTS) {
      const acc = window.MABA_ACCOUNTS[nim];
      if (!acc) {
        return { status: "error", message: "NIM " + nim + " tidak terdaftar. Periksa kembali NIM Anda." };
      }
      const [expectedPass, realName] = acc;
      if (pass !== expectedPass) {
        return { status: "error", message: "Tanggal lahir (password) tidak cocok. Contoh format: 2007/02/23 atau 20070223." };
      }
      namaMaba = realName;
    }

    // Ambil data lokal tersimpan
    const localVisits = JSON.parse(localStorage.getItem(STORAGE_KEY_VISITS + nim) || '[]');
    const localFavs = JSON.parse(localStorage.getItem(STORAGE_KEY_FAVS + nim) || '{"booth":"","ormawa":""}');

    return {
      status: "ok",
      user: { nim: nim, nama: namaMaba },
      visited: localVisits,
      explore: [
        { sesi: 1, kategori: "Keahlian Khusus", ormawa: "Bambu Pelangi" },
        { sesi: 2, kategori: "Manajerial dan Akademik", ormawa: "Badan Eksekutif Mahasiswa" },
        { sesi: 3, kategori: "Olahraga", ormawa: "STAN Pecinta Alam (STAPALA)" },
        { sesi: 4, kategori: "Seni", ormawa: "STAN Music Community (SMC)" }
      ],
      favorites: localFavs
    };
  }

  if (act === "scan") {
    const nim = p.nim, b = p.booth;
    const localVisits = JSON.parse(localStorage.getItem(STORAGE_KEY_VISITS + nim) || '[]');
    let already = localVisits.includes(b);
    if (!already) {
      localVisits.push(b);
      localStorage.setItem(STORAGE_KEY_VISITS + nim, JSON.stringify(localVisits));
    }
    return {
      status: "ok",
      already_visited: already,
      booth: b,
      visited_booths: localVisits,
      count: localVisits.length,
      timestamp: new Date().toISOString()
    };
  }

  if (act === "leaderboard") {
    const mockList = [
      { rank: 1, nama: "Ahmad Farhan", nim: "233040012", jumlah: 24, timestamp: "2026-12-04T13:45:10Z", waktu_label: "13:45:10" },
      { rank: 2, nama: "Siti Nurhaliza", nim: "233040088", jumlah: 24, timestamp: "2026-12-04T14:10:22Z", waktu_label: "14:10:22" },
      { rank: 3, nama: "Budi Santoso", nim: "233040045", jumlah: 21, timestamp: "2026-12-04T12:30:05Z", waktu_label: "12:30:05" },
      { rank: 4, nama: "Dewi Lestari", nim: "233040019", jumlah: 18, timestamp: "2026-12-04T14:05:00Z", waktu_label: "14:05:00" },
      { rank: 5, nama: "Rian Pratama", nim: "233040071", jumlah: 16, timestamp: "2026-12-04T11:50:40Z", waktu_label: "11:50:40" },
      { rank: 6, nama: "Annisa Rahma", nim: "233040033", jumlah: 15, timestamp: "2026-12-04T13:12:15Z", waktu_label: "13:12:15" },
      { rank: 7, nama: "Fajar Nugraha", nim: "233040062", jumlah: 14, timestamp: "2026-12-04T12:00:30Z", waktu_label: "12:00:30" }
    ];
    // Masukkan user jika login
    if (currentUser) {
      const myVisits = JSON.parse(localStorage.getItem(STORAGE_KEY_VISITS + currentUser.nim) || '[]').length;
      if (!mockList.some(x => x.nim === currentUser.nim)) {
        mockList.push({
          rank: 8,
          nama: currentUser.nama,
          nim: currentUser.nim,
          jumlah: myVisits,
          timestamp: new Date().toISOString(),
          waktu_label: new Date().toLocaleTimeString("id-ID")
        });
      }
    }
    mockList.sort((a, b) => b.jumlah - a.jumlah || new Date(a.timestamp) - new Date(b.timestamp));
    mockList.forEach((item, idx) => item.rank = idx + 1);
    return { status: "ok", top: mockList, updated: new Date().toISOString() };
  }

  return { status: "ok" };
}

// Inisialisasi Auth & Session
function initAuth() {
  const saved = localStorage.getItem(STORAGE_KEY_USER);
  if (saved) {
    try {
      currentUser = JSON.parse(saved);
      currentVisits = JSON.parse(localStorage.getItem(STORAGE_KEY_VISITS + currentUser.nim) || "[]");
      currentFavs = JSON.parse(localStorage.getItem(STORAGE_KEY_FAVS + currentUser.nim) || '{"booth":"","ormawa":""}');
    } catch (e) {
      currentUser = null;
    }
  }
  updateAuthUI();
}

function updateAuthUI() {
  const pGuest = $("#passport-guest");
  const pUser = $("#passport-user");
  const navAuth = $("#nav-auth-slot");
  const uhStatus = $("#user-header-status");

  if (currentUser) {
    // Tampilan ketika login
    if (pGuest) pGuest.style.display = "none";
    if (pUser) pUser.style.display = "block";

    const nameStr = esc(currentUser.nama || "Maba");
    const nimStr = esc(currentUser.nim || "");
    const initials = (currentUser.nama || "MB").split(" ").map(w => w[0]).slice(0, 2).join("").toUpperCase();

    if ($("#pass-avatar")) $("#pass-avatar").textContent = initials;
    if ($("#pass-user-name")) $("#pass-user-name").textContent = currentUser.nama;
    if ($("#pass-user-nim")) $("#pass-user-nim").textContent = nimStr;

    // Header Status Pill
    if (uhStatus) {
      uhStatus.innerHTML = `
        <div class="user-pill">
          <span><b>${nameStr}</b></span>
          <button id="btn-logout-hdr" title="Keluar">Logout</button>
        </div>
      `;
      const bHdr = $("#btn-logout-hdr");
      if (bHdr) bHdr.onclick = logout;
    }
    if (navAuth) {
      navAuth.innerHTML = `<button class="btn-auth-nav" id="btn-nav-logout" style="background:#ff859c;border-color:#ff859c;color:#16203b">Keluar (${nimStr})</button>`;
      const bNav = $("#btn-nav-logout");
      if (bNav) bNav.onclick = logout;
    }

    renderPassportStamps();
    renderPassportExplore();
    populateFavoritesDropdowns();
  } else {
    // Tampilan ketika belum login
    if (pGuest) pGuest.style.display = "block";
    if (pUser) pUser.style.display = "none";

    if (uhStatus) {
      uhStatus.innerHTML = `<button class="btn-auth-nav" id="btn-hdr-login">Login Maba</button>`;
      const bLogin = $("#btn-hdr-login");
      if (bLogin) bLogin.onclick = () => openLoginModal();
    }
    if (navAuth) {
      navAuth.innerHTML = `<button class="btn-auth-nav" id="btn-nav-login">Login Maba</button>`;
      const bNavLogin = $("#btn-nav-login");
      if (bNavLogin) bNavLogin.onclick = () => openLoginModal();
    }
  }

  loadLeaderboard();
}

async function handleLoginSubmit(nim, pass, msgEl) {
  if (msgEl) {
    msgEl.className = "form-msg";
    msgEl.textContent = "Memverifikasi akun…";
  }

  try {
    const res = await apiCall({ action: "login", nim: nim, password: pass });
    if (res.status === "ok" && res.user) {
      currentUser = res.user;
      localStorage.setItem(STORAGE_KEY_USER, JSON.stringify(currentUser));
      if (res.visited) {
        currentVisits = res.visited;
        localStorage.setItem(STORAGE_KEY_VISITS + currentUser.nim, JSON.stringify(currentVisits));
      }
      if (res.favorites) {
        currentFavs = res.favorites;
        localStorage.setItem(STORAGE_KEY_FAVS + currentUser.nim, JSON.stringify(currentFavs));
      }
      if (msgEl) {
        msgEl.className = "form-msg ok";
        msgEl.textContent = "Login berhasil! Memuat passport…";
      }
      setTimeout(() => {
        closeLoginModal();
        updateAuthUI();
      }, 600);
    } else {
      if (msgEl) {
        msgEl.className = "form-msg err";
        msgEl.textContent = res.message || "Login gagal. Periksa NIM dan tanggal lahir.";
      }
    }
  } catch (err) {
    if (msgEl) {
      msgEl.className = "form-msg err";
      msgEl.textContent = "Gagal terhubung ke server. Silakan coba lagi.";
    }
  }
}

function logout() {
  if (!confirm("Apakah kamu yakin ingin keluar dari akun passport?")) return;
  currentUser = null;
  localStorage.removeItem(STORAGE_KEY_USER);
  updateAuthUI();
}

// Listener Form Login Utama (di Card Passport)
const formLogin = $("#form-login");
if (formLogin) {
  formLogin.onsubmit = e => {
    e.preventDefault();
    const nim = $("#login-nim").value.trim();
    const pass = $("#login-pass").value.trim();
    handleLoginSubmit(nim, pass, $("#login-msg"));
  };
}

// Listener Form Login Modal (dari Header)
const formModalLogin = $("#form-modal-login");
if (formModalLogin) {
  formModalLogin.onsubmit = e => {
    e.preventDefault();
    const nim = $("#modal-login-nim").value.trim();
    const pass = $("#modal-login-pass").value.trim();
    handleLoginSubmit(nim, pass, $("#modal-login-msg"));
  };
}

const loginModal = $("#login-modal");
function openLoginModal() {
  if (loginModal) loginModal.removeAttribute("hidden");
}
function closeLoginModal() {
  if (loginModal) loginModal.setAttribute("hidden", "");
}
const btnCloseLogin = $("#btn-close-login");
if (btnCloseLogin) btnCloseLogin.onclick = closeLoginModal;
if (loginModal) loginModal.onclick = e => { if (e.target.id === "login-modal") closeLoginModal(); };

const btnLogoutMain = $("#btn-logout-main");
if (btnLogoutMain) btnLogoutMain.onclick = logout;

// ========================================================
// RENDERING PASSPORT STAMPS (16 KOTAK ORMAFAIR & 4 ORMAEXPLORE)
// ========================================================

function renderPassportStamps() {
  const grid = $("#stamp-grid-fair");
  const countEl = $("#count-fair");
  if (!grid) return;

  const totalVisited = currentVisits.length;
  if (countEl) countEl.textContent = totalVisited;

  // 16 Slot Grid Sesuai Template Gambar
  let html = "";
  for (let i = 0; i < 16; i++) {
    const boothCode = currentVisits[i];
    if (boothCode && BOOTHS[boothCode]) {
      const b = BOOTHS[boothCode];
      const rot = ((i % 5) - 2) * 2; // variasi rotasi stempel stempel miring -4deg sd 4deg
      html += `
        <div class="stamp-slot filled" style="--rot:${rot}deg" title="${esc(b.name)} (${b.code})">
          <div class="stamp-logo-img">${lg(b.name)}</div>
          <span class="stamp-code">${b.code}</span>
        </div>
      `;
    } else {
      html += `<div class="stamp-slot empty" data-num="${i + 1}"></div>`;
    }
  }
  grid.innerHTML = html;

  renderAllStampsList();
}

function renderPassportExplore() {
  const grid = $("#stamp-grid-explore");
  if (!grid) return;

  // Default 4 Sesi OrmaExplore (Keahlian Khusus, Manajerial, Olahraga, Seni)
  const defaultExplore = [
    { sesi: 1, kategori: "Keahlian Khusus", ormawa: "Mini Class Keahlian" },
    { sesi: 2, kategori: "Manajerial & Akademik", ormawa: "Mini Class Manajerial" },
    { sesi: 3, kategori: "Olahraga", ormawa: "Mini Class Olahraga" },
    { sesi: 4, kategori: "Seni", ormawa: "Mini Class Seni" }
  ];

  grid.innerHTML = defaultExplore.map(item => `
    <div class="stamp-slot-4 filled">
      <span class="sesi-lbl">Sesi ${item.sesi}</span>
      <span class="ormawa-lbl">${esc(item.ormawa)}</span>
      <small style="font-size:.62rem;color:var(--cm);margin-top:2px">${esc(item.kategori)}</small>
    </div>
  `).join("");
}

// Daftar Lengkap 53 Booth Drawer / Toggle
function renderAllStampsList() {
  const container = $("#all-stamps-list");
  if (!container) return;

  container.innerHTML = Object.values(BOOTHS).map(b => {
    const isVisited = currentVisits.includes(b.code);
    return `
      <div class="as-item ${isVisited ? "visited" : "unvisited"}">
        <span class="as-check">${isVisited ? "✓" : ""}</span>
        <div>
          <b style="display:block">${b.code}</b>
          <span style="font-size:.72rem">${esc(b.name)}</span>
        </div>
      </div>
    `;
  }).join("");
}

const btnToggleAll = $("#btn-toggle-all-stamps");
const allStampsPanel = $("#all-stamps-panel");
const btnCloseAllStamps = $("#btn-close-all-stamps");

if (btnToggleAll && allStampsPanel) {
  btnToggleAll.onclick = () => {
    const isHidden = allStampsPanel.hasAttribute("hidden");
    if (isHidden) allStampsPanel.removeAttribute("hidden");
    else allStampsPanel.setAttribute("hidden", "");
  };
}
if (btnCloseAllStamps && allStampsPanel) {
  btnCloseAllStamps.onclick = () => allStampsPanel.setAttribute("hidden", "");
}

// Favorite Booth & Favorite Ormawa Populator
function populateFavoritesDropdowns() {
  const selBooth = $("#fav-booth");
  const selOrmawa = $("#fav-ormawa");
  if (!selBooth || !selOrmawa) return;

  const sortedOrmawa = Object.values(BOOTHS).sort((a, b) => a.name.localeCompare(b.name));

  let boothOpts = '<option value="">-- Pilih Booth Terfavorit --</option>';
  let ormawaOpts = '<option value="">-- Pilih Ormawa Terfavorit --</option>';

  sortedOrmawa.forEach(b => {
    const bSel = currentFavs.booth === b.code ? " selected" : "";
    const oSel = currentFavs.ormawa === b.name ? " selected" : "";
    boothOpts += `<option value="${b.code}"${bSel}>${b.code} - ${esc(b.name)}</option>`;
    ormawaOpts += `<option value="${esc(b.name)}"${oSel}>${esc(b.name)}</option>`;
  });

  selBooth.innerHTML = boothOpts;
  selOrmawa.innerHTML = ormawaOpts;
}

const btnSaveFav = $("#btn-save-fav");
if (btnSaveFav) {
  btnSaveFav.onclick = async () => {
    if (!currentUser) return;
    const b = $("#fav-booth").value;
    const o = $("#fav-ormawa").value;
    const statusEl = $("#fav-status");

    currentFavs = { booth: b, ormawa: o };
    localStorage.setItem(STORAGE_KEY_FAVS + currentUser.nim, JSON.stringify(currentFavs));

    if (statusEl) {
      statusEl.textContent = "Menyimpan…";
      statusEl.style.color = "#5a361f";
    }

    try {
      await apiCall({ action: "save_favorites", nim: currentUser.nim, booth: b, ormawa: o });
      if (statusEl) {
        statusEl.textContent = "✓ Tersimpan!";
        statusEl.style.color = "#288339";
        setTimeout(() => { if (statusEl) statusEl.textContent = ""; }, 2500);
      }
    } catch (e) {
      if (statusEl) statusEl.textContent = "✓ Tersimpan di perangkat";
    }
  };
}

// ========================================================
// FITUR 3 & 4: KAMERA SCANNER QR BOOTH & VALIDASI KODE
// ========================================================

let html5QrScanner = null;
const scannerModal = $("#scanner-modal");
const btnOpenScanner = $("#btn-open-scanner");
const btnCloseScanner = $("#btn-close-scanner");
const scFeedback = $("#scanner-feedback");

if (btnOpenScanner) {
  btnOpenScanner.onclick = () => {
    if (!currentUser) {
      alert("Silakan login terlebih dahulu untuk scan QR booth.");
      return;
    }
    openScannerModal();
  };
}

function openScannerModal() {
  if (scannerModal) scannerModal.removeAttribute("hidden");
  if (scFeedback) { scFeedback.textContent = ""; scFeedback.className = "sc-feedback"; }
  startCameraScanner();
}

function closeScannerModal() {
  stopCameraScanner();
  if (scannerModal) scannerModal.setAttribute("hidden", "");
}

if (btnCloseScanner) btnCloseScanner.onclick = closeScannerModal;
if (scannerModal) scannerModal.onclick = e => { if (e.target.id === "scanner-modal") closeScannerModal(); };

function startCameraScanner() {
  if (typeof Html5Qrcode === "undefined") {
    if (scFeedback) {
      scFeedback.className = "sc-feedback err";
      scFeedback.textContent = "Library pemindai belum siap. Gunakan input manual di bawah.";
    }
    return;
  }

  // Jika scanner sudah jalan, hentikan dulu
  stopCameraScanner();

  html5QrScanner = new Html5Qrcode("qr-reader");
  const config = { fps: 10, qrbox: { width: 250, height: 250 } };

  html5QrScanner.start(
    { facingMode: "environment" },
    config,
    onQrScanSuccess,
    () => { /* silent scan frame error */ }
  ).catch(err => {
    console.warn("Camera start warning:", err);
    if (scFeedback) {
      scFeedback.className = "sc-feedback err";
      scFeedback.textContent = "Izin kamera tidak aktif atau kamera tidak ditemukan. Silakan masukkan kode booth secara manual di bawah.";
    }
  });
}

function stopCameraScanner() {
  if (html5QrScanner) {
    html5QrScanner.stop().then(() => {
      html5QrScanner.clear();
      html5QrScanner = null;
    }).catch(() => {
      html5QrScanner = null;
    });
  }
}

// Handler ketika QR berhasil terdeteksi kamera
function onQrScanSuccess(decodedText) {
  processBoothCode(decodedText);
}

// Form Input Kode Booth Manual
const formManual = $("#form-manual-code");
if (formManual) {
  formManual.onsubmit = e => {
    e.preventDefault();
    const code = $("#input-manual-code").value.trim().toUpperCase();
    if (!code) return;
    processBoothCode(code);
    $("#input-manual-code").value = "";
  };
}

// Memproses dan memvalidasi kode booth (baik dari kamera maupun input manual)
async function processBoothCode(rawInput) {
  if (!currentUser) return;

  // Ekstrak kode unik: cari pola O2601 - O2653 dari teks atau URL
  let detectedCode = "";
  const match = String(rawInput).toUpperCase().match(/O26\d{2}/);
  if (match) {
    detectedCode = match[0];
  } else {
    detectedCode = String(rawInput).trim().toUpperCase();
  }

  const booth = BOOTHS[detectedCode];
  if (!booth) {
    if (scFeedback) {
      scFeedback.className = "sc-feedback err";
      scFeedback.textContent = `Kode "${detectedCode}" tidak cocok dengan booth ormawa mana pun.`;
    }
    return;
  }

  // Cek apakah sudah pernah dikunjungi
  if (currentVisits.includes(detectedCode)) {
    if (scFeedback) {
      scFeedback.className = "sc-feedback err";
      scFeedback.textContent = `Kamu sudah pernah mengumpulkan stempel ${booth.name}!`;
    }
    return;
  }

  // Berhasil menemukan booth baru!
  if (scFeedback) {
    scFeedback.className = "sc-feedback ok";
    scFeedback.textContent = `Menyimpan stempel ${booth.name}…`;
  }

  // Getar hp jika didukung
  if (navigator.vibrate) navigator.vibrate([100, 50, 100]);

  try {
    const res = await apiCall({
      action: "scan",
      nim: currentUser.nim,
      booth: detectedCode,
      ormawa: booth.name
    });

    if (res.status === "ok") {
      if (!currentVisits.includes(detectedCode)) {
        currentVisits.push(detectedCode);
      }
      localStorage.setItem(STORAGE_KEY_VISITS + currentUser.nim, JSON.stringify(currentVisits));

      if (scFeedback) {
        scFeedback.className = "sc-feedback ok";
        scFeedback.textContent = `🎉 Berhasil! Stempel ${booth.name} (${detectedCode}) telah ditambahkan!`;
      }

      renderPassportStamps();
      loadLeaderboard();

      setTimeout(() => {
        closeScannerModal();
      }, 1600);
    } else {
      if (scFeedback) {
        scFeedback.className = "sc-feedback err";
        scFeedback.textContent = res.message || "Gagal menyimpan stempel booth.";
      }
    }
  } catch (err) {
    // Fallback simpan lokal jika koneksi terputus
    if (!currentVisits.includes(detectedCode)) {
      currentVisits.push(detectedCode);
      localStorage.setItem(STORAGE_KEY_VISITS + currentUser.nim, JSON.stringify(currentVisits));
    }
    if (scFeedback) {
      scFeedback.className = "sc-feedback ok";
      scFeedback.textContent = `🎉 Stempel ${booth.name} berhasil dicatat offline di perangkatmu!`;
    }
    renderPassportStamps();
    loadLeaderboard();
    setTimeout(() => { closeScannerModal(); }, 1600);
  }
}

// ========================================================
// FITUR 4: LEADERBOARD REALTIME & TIE-BREAKER TIMESTAMP
// ========================================================

async function loadLeaderboard() {
  const pd = $("#pd");
  const tbody = $("#lb-table-body");
  const lbu = $("#lbu");
  const myPos = $("#lb-my-pos");

  try {
    const d = await apiCall({ action: "leaderboard" });
    if (d.status !== "ok") throw 0;

    const list = d.top || [];

    // 1. Render Podium Top 3
    if (pd) {
      const top3 = list.slice(0, 3);
      // Susun urutan visual podium: Rank 2 di kiri, Rank 1 di tengah, Rank 3 di kanan
      const order = [
        [top3[1], 2],
        [top3[0], 1],
        [top3[2], 3]
      ];

      pd.innerHTML = order.map(([u, r], i) => `
        <div class="pc2${r === 1 ? " r1" : ""}" style="--i:${i}">
          <div class="rk">${r}</div>
          <b>${u ? esc(u.nama) : "—"}</b>
          <span>${u ? u.jumlah : "-"}</span>
          <small>booth ${u && u.waktu_label ? `<br><span class="time-badge">${u.waktu_label}</span>` : ""}</small>
        </div>
      `).join("");
    }

    // 2. Render Tabel Top 10 Lengkap dengan Timestamp Tie-Breaker
    if (tbody) {
      tbody.innerHTML = list.map(item => {
        const isMe = currentUser && String(item.nim) === String(currentUser.nim);
        const rankClass = item.rank === 1 ? "r1" : item.rank === 2 ? "r2" : item.rank === 3 ? "r3" : "";
        
        let timeDisplay = item.waktu_label || "-";
        if (!item.waktu_label && item.timestamp) {
          try {
            timeDisplay = new Date(item.timestamp).toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit", second: "2-digit" });
          } catch (e) {}
        }

        return `
          <tr class="${isMe ? "my-row" : ""}">
            <td><span class="badge-rank ${rankClass}">${item.rank}</span></td>
            <td>
              <b>${esc(item.nama)}</b>
              ${isMe ? ' <span class="badge-status" style="font-size:.65rem;background:var(--acc)">Kamu</span>' : ""}
            </td>
            <td style="text-align:center"><b style="font-size:1.1rem;color:var(--ci)">${item.jumlah}</b> <small style="color:var(--cm)">booth</small></td>
            <td style="text-align:right"><span class="time-badge">${timeDisplay}</span></td>
          </tr>
        `;
      }).join("");
    }

    // 3. Status Update dan Posisi Saya
    if (lbu) {
      const timeStr = new Date(d.updated || Date.now()).toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" });
      lbu.textContent = "Pembaruan: " + timeStr + (API ? "" : " (Mode Demo)");
    }

    if (myPos && currentUser) {
      const myItem = list.find(x => String(x.nim) === String(currentUser.nim));
      if (myItem) {
        myPos.textContent = `Posisimu: Peringkat #${myItem.rank} (${myItem.jumlah} booth)`;
      } else {
        const myCount = currentVisits.length;
        myPos.textContent = `Kunjunganmu: ${myCount} booth`;
      }
    }
  } catch (e) {
    if (lbu) lbu.textContent = "Leaderboard belum bisa dimuat.";
  }
}

const btnRefreshLb = $("#btn-refresh-lb");
if (btnRefreshLb) btnRefreshLb.onclick = loadLeaderboard;

// Inisialisasi awal saat halaman dimuat
initAuth();
