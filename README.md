# Portofolio Pribadi (React + Vite + Tailwind CSS)

Website portofolio satu halaman dengan desain minimalis, responsif, dan animasi fade-in halus saat scroll.

## Menjalankan di lokal

```bash
npm install
npm run dev
```

Buka alamat yang ditampilkan Vite (biasanya `http://localhost:5173`).

Perintah lain:

```bash
npm run build     # membuat versi produksi di folder dist/
npm run preview   # melihat hasil build produksi di lokal
```

## Mengubah konten

Hampir semua konten ada di **`src/data/portfolio.js`**:

| Yang ingin diganti | File | Bagian |
| --- | --- | --- |
| Nama, inisial, email, LinkedIn, GitHub, Instagram, TikTok | `src/data/portfolio.js` | `personal` |
| Foto profil | `src/data/portfolio.js` → `personal.photo` | Letakkan gambar di `public/images/`, lalu isi path mis. `/images/foto-saya.jpg` |
| Profesi, deskripsi hero, tombol, teks menu, dll. | `src/data/portfolio.js` | `content.id`, `content.en`, `content.ja`, `content.zh` |
| Lokasi, paragraf "Tentang", angka statistik | `src/data/portfolio.js` | `content.<bahasa>.about` dan `about` |
| Titik peta lokasi | `src/data/portfolio.js` | `location` (koordinat `lat` / `lng`) |
| Daftar skill | `src/data/portfolio.js` | `skillGroups` |
| Proyek (judul, deskripsi, gambar, teknologi, tautan) | `src/data/portfolio.js` | `projects` — judul/deskripsi diisi per bahasa |
| Teks Hobby & Materi (kategori, judul, deskripsi) | `src/data/portfolio.js` | `content.<bahasa>.hobby` dan `content.<bahasa>.materi` |
| Foto galeri Hobby | `src/data/portfolio.js` → `hobbyPhotos` | Letakkan gambar di `public/images/` (saat ini `foto1.jpeg`–`foto5.jpeg`), lalu daftarkan path-nya di array `hobbyPhotos` |
| Slideshow Instagram & TikTok di Hobby | `src/data/portfolio.js` → `hobbyHighlights`, `tiktokPosts` | Cover di `public/images/highlights/` dan `public/images/tiktok/`; keduanya tampil bergabung di slideshow `SocialSlider` |
| Halaman materi bahasa (Jepang, Mandarin, Korea) | `src/data/portfolio.js` | `languagePages` — satu objek per halaman |
| Materi lengkap bahasa (kosakata, tata bahasa, dialog, bacaan) | `src/data/languageMaterials/` | Hasil `npm run sync:lang` dari repo sumber |
| Materi MTCNA (panduan MikroTik lengkap) | `public/images/materi-mtcna.html` | Halaman mandiri yang ditautkan dari grup MikroTik |
| Judul tab browser & meta description | `src/data/portfolio.js` | `content.<bahasa>.meta` |
| Warna aksen & font | `tailwind.config.js` | `colors` dan `fontFamily` |

## Ganti bahasa

Tombol di navbar (sebelah kanan) membuka menu **ID / EN / JP / ZH**. Pilihan tersimpan di `localStorage`, jadi tetap terpakai setelah halaman dimuat ulang. Teks yang berbeda tiap bahasa ditulis dengan pola:

```js
title: { id: 'Toko Online', en: 'Online Store', ja: 'オンラインストア', zh: '在线商店' }
```

Untuk menambah bahasa baru: tambahkan item di `languages`, lalu salin blok `content.id` menjadi kode bahasa baru dan terjemahkan isinya.

Menu **Materi** punya submenu **Mikrotik / Bahasa / Lain-lain** yang mengarah ke grup di section `#materi`. Submenu **Bahasa** bercabang lagi ke halaman **Jepang / Mandarin / Korea**. Setiap item materi bisa diberi `url` agar judulnya menjadi tautan; jika `url` kosong, item tampil dengan label “Segera”. Tambahkan `newTab: true` jika tautan harus dibuka di tab baru, seperti materi MTCNA.

### Materi MTCNA

Panduan MikroTik lengkap ada di **`public/images/materi-mtcna.html`** dan ditautkan dari kartu **Mikrotik** sebagai “Materi MTCNA Lengkap”. Halaman ini mandiri (HTML + CSS + JavaScript dalam satu file), berisi 18 modul, contoh perintah RouterOS, cheat sheet, latihan soal, serta progres belajar yang disimpan di `localStorage`.

Karena berada di folder `public`, file disalin apa adanya saat build dan bisa dibuka di `/images/materi-mtcna.html`. Tautan “Kembali ke portofolio” di halaman tersebut mengarah ke `#materi-mikrotik`. Untuk memperbarui materi, cukup ganti file HTML-nya tanpa mengubah kode React.

### Galeri foto Hobby

Section **Hobby** menampilkan galeri foto yang berganti otomatis setiap 4,8 detik, berdampingan dengan slideshow **Instagram & TikTok** yang menggabungkan cover sorotan Instagram dan cover video TikTok dalam satu panel ringkas. Foto galeri yang dipakai saat ini adalah `public/images/foto1.jpeg` sampai `foto5.jpeg`; daftarnya diatur di array `hobbyPhotos` pada `src/data/portfolio.js`. Jumlah slide dan thumbnail mengikuti panjang array, jadi untuk menambah foto cukup salin file ke `public/images/` dan tambahkan path-nya ke `hobbyPhotos` (tanpa perlu mengubah komponen).

Galeri berhenti bergerak saat kursor berada di atasnya, saat tab browser tidak aktif, atau jika pengunjung mengaktifkan pengaturan **prefers-reduced-motion**. Pengunjung tetap bisa memakai tombol jeda/lanjutkan, panah sebelumnya/berikutnya, thumbnail, atau menggeser foto di layar sentuh. Label dan teks bantuan galeri ada di `content.<bahasa>.hobby` (`galleryLabel`, `galleryHint`, `photoAlt`, `prevPhoto`, `nextPhoto`, `pauseSlideshow`, `playSlideshow`).

Slideshow **Instagram & TikTok** (`src/components/SocialSlider.jsx`) menggabungkan `hobbyHighlights` dan `tiktokPosts` secara berselang-seling, lalu menampilkannya satu per satu dengan autoplay, tombol panah, dan dukungan geser di layar sentuh. Setiap slide menampilkan asal platform, judul, jumlah tayangan atau kunjungan, serta tautan ke sorotan/video aslinya. Teks antarmuka memakai `socialLabel`, `socialHint`, dan `socialOpen` di `content.<bahasa>.hobby`.

#### Sorotan Instagram

Daftar sorotan diambil dari profil [@fuadarben](https://www.instagram.com/fuadarben/) dan diatur di array `hobbyHighlights` (`src/data/portfolio.js`). Setiap item berisi `title`, `image` (cover di `public/images/highlights/`), `url` (tautan sorotan asli), serta `count` opsional seperti `2x` atau `5x`. Klik kartu akan membuka sorotan tersebut di Instagram.

Instagram membatasi akses ke cerita sorotan tanpa login, sehingga beberapa cover tidak bisa diunduh. Untuk item seperti itu, `image` diganti dengan `icon` (`city`, `mountain`, `music`, atau `waterfall`) agar tampil sebagai cover gradien. Jika Anda punya screenshot cover aslinya, simpan ke `public/images/highlights/` lalu ganti `icon` menjadi `image: '/images/highlights/namafile.jpg'`.

#### Video TikTok

Cover video diambil dari akun [@fuad6175](https://www.tiktok.com/@fuad6175) dan diatur di array `tiktokPosts` (`src/data/portfolio.js`). Setiap item berisi `title` (judul ringkas), `caption` (deskripsi asli), `views`, `cover` (di `public/images/tiktok/`), dan `url` video. Klik kartu akan membuka video aslinya di TikTok. Untuk menambah video, unduh cover-nya ke `public/images/tiktok/` lalu tambahkan item baru ke `tiktokPosts`.

### Halaman materi bahasa

Halaman bahasa memakai rute hash agar tetap aman di hosting statis (tanpa konfigurasi rewrite server):

- `#/bahasa/jepang`
- `#/bahasa/mandarin`
- `#/bahasa/korea`

Isi tiap halaman (judul, topik, frasa, tips, sumber belajar) diatur di array `languagePages` pada `src/data/portfolio.js`. Setiap teks yang perlu diterjemahkan memakai pola `{ id, en, ja, zh }`, sehingga ikut berganti saat bahasa situs diubah.

Di bawah ringkasan tersebut ada penjelajah materi lengkap dengan tab **Kosakata / Tata bahasa / Percakapan / Bacaan**. Datanya berasal dari repo [fuadarben9-source/fuadarben](https://github.com/fuadarben9-source/fuadarben) dan disimpan per bahasa di `src/data/languageMaterials/`:

- **Jepang**: 372 kosakata, 22 kategori, 49 pola kalimat, 11 dialog, 2 bacaan.
- **Mandarin**: 375 kosakata, 22 kategori, 50 pola kalimat, 11 dialog, 2 bacaan.
- **Korea**: 372 kosakata, 22 kategori, 49 pola kalimat, 11 dialog, 2 bacaan.

Data tersebut dihasilkan otomatis dengan `npm run sync:lang` (lihat `scripts/sync-language-data.mjs`). Skrip mengunduh `nihongo.html`, `mandarin.html`, dan `korea.html` dari repo sumber, mengekstrak array `VOCAB`, `L2`–`L5`, lalu menulis file data terstruktur. Arti kosakata tetap memakai bahasa Indonesia sesuai sumber aslinya. Setiap file bahasa dimuat secara lazy sehingga halaman utama tidak ikut mengunduh seluruh materi.

Pelafalan memakai **Web Speech API** bawaan browser (tanpa layanan eksternal). Klik kartu kosakata atau ikon speaker di kartu, tata bahasa, dialog, frasa, dan bacaan untuk mendengarnya. Suara mengikuti bahasa halaman (`ja-JP`, `zh-CN`, `ko-KR`) dan otomatis berhenti saat berpindah tab atau halaman. Jika browser tidak mendukung Web Speech API, tombol speaker tidak ditampilkan.

Untuk menambah halaman bahasa baru (misalnya Prancis): salin satu objek di `languagePages`, ubah `slug` menjadi `prancis`, tambahkan tautannya di submenu `navItems` (bagian `bahasa`) dan di `content.<bahasa>.materi.groups` (item dengan `key: 'bahasa'`), lalu daftarkan loader datanya di `src/data/languageMaterials.js`. Halaman otomatis tersedia di `#/bahasa/prancis`.

Foto profil saat ini ada di `public/images/fuad.jpeg`. Ilustrasi lama tetap tersimpan sebagai `profile-afu.svg`, dan gambar proyek placeholder ada di `public/images/` (`project-1.svg`, `project-2.svg`, `project-3.svg`).

### Mengganti foto profil

1. Simpan foto Anda di folder `public/images/` dengan nama sederhana, misalnya `foto-saya.jpg` (huruf kecil, tanpa spasi).
2. Buka `src/data/portfolio.js`, lalu ubah `personal.photo` menjadi `'/images/foto-saya.jpg'`.
3. Format JPG, PNG, dan WebP didukung. Rasio ideal **4:5** (misalnya 800×1000 px), karena bingkai foto memotong gambar secara otomatis (`object-cover`).

> Formulir kontak mengirim pesan sungguhan ke `personal.email` melalui [Web3Forms](https://web3forms.com/). Access key-nya ada di `WEB3FORMS_ACCESS_KEY` pada `src/components/Contact.jsx`—aman dipublikasikan karena hanya berfungsi sebagai alias email tujuan. Jika pengiriman gagal, pengunjung bisa langsung memakai tautan email yang muncul di pesan error.

> Peta di bagian Kontak memakai [OpenStreetMap](https://www.openstreetmap.org/) (gratis, tanpa API key). Ubah `location.lat` dan `location.lng` di `src/data/portfolio.js` untuk memindahkan titiknya; teks alamatnya ada di `content.<bahasa>.about.location`.

## Struktur folder

```
src/
├── App.jsx
├── index.css
├── main.jsx
├── components/
│   ├── About.jsx
│   ├── Contact.jsx
│   ├── Footer.jsx
│   ├── Hero.jsx
│   ├── Hobby.jsx
│   ├── HobbyGallery.jsx
│   ├── LanguageMaterial.jsx
│   ├── LanguagePage.jsx
│   ├── Materi.jsx
│   ├── Navbar.jsx
│   ├── ProjectCard.jsx
│   ├── Projects.jsx
│   ├── Reveal.jsx
│   ├── SectionHeading.jsx
│   ├── SocialSlider.jsx
│   ├── LanguageSwitcher.jsx
│   └── icons.jsx
├── data/
│   ├── languageMaterials/
│   │   ├── jepang.js
│   │   ├── mandarin.js
│   │   └── korea.js
│   ├── languageMaterials.js
│   └── portfolio.js
└── i18n/
    └── LanguageContext.jsx
scripts/
└── sync-language-data.mjs
```
