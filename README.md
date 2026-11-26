# Website Ormafest 2026 (versi deploy v2)

Website statis (HTML, CSS, JavaScript) dengan integrasi Google Apps Script untuk sistem autentikasi, paspor interaktif, scan QR booth, dan leaderboard.

## Fitur Terbaru
1. **Login Akun Maba (1000 Akun)**:
   - Username: NIM maba
   - Password: Tanggal lahir format `yyyy/mm/dd` (misal: `2007/08/17`)
2. **Passport Interaktif 2 Halaman**:
   - Halaman Kiri: **ORMAFAIR** dengan grid 16 kotak (4x4) stempel stempel logo ormawa yang sudah dikunjungi.
   - Halaman Kanan: **ORMA EXPLORE** dengan 4 kotak stempel sesi + pilihan Favorite Booth & Favorite Ormawa.
3. **Kamera QR Code Scanner**:
   - Memindai QR Code unik di booth ormawa (`O2601` s.d. `O2653`).
   - Menyediakan opsi input manual jika kamera bermasalah.
4. **Leaderboard Realtime**:
   - Menampilkan peringkat maba teraktif berdasarkan jumlah booth yang dikunjungi.
   - Menggunakan timestamp waktu tercepat sebagai penentu peringkat jika jumlah kunjungan sama.
5. **Detail Filosofi Tema**:
   - Dibungkus dalam tombol toggle yang rapi dan interaktif.

## Struktur Berkas
- [index.html](file:///c:/Users/Abdur/Documents/ORMAFEST%202026/WEBSITE/ormafest-deploy-v2/index.html): Halaman utama, login modal, pemindai QR, paspor, dan leaderboard.
- [style.css](file:///c:/Users/Abdur/Documents/ORMAFEST%202026/WEBSITE/ormafest-deploy-v2/style.css): Desain antarmuka, buku paspor, animasi stempel, dan responsivitas.
- [script.js](file:///c:/Users/Abdur/Documents/ORMAFEST%202026/WEBSITE/ormafest-deploy-v2/script.js): Logika 53 ormawa (O2601 - O2653), autentikasi, scanner kamera, dan paspor.
- [apps-script/Code.gs](file:///c:/Users/Abdur/Documents/ORMAFEST%202026/WEBSITE/ormafest-deploy-v2/apps-script/Code.gs): Backend Google Apps Script untuk Google Spreadsheet.
- `img/passport-template.jpg`: Gambar acuan template paspor dari panitia.

## Petunjuk Import File Excel 1000 Akun ke Google Spreadsheet
1. Buat Google Spreadsheet baru.
2. Buat sheet dengan nama **`Akun Maba`**.
3. Di baris pertama (Header), isi:
   - Kolom A: `NIM`
   - Kolom B: `Password` (isi tanggal lahir format `yyyy/mm/dd`, misal `2007/08/17`)
   - Kolom C: `Nama`
4. Copy-paste data 1000 maba dari file Excel ke sheet tersebut.
5. Buat sheet pendukung lainnya:
   - Sheet **`Presensi OrmaFair`** (Header: `Timestamp` | `NIM` | `Nama` | `Kode Booth` | `Nama Ormawa`)
   - Sheet **`Favorit`** (Header: `Timestamp` | `NIM` | `Favorite Booth` | `Favorite Ormawa`)
   - Sheet **`Pilihan OrmaExplore`** (Header: `NIM` | `Nama` | `Kategori` | `Ormawa` | `Sesi`)
6. Pasang kode dari [apps-script/Code.gs](file:///c:/Users/Abdur/Documents/ORMAFEST%202026/WEBSITE/ormafest-deploy-v2/apps-script/Code.gs) di menu **Extensions > Apps Script**, lalu Deploy sebagai **Web App** (Who has access: **Anyone**).
7. Tempel URL Web App ke variabel `const API = "..."` di baris atas [script.js](file:///c:/Users/Abdur/Documents/ORMAFEST%202026/WEBSITE/ormafest-deploy-v2/script.js).
