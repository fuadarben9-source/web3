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
| Foto & media Hobby | `src/data/portfolio.js` → `hobbyPhotos`, `hobbyHighlights`, `tiktokPosts` | Gambar di `public/images/` (`foto1.jpeg`–`foto5.jpeg`), `public/images/highlights/`, dan `public/images/tiktok/`; semuanya tampil sebagai kartu seperti proyek |
| Halaman materi bahasa (Jepang, Mandarin, Korea) | `src/data/portfolio.js` | `languagePages` — satu objek per halaman |
| Materi lengkap bahasa (kosakata, tata bahasa, dialog, bacaan) | `src/data/languageMaterials/` | Hasil `npm run sync:lang` dari repo sumber |
| Materi MTCNA (panduan MikroTik lengkap) | `public/images/materi-mtcna.html` | Halaman mandiri yang ditautkan dari grup MikroTik |
| Judul tab browser & meta description | `src/data/portfolio.js` | `content.<bahasa>.meta` |
| Warna aksen & font | `tailwind.config.js` | `colors` dan `fontFamily` |

## Ganti bahasa

Tombol di navbar (sebelah kanan) membuka menu **ID / EN / JP / ZH / JV**. Pilihan tersimpan di `localStorage`, jadi tetap terpakai setelah halaman dimuat ulang. Teks yang berbeda tiap bahasa ditulis dengan pola:

```js
title: { id: 'Toko Online', en: 'Online Store', ja: 'オンラインストア', zh: '在线商店', jv: 'Toko Online' }
```

Untuk menambah bahasa baru: tambahkan item di `languages`, lalu salin blok `content.id` menjadi kode bahasa baru dan terjemahkan isinya.

Menu **Materi** punya submenu **Mikrotik / Bahasa / Lain-lain** yang mengarah ke grup di section `#materi`. Submenu **Bahasa** bercabang lagi ke halaman **Jepang / Mandarin / Korea**. Setiap item materi bisa diberi `url` agar judulnya menjadi tautan; jika `url` kosong, item tampil dengan label “Segera”. Tambahkan `newTab: true` jika tautan harus dibuka di tab baru, seperti materi MTCNA.

### Materi MTCNA

Panduan MikroTik lengkap ada di **`public/images/materi-mtcna.html`** dan ditautkan dari kartu **Mikrotik** sebagai “Materi MTCNA Lengkap”. Halaman ini mandiri (HTML + CSS + JavaScript dalam satu file), berisi 18 modul, contoh perintah RouterOS, cheat sheet, latihan soal, serta progres belajar yang disimpan di `localStorage`.

Karena berada di folder `public`, file disalin apa adanya saat build dan bisa dibuka di `/images/materi-mtcna.html`. Tautan “Kembali ke portofolio” di halaman tersebut mengarah ke `#materi-mikrotik`. Untuk memperbarui materi, cukup ganti file HTML-nya tanpa mengubah kode React.

### Galeri foto Hobby

Section **Hobby** menampilkan foto dan media sosial dalam bentuk **kartu bergaya Proyek** yang disusun **satu baris** dan bisa digeser ke samping. Setiap kartu berisi gambar di atas, judul dan tautan di bawah. Sumbernya tiga array di `src/data/portfolio.js` — `hobbyPhotos` untuk foto pribadi, `hobbyHighlights` untuk sorotan Instagram, dan `tiktokPosts` untuk cover video TikTok. Semua item digabung dan ditampilkan berurutan oleh `src/components/HobbyCard.jsx`.

Foto pribadi memakai `public/images/foto1.jpeg` sampai `foto5.jpeg`; jumlah kartu mengikuti panjang array, jadi untuk menambah foto cukup salin file ke `public/images/` dan tambahkan path-nya ke `hobbyPhotos`. Teks kartu foto memakai `photoTitle`, `photoMeta`, `photoOpen`, `galleryLabel`, dan `scrollHint` di `content.<bahasa>.hobby`.

Deretan kartu memakai `grid-flow-col` dengan satu baris dan `overflow-x-auto`, sehingga pengunjung bisa menggeser dengan swipe di layar sentuh, scrollbar, atau tombol panah di atas deretan. Di layar besar terlihat sekitar empat kolom sekaligus; di ponsel sekitar satu kolom. Di atas deretan ada **filter media** (Semua / Foto / Instagram / TikTok) lengkap dengan jumlah item, sehingga pengunjung bisa langsung melihat sumber yang diinginkan. Teks filternya memakai `filterLabel`, `filterAll`, dan `filterPhoto` di `content.<bahasa>.hobby`.

#### Sorotan Instagram

Daftar sorotan diambil dari profil [@fuadarben](https://www.instagram.com/fuadarben/) dan diatur di array `hobbyHighlights` (`src/data/portfolio.js`). Setiap item berisi `title`, `image` (cover di `public/images/highlights/`), `url` (tautan sorotan asli), serta `count` opsional seperti `2x` atau `5x`. Klik kartu akan membuka sorotan tersebut di Instagram.

Instagram membatasi akses ke cerita sorotan tanpa login, sehingga beberapa cover tidak bisa diunduh. Untuk item seperti itu, `image` diganti dengan `icon` (`city`, `mountain`, `music`, atau `waterfall`) agar tampil sebagai cover gradien. Jika Anda punya screenshot cover aslinya, simpan ke `public/images/highlights/` lalu ganti `icon` menjadi `image: '/images/highlights/namafile.jpg'`.

#### Video TikTok

Cover video diambil dari akun [@fuad6175](https://www.tiktok.com/@fuad6175) dan diatur di array `tiktokPosts` (`src/data/portfolio.js`). Setiap item berisi `title` (judul ringkas), `caption` (deskripsi asli), `views`, `cover` (di `public/images/tiktok/`), dan `url` video. Klik kartu akan membuka video aslinya di TikTok. Untuk menambah video, unduh cover-nya ke `public/images/tiktok/` lalu tambahkan item baru ke `tiktokPosts`.

### Jam dan tanggal di navbar

Di pojok kiri navbar, tepat di samping logo AFU, ada jam langsung yang menampilkan **jam, tanggal, dan tahun** dalam **Waktu Indonesia Barat (WIB)**. Tampilannya mengikuti bahasa situs lewat `Intl.DateTimeFormat` (`id-ID`, `en-US`, `ja-JP`, `zh-CN`, `jv-ID`) dan diperbarui di awal setiap menit. Komponennya ada di `src/components/Clock.jsx`. Jam tampil di ponsel dan layar lebar (≥1024px); pada lebar tablet disembunyikan agar menu tetap lega. Label aksesibilitasnya memakai `nav.clock` di `src/data/portfolio.js`.

### Mode mouse / kursor kustom

Tombol **Kursor** di navbar (desktop dan menu mobile) mengaktifkan/menonaktifkan kursor kustom berupa titik presisi + lingkaran yang mengikuti mouse dengan easing halus. Pilihan tersimpan di `localStorage` (`afu-mouse-mode`), sehingga tetap berlaku setelah reload. Fitur ini otomatis tidak muncul dan kursor asli tetap dipakai pada layar sentuh (`pointer: coarse`), browser tanpa hover, atau saat `prefers-reduced-motion` aktif. Logikanya ada di `src/mouse/MouseModeContext.jsx`, tombolnya di `src/components/MouseModeToggle.jsx`, dan CSS-nya di `src/index.css`.

### Statistik kunjungan di footer

Di bagian atas footer ada dua chip ringkas: **jumlah kunjungan situs** dan **perkiraan lokasi pengunjung** (mis. “Dari 🇮🇩 Blitar, Indonesia”). Komponennya `src/components/VisitorStats.jsx`.

- Jumlah kunjungan diambil dari penghitung gratis [Abacus](https://abacus.jasoncameron.dev) (`fuadarben-portfolio/visits`) dan bertambah **sekali per sesi browser** (refresh tidak menambah). Untuk mereset atau memakai penghitung lain, ubah `COUNTER_BASE`, `COUNTER_NAMESPACE`, dan `COUNTER_KEY` di komponen tersebut.
- Lokasi diambil dari [ipinfo.io](https://ipinfo.io) berdasarkan alamat IP pengunjung, lalu nama negara diterjemahkan sesuai bahasa situs memakai `Intl.DisplayNames`.
- Kedua permintaan berjalan di browser. Jika layanan diblokir atau gagal, chip terkait otomatis disembunyikan tanpa error.
- Teksnya memakai `footer.visits` dan `footer.location` (dengan placeholder `{place}`) di `src/data/portfolio.js`.

### Animasi

Animasi dibuat halus dan seperlunya agar tetap cocok dengan gaya editorial situs:

- **Reveal saat digulir**: `src/components/Reveal.jsx` memunculkan konten dengan fade + naik perlahan. Kartu proyek, Hobby, materi, dan paragraf memakai jeda bertingkat. Garis aksen pada judul section ikut “tumbuh” saat terlihat.
- **Latar Hero**: gradasi aksen bergerak sangat pelan (`animate-drift`, `animate-float-delayed`) dan garis peran memanjang saat halaman dibuka.
- **Transisi halaman**: halaman materi dan halaman utama memakai fade-up singkat saat rute berubah.
- **Interaksi**: kartu terangkat saat hover, gambar membesar perlahan, ikon materi beranimasi, tombol memberi respons tekan, dan angka kunjungan di footer menghitung naik saat dimuat.
- **Reduced motion**: seluruh animasi dan transisi otomatis dimatikan bila pengunjung mengaktifkan `prefers-reduced-motion` di sistemnya.

Semua keyframes dan utilitas animasi ada di `src/index.css`. Untuk menambah animasi baru, tambahkan keyframes di sana lalu pakai kelasnya dengan `motion-safe:` atau pastikan masuk ke blok reduced-motion.

### Optimasi performa & SEO

- **Code splitting**: React dipisahkan ke chunk `react-vendor` lewat `manualChunks` di `vite.config.js`, sehingga cache vendor tetap awet saat konten berubah.
- **Gambar**: gambar di bawah lipatan memakai `loading="lazy"` dan `decoding="async"`, dan rasio bingkainya sudah ditentukan agar tidak ada layout shift. Peta OpenStreetMap juga dimuat lazy.
- **Jam**: hanya render ulang di awal setiap menit, bukan tiap detik.
- **SEO**: `src/App.jsx` memperbarui `document.title`, meta description, Open Graph/Twitter, canonical, dan JSON-LD `Person` sesuai bahasa aktif. `index.html` menyediakan tag default untuk crawler, dan `public/robots.txt` mengizinkan semua mesin pencari.
- **Scroll**: indikator progres tipis di paling atas plus tombol kembali ke atas (`src/components/ScrollUI.jsx`), memakai listener scroll pasif yang dibatasi satu pembaruan per frame.

### Halaman materi bahasa

Halaman bahasa memakai rute hash agar tetap aman di hosting statis (tanpa konfigurasi rewrite server):

- `#/bahasa/jepang`
- `#/bahasa/mandarin`
- `#/bahasa/korea`

Isi tiap halaman (judul, topik, frasa, tips, sumber belajar) diatur di array `languagePages` pada `src/data/portfolio.js`. Setiap teks yang perlu diterjemahkan memakai pola `{ id, en, ja, zh }`, sehingga ikut berganti saat bahasa situs diubah.

Catatan penting:
- **Sorotan Instagram di section Hobby tidak sinkron otomatis.** Data diambil dari `hobbyHighlights` di `src/data/portfolio.js` dan cover lokal di `public/images/highlights/`. Saat ada sorotan baru di Instagram, tambah/update itemnya secara manual.
- Repo ini punya workflow **Auto deploy** (`.github/workflows/deploy.yml`) yang build + deploy ke GitHub Pages setiap 2 jam (UTC) dan saat push ke `main`. Aktifkan sekali di GitHub: **Settings ? Pages ? Source: GitHub Actions**, lalu jalankan workflow ?Auto deploy? dari tab Actions.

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
│   ├── Clock.jsx
│   ├── Contact.jsx
│   ├── Footer.jsx
│   ├── Hero.jsx
│   ├── Hobby.jsx
│   ├── HobbyCard.jsx
│   ├── LanguageMaterial.jsx
│   ├── LanguagePage.jsx
│   ├── Materi.jsx
│   ├── Navbar.jsx
│   ├── ProjectCard.jsx
│   ├── Projects.jsx
│   ├── Reveal.jsx
│   ├── ScrollUI.jsx
│   ├── SectionHeading.jsx
│   ├── VisitorStats.jsx
│   ├── LanguageSwitcher.jsx
│   ├── MouseModeToggle.jsx
│   └── icons.jsx
├── data/
│   ├── languageMaterials/
│   │   ├── jepang.js
│   │   ├── mandarin.js
│   │   └── korea.js
│   ├── languageMaterials.js
│   └── portfolio.js
├── i18n/
│   └── LanguageContext.jsx
└── mouse/
    └── MouseModeContext.jsx
scripts/
└── sync-language-data.mjs
```
