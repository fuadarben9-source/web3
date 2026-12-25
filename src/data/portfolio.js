/**
 * ============================================================
 * FILE KONTEN PUSAT (5 BAHASA: ID / EN / JP / ZH / JV)
 * ============================================================
 * Semua teks website ada di file ini.
 *
 * Cara mengubah teks:
 * - Teks biasa: tulis langsung, mis. name: 'AFU'
 * - Teks yang berbeda per bahasa: isi kelima kunci `id`, `en`, `ja`, `zh`, `jv`
 *   (contoh: title: { id: '...', en: '...', ja: '...', zh: '...', jv: '...' })
 * - Proyek, skill, dan statistik juga memakai pola yang sama.
 *
 * Tip: teks bertanda "placeholder" sengaja dibiarkan agar mudah dikenali.
 * ============================================================
 */

// Pilihan bahasa pada menu switcher ----------------------------
export const languages = [
  { code: 'id', label: 'Indonesia', short: 'ID' },
  { code: 'en', label: 'English', short: 'EN' },
  { code: 'ja', label: 'µùÑµ£¼Þ¬×', short: 'JP' },
  { code: 'zh', label: 'õ©¡µûç', short: 'ZH' },
  { code: 'jv', label: 'Basa Jawa', short: 'JV' },
]

export const defaultLanguage = 'id'

// Foto galeri otomatis di section Hobby.
// Tambah/hapus path di sini; jumlah slide dan thumbnail menyesuaikan otomatis.
export const hobbyPhotos = [
  `${import.meta.env.BASE_URL}images/foto1.jpeg`,
  `${import.meta.env.BASE_URL}images/foto2.jpeg`,
  `${import.meta.env.BASE_URL}images/foto3.jpeg`,
  `${import.meta.env.BASE_URL}images/foto4.jpeg`,
  `${import.meta.env.BASE_URL}images/foto5.jpeg`,
]

// Sorotan (highlights) Instagram @fuadarben yang tampil di section Hobby.
// - image: cover asli dari Instagram (public/images/highlights/) bila tersedia.
// - icon : dipakai sebagai cover pengganti jika cover tidak bisa diambil.
//          Nilainya: 'city' | 'mountain' | 'music' | 'waterfall'
// - count: jumlah kunjungan, diambil dari judul sorotan (mis. "#5x").
// CATATAN: daftar ini tidak sinkron otomatis dari Instagram. Saat menambah/mengubah
// sorotan di Instagram, update juga array ini (dan simpan cover di public/images/highlights/).
// Sorotan (highlights) Instagram @fuadarben yang tampil di section Hobby.
// - image: cover asli dari Instagram (public/images/highlights/) bila tersedia.
// - icon : dipakai sebagai cover pengganti jika cover tidak bisa diambil.
//          Nilainya: 'city' | 'mountain' | 'music' | 'waterfall'
// - count: jumlah kunjungan, diambil dari judul sorotan (mis. "#5x").
// CATATAN: daftar ini TIDAK sinkron otomatis dari Instagram (API sorotan tidak publik/stabil).
// Saat menambah/mengubah sorotan di Instagram, update array ini dan simpan cover di public/images/highlights/.
export const hobbyHighlights = [
  {
    title: 'MT.Panderman',
    image: `${import.meta.env.BASE_URL}images/highlights/mt-panderman.jpg`,
    url: 'https://www.instagram.com/stories/highlights/17998743885019881/',
  },
  {
    title: 'Mt.Bokong',
    image: `${import.meta.env.BASE_URL}images/highlights/mt-bokong.jpg`,
    url: 'https://www.instagram.com/stories/highlights/18150037090590526/',
  },
  {
    title: 'Workout',
    image: `${import.meta.env.BASE_URL}images/highlights/01.jpg`,
    url: 'https://www.instagram.com/stories/highlights/18569983630068781/',
  },
  {
    title: 'MT.Kawi',
    image: `${import.meta.env.BASE_URL}images/highlights/02.jpg`,
    url: 'https://www.instagram.com/stories/highlights/18112763927238575/',
  },
  {
    title: 'JOGJA',
    image: `${import.meta.env.BASE_URL}images/highlights/jogja.jpg`,
    url: 'https://www.instagram.com/stories/highlights/17868686085626058/',
  },
  {
    title: 'Musik',
    image: `${import.meta.env.BASE_URL}images/highlights/04.jpg`,
    url: 'https://www.instagram.com/stories/highlights/18122775619875053/',
  },
  {
    title: 'BLITAR',
    image: `${import.meta.env.BASE_URL}images/highlights/blitar.jpg`,
    url: 'https://www.instagram.com/stories/highlights/18342728287301497/',
  },
  {
    title: 'MALANG',
    image: `${import.meta.env.BASE_URL}images/highlights/malang.jpg`,
    url: 'https://www.instagram.com/stories/highlights/18109400335942014/',
  },
  {
    title: 'Tumpak Sewu',
    image: `${import.meta.env.BASE_URL}images/highlights/07.jpg`,
    count: '2x',
    url: 'https://www.instagram.com/stories/highlights/17941715655257401/',
  },
  {
    title: 'MT.LAWU',
    image: `${import.meta.env.BASE_URL}images/highlights/mt-lawu.jpg`,
    count: '2x',
    url: 'https://www.instagram.com/stories/highlights/17977034444882956/',
  },
]

// Video TikTok @fuad6175 yang tampil di section Hobby.
// `cover` disimpan lokal di public/images/tiktok/ agar tidak bergantung CDN.
// `caption` adalah deskripsi asli dari TikTok, `title` versi ringkas untuk kartu.
export const tiktokPosts = [
  {
    title: 'Gunung Lawu & Kelud',
    caption: '#CapCut #lawumountain #keludmountain #gunungkawi',
    views: 286,
    cover: `${import.meta.env.BASE_URL}images/tiktok/01.jpg`,
    url: 'https://www.tiktok.com/@fuad6175/video/7710095814789516565',
  },
  {
    title: 'Gunung Kawi',
    caption: '15 November 2026 #gunungkawi #pendakifomo',
    views: 238,
    cover: `${import.meta.env.BASE_URL}images/tiktok/02.jpg`,
    url: 'https://www.tiktok.com/@fuad6175/video/7709503271483821332',
  },
  {
    title: 'Lawu 3265 mdpl',
    caption: '#lawu3265mdpl',
    views: 367,
    cover: `${import.meta.env.BASE_URL}images/tiktok/03.jpg`,
    url: 'https://www.tiktok.com/@fuad6175/video/7706168003091647750',
  },
  {
    title: 'Cerita pendakian',
    caption: '#cerita',
    views: 200,
    cover: `${import.meta.env.BASE_URL}images/tiktok/04.jpg`,
    url: 'https://www.tiktok.com/@fuad6175/video/7705186765396692245',
  },
  {
    title: 'Jogja',
    caption: 'Jogja #jogja #ceritajogja #infojogja',
    views: 287,
    cover: `${import.meta.env.BASE_URL}images/tiktok/05.jpg`,
    url: 'https://www.tiktok.com/@fuad6175/video/7690960873329806613',
  },
  {
    title: 'Kediri',
    caption: 'Telat Bgt Up nya #forrevenge #kediri',
    views: 308,
    cover: `${import.meta.env.BASE_URL}images/tiktok/06.jpg`,
    url: 'https://www.tiktok.com/@fuad6175/video/7681839198977969428',
  },
  {
    title: 'Tumpak Sewu',
    caption: '2x kesini #tumpaksewu',
    views: 383,
    cover: `${import.meta.env.BASE_URL}images/tiktok/07.jpg`,
    url: 'https://www.tiktok.com/@fuad6175/video/7675700439488253205',
  },
  {
    title: 'Lawu ÔÇö 8 orang',
    caption: 'Berangkat 8 orang #lawu3265mdpl #cemorosewu',
    views: 269,
    cover: `${import.meta.env.BASE_URL}images/tiktok/08.jpg`,
    url: 'https://www.tiktok.com/@fuad6175/video/7666829215727226132',
  },
  {
    title: 'Gunung & pantai',
    caption: '#explore #gunung #pantai',
    views: 268,
    cover: `${import.meta.env.BASE_URL}images/tiktok/09.jpg`,
    url: 'https://www.tiktok.com/@fuad6175/video/7660517196627578133',
  },
  {
    title: 'Tumpak Sewu sendiri',
    caption: 'Gak buruk juga pergi sendiri #tumpaksewu',
    views: 322,
    cover: `${import.meta.env.BASE_URL}images/tiktok/10.jpg`,
    url: 'https://www.tiktok.com/@fuad6175/video/7659261339260488980',
  },
]

// Menu navbar: `key` dipakai untuk mengambil terjemahan nav.<key>
// Item dengan `children` tampil sebagai dropdown (mis. Materi).
export const navItems = [
  { key: 'beranda', href: '#beranda' },
  { key: 'tentang', href: '#tentang' },
  { key: 'proyek', href: '#proyek' },
  { key: 'hobby', href: '#hobby' },
  {
    key: 'materi',
    href: '#materi',
    children: [
      { key: 'mikrotik', href: '#materi-mikrotik' },
      {
        key: 'bahasa',
        href: '#materi-bahasa',
        children: [
          { key: 'jepang', href: '#/bahasa/jepang' },
          { key: 'mandarin', href: '#/bahasa/mandarin' },
          { key: 'korea', href: '#/bahasa/korea' },
        ],
      },
      { key: 'lainnya', href: '#materi-lainnya' },
    ],
  },
  { key: 'kontak', href: '#kontak' },
]

// Ambil teks yang sesuai dengan bahasa aktif --------------------
export function pick(value, locale) {
  if (value && typeof value === 'object' && !Array.isArray(value)) {
    return value[locale] ?? value[defaultLanguage] ?? ''
  }
  return value
}

// Identitas & informasi yang tidak perlu diterjemahkan ---------
export const personal = {
  name: 'AFU', // ­ƒæë GANTI: nama Anda
  initials: 'AFU', // ­ƒæë GANTI: inisial untuk logo/foto placeholder
  email: 'fuadarben@gmail.com',
  linkedin: 'https://www.linkedin.com/in/fuadarben',
  github: 'https://github.com/fuadarben9-source',
  instagram: 'https://www.instagram.com/fuadarben/',
  tiktok: 'https://www.tiktok.com/@fuad6175',
  photo: `${import.meta.env.BASE_URL}images/fuad.jpeg`, // Foto profil di public/images/
}

// Koordinat lokasi untuk peta di bagian kontak -------------------
export const location = {
  lat: -8.074786190962143,
  lng: 112.23462170883442,
}

// Bagian "Tentang Saya": angka statistik ------------------------
export const about = {
  stats: [
    {
      value: '3+', // ­ƒæë GANTI sesuai data Anda
      label: {
        id: 'Tahun pengalaman',
        en: 'Years of experience',
        ja: 'Õ╣┤Òü«þÁîÚ¿ô',
        zh: 'Õ╣┤þ╗ÅÚ¬î',
      },
    },
    {
      value: '12+',
      label: {
        id: 'Proyek selesai',
        en: 'Projects completed',
        ja: 'Õ«îõ║åÒüùÒüƒÒâùÒâ¡Òé©ÒéºÒé»Òâê',
        zh: 'Õ«îµêÉÚí╣þø«',
      },
    },
    {
      value: '100%',
      label: {
        id: 'Perhatian pada detail',
        en: 'Attention to detail',
        ja: 'þ┤░Úâ¿Òü©Òü«ÒüôÒüáÒéÅÒéè',
        zh: 'µ│¿Úçìþ╗åÞèé',
      },
    },
  ],
}

// Daftar skill, dikelompokkan agar rapi --------------------------
export const skillGroups = [
  {
    title: { id: 'Frontend', en: 'Frontend', ja: 'ÒâòÒâ¡Òâ│ÒâêÒé¿Òâ│Òâë', zh: 'Õëìþ½»' },
    items: { id: ['React', 'JavaScript', 'TypeScript', 'Tailwind CSS', 'HTML & CSS'], en: ['React', 'JavaScript', 'TypeScript', 'Tailwind CSS', 'HTML & CSS'], ja: ['React', 'JavaScript', 'TypeScript', 'Tailwind CSS', 'HTML & CSS'], zh: ['React', 'JavaScript', 'TypeScript', 'Tailwind CSS', 'HTML & CSS'] },
  },
  {
    title: { id: 'Tooling', en: 'Tooling', ja: 'ÚûïþÖ║ÒâäÒâ╝Òâ½', zh: 'ÕÀÑÕàÀ' },
    items: { id: ['Vite', 'Git', 'Figma', 'npm'], en: ['Vite', 'Git', 'Figma', 'npm'], ja: ['Vite', 'Git', 'Figma', 'npm'], zh: ['Vite', 'Git', 'Figma', 'npm'] },
  },
  {
    title: { id: 'Lainnya', en: 'Other', ja: 'ÒüØÒü«õ╗û', zh: 'ÕàÂõ╗û' },
    items: {
      id: ['Responsive Design', 'UI/UX Dasar', 'REST API'],
      en: ['Responsive Design', 'Basic UI/UX', 'REST API'],
      ja: ['Òâ¼Òé╣ÒâØÒâ│ÒéÀÒâûÒâçÒéÂÒéñÒâ│', 'UI/UXÕƒ║þñÄ', 'REST API'],
      zh: ['ÕôìÕ║öÕ╝ÅÞ«¥Þ«í', 'UI/UX Õƒ║þíÇ', 'REST API'],
    },
  },
]

// Data proyek ÔÇö tambahkan atau hapus objek sesuai kebutuhan ------
export const projects = [
  {
    id: 'projek-camera',
    title: { id: 'DriveCam (ProjekCamera)', en: 'DriveCam (ProjekCamera)', ja: 'DriveCam', zh: 'DriveCam', jv: 'DriveCam (ProjekCamera)' },
    description: {
      id: 'Aplikasi kamera web dengan filter, GPS EXIF, photo booth, dan opsi simpan ke Google Drive.',
      en: 'A web camera app with filters, GPS EXIF, photo booth mode, and Google Drive saving.',
      ja: 'Web?????????????GPS EXIF????????Google Drive??????',
      zh: '????????????GPS EXIF???????????? Google Drive?',
      jv: 'Aplikasi kamera web kanthi filter, GPS EXIF, photo booth, lan pilihan simpen menyang Google Drive.',
    },
    image: `${import.meta.env.BASE_URL}images/project-1.svg`,
    technologies: ['JavaScript', 'Web API', 'Google Drive'],
    demo: 'https://github.com/fuadarben9-source/ProjekCamera',
    source: 'https://github.com/fuadarben9-source/ProjekCamera',
  },
  {
    id: 'remotefuad',
    title: { id: 'RemoteFuad', en: 'RemoteFuad', ja: 'RemoteFuad', zh: 'RemoteFuad', jv: 'RemoteFuad' },
    description: {
      id: 'Aplikasi web berbasis JavaScript untuk kebutuhan remote/utility, di-deploy di Vercel.',
      en: 'A JavaScript-based web app for remote/utility needs, deployed on Vercel.',
      ja: '????/??????????JavaScript Web????Vercel???????',
      zh: '????/????? JavaScript Web ?????? Vercel ??',
      jv: 'Aplikasi web basis JavaScript kanggo kabutuhan remote/utility, di-deploy ing Vercel.',
    },
    image: `${import.meta.env.BASE_URL}images/project-2.svg`,
    technologies: ['JavaScript', 'Vercel'],
    demo: 'https://remotefuad.vercel.app',
    source: 'https://github.com/fuadarben9-source/remotefuad',
  },
  {
    id: 'tugas1',
    title: { id: 'Tugas Kuliah 1', en: 'College Assignment 1', ja: '?? 1', zh: '???? 1', jv: 'Tugas Kuliah 1' },
    description: {
      id: 'Project tugas kuliah berbasis web yang dipublikasikan sebagai demo online.',
      en: 'A web-based college assignment project published as an online demo.',
      ja: '??????????????Web?????????',
      zh: '??????????????????',
      jv: 'Proyek tugas kuliah basis web sing dipublikasiake minangka demo online.',
    },
    image: `${import.meta.env.BASE_URL}images/project-3.svg`,
    technologies: ['JavaScript', 'Web'],
    demo: 'https://tugas1-taupe.vercel.app',
    source: 'https://github.com/fuadarben9-source/tugas1',
  },
]

export const content = {
  id: {
    meta: {
      title: 'AFU ÔÇö Portofolio',
      description:
        'Portofolio pribadi AFU, frontend developer. Karya, skill, dan cara menghubungi saya.',
    },
    nav: {
      main: 'Navigasi utama',
      beranda: 'Beranda',
      tentang: 'Tentang',
      proyek: 'Proyek',
      hobby: 'Hobby',
      materi: 'Materi',
      mikrotik: 'Mikrotik',
      bahasa: 'Bahasa',
      jepang: 'Jepang',
      mandarin: 'Mandarin',
      korea: 'Korea',
      lainnya: 'Lain-lain',
      kontak: 'Kontak',
      talk: 'Mari bicara',
      openMenu: 'Buka menu',
      closeMenu: 'Tutup menu',
      clock: 'Waktu saat ini',
      cursor: 'Kursor',
      cursorOn: 'Kursor kustom aktif',
      cursorOff: 'Kursor kustom nonaktif',
    },
    language: {
      label: 'Bahasa',
      open: 'Pilih bahasa',
    },
    hero: {
      greeting: 'Halo, saya',
      role: 'Frontend Developer',
      availability: 'Tersedia untuk proyek baru',
      description:
        'Saya membangun antarmuka web yang bersih, cepat, dan nyaman digunakan. Suka menyederhanakan hal yang kompleks menjadi pengalaman yang sederhana.',
      ctaProjects: 'Lihat Proyek',
      ctaContact: 'Hubungi Saya',
      scroll: 'Scroll',
    },
    about: {
      label: 'Tentang Saya',
      heading: 'Sedikit tentang saya',
      description: 'Perkenalan singkat, keahlian, dan hal yang saya suka kerjakan.',
      location: 'Blitar, Jawa Timur, Indonesia', // Sesuai koordinat peta
      photoAlt: 'Foto profil AFU',
      paragraphs: [
        'Halo! Saya developer sekaligus Network Engineer yang tertarik pada detail kecil: jaringan, tipografi yang enak dibaca, dan interaksi yang terasa alami.',
        'Sehari-hari saya bekerja sebagai karyawan swasta di bagian NOC (Network Operations Center) di sebuah perusahaan, memantau dan menjaga jaringan tetap stabil. Di luar pekerjaan, saya suka mempelajari desain antarmuka dan menulis catatan tentang frontend, terutama soal membuat tampilan yang rapi, nyaman dibaca, dan mudah digunakan.',
        'Saya senang menggabungkan dua dunia ini: ketelitian seorang network engineer dan kepekaan terhadap desain. Kalau tertarik berdiskusi atau berkolaborasi, silakan hubungi saya.',
      ],
    },
    projects: {
      label: 'Proyek',
      heading: 'Beberapa karya yang saya buat',
      description:
        'Contoh proyek placeholder. Ganti judul, gambar, teknologi, dan tautan di src/data/portfolio.js.',
      demo: 'Demo',
      source: 'Kode sumber',
      imageAltPrefix: 'Ilustrasi proyek',
    },
    hobby: {
      label: 'Hobby',
      heading: 'Hal yang saya nikmati',
      description:
        'Aktivitas di luar pekerjaan yang membuat saya tetap penasaran dan terus belajar.',
      galleryLabel: 'Galeri aktivitas',
      galleryHint: 'Foto berganti otomatis',
      photoAlt: 'Foto aktivitas',
      photoTitle: 'Momen hiking',
      photoMeta: 'Dokumentasi perjalanan dan pendakian.',
      photoOpen: 'Lihat foto',
      scrollHint: 'Geser untuk melihat semua foto.',
      filterLabel: 'Filter media',
      filterAll: 'Semua',
      filterPhoto: 'Foto',
      prevPhoto: 'Foto sebelumnya',
      nextPhoto: 'Foto berikutnya',
      pauseSlideshow: 'Jeda slideshow',
      playSlideshow: 'Lanjutkan slideshow',
      highlightsLabel: 'Sorotan Instagram',
      highlightsHint: 'Cerita perjalanan dan keseharian saya.',
      highlightsOpen: 'Buka sorotan di Instagram',
      highlightsAll: 'Lihat semua di Instagram',
      tiktokLabel: 'TikTok',
      tiktokHint: 'Video perjalanan dan momen di balik pendakian.',
      tiktokOpen: 'Tonton video di TikTok',
      tiktokAll: 'Buka TikTok',
      tiktokViews: 'tayangan',
      socialLabel: 'Instagram & TikTok',
      socialHint: 'Sorotan dan video perjalanan.',
      socialOpen: 'Buka di media sosial',
    },
    materi: {
      label: 'Materi',
      heading: 'Catatan & materi belajar',
      description:
        'Kumpulan catatan yang saya susun sambil belajar. Pilih kategori di bawah atau lewat menu Materi.',
      soon: 'Segera',
      groups: [
        {
          key: 'mikrotik',
          title: 'Mikrotik',
          description: 'Dasar RouterOS sampai konfigurasi jaringan sehari-hari.',
          items: [
            {
              title: 'Materi MTCNA Lengkap',
              description:
                'Panduan lengkap MTCNA: dasar jaringan, RouterOS, DHCP, routing, wireless, firewall, QoS, tunnel, dan latihan soal.',
              url: `${import.meta.env.BASE_URL}images/materi-mtcna.html`,
              newTab: true,
            },
            {
              title: 'Dasar RouterOS',
              description: 'Mengenal WinBox, IP address, DHCP, dan routing dasar.',
            },
            {
              title: 'VLAN & Bridge',
              description:
                'Memisahkan jaringan dengan VLAN dan menghubungkannya lewat bridge.',
            },
            {
              title: 'Firewall & NAT',
              description: 'Mengatur filter, NAT, dan keamanan dasar pada RouterOS.',
            },
          ],
        },
        {
          key: 'bahasa',
          title: 'Bahasa',
          description:
            'Catatan belajar bahasa asing, dari dasar sampai percakapan.',
          items: [
            {
              title: 'Jepang',
              description:
                'Hiragana, katakana, kosakata, dan tata bahasa dasar.',
              url: '#/bahasa/jepang',
            },
            {
              title: 'Mandarin',
              description:
                'Pinyin, empat nada, dan hanzi yang sering dipakai.',
              url: '#/bahasa/mandarin',
            },
            {
              title: 'Korea',
              description:
                'Hangul, batchim, dan frasa untuk percakapan sehari-hari.',
              url: '#/bahasa/korea',
            },
          ],
        },
        {
          key: 'lainnya',
          title: 'Lain-lain',
          description: 'Catatan kerja, sumber belajar, dan topik bebas.',
          items: [
            {
              title: 'Tips Karier NOC',
              description:
                'Pengalaman dan pelajaran selama bekerja di Network Operations Center.',
            },
            {
              title: 'Sumber Belajar',
              description:
                'Daftar situs, video, dan buku untuk belajar jaringan dan frontend.',
            },
            {
              title: 'Catatan Desain UI',
              description:
                'Prinsip layout, warna, dan tipografi yang saya pakai di proyek pribadi.',
            },
          ],
        },
      ],
    },
    materiPage: {
      breadcrumb: 'Materi / Bahasa',
      back: 'Kembali ke Materi',
      topicsTitle: 'Yang dipelajari',
      phrasesTitle: 'Frasa dasar',
      phraseLabel: 'Frasa',
      readingLabel: 'Cara baca',
      meaningLabel: 'Arti',
      tipsTitle: 'Tips belajar',
      tips: [
        'Latihan sedikit tapi rutin setiap hari lebih efektif daripada belajar lama sekali seminggu.',
        'Baca contoh kalimat dengan suara keras agar pelafalan dan pola kalimat lebih cepat melekat.',
        'Ulangi materi lama secara berkala, misalnya dengan kartu kosakata atau catatan singkat.',
      ],
      resourcesTitle: 'Sumber belajar',
      otherLanguages: 'Materi bahasa lainnya',
      materialLabel: 'Materi lengkap',
      materialTitle: 'Belajar lebih dalam',
      materialIntro:
        'Kosakata, tata bahasa, percakapan, dan bacaan yang dirangkum dari catatan belajar saya di repositori sumber.',
      sourceLabel: 'Lihat sumber data',
      tabs: {
        vocab: 'Kosakata',
        grammar: 'Tata bahasa',
        conversation: 'Percakapan',
        reading: 'Bacaan',
      },
      vocabTitle: 'Kosakata',
      vocabDescription:
        'Pilih kategori atau cari kata tertentu. Setiap kartu memuat tulisan asli, cara baca, dan artinya.',
      searchPlaceholder: 'Cari kata, cara baca, atau arti...',
      allCategories: 'Semua',
      searchResults: 'Hasil pencarian',
      listen: 'Dengarkan',
      speechHint: 'Klik kartu atau ikon speaker untuk mendengar pelafalan.',
      wordUnit: 'kata',
      showMore: 'Tampilkan lebih banyak',
      noResults: 'Tidak ada kosakata yang cocok.',
      sourceNote:
        'Arti kosakata ditulis dalam bahasa Indonesia mengikuti sumber materi. Data diambil dari repositori Fuadarben.',
      grammarTitle: 'Tata bahasa',
      grammarDescription:
        'Partikel, kata bantu bilangan, pola kalimat, dan idiom yang dipakai dalam percakapan sehari-hari.',
      particlesTitle: 'Partikel',
      measureTitle: 'Kata bantu bilangan',
      patternsTitle: 'Pola kalimat',
      idiomsTitle: 'Idiom & ungkapan',
      levelBasic: 'Dasar',
      levelAdvanced: 'Lanjutan',
      dialogsTitle: 'Dialog contoh',
      dialogsDescription:
        'Percakapan singkat untuk latihan membaca, mendengar, dan menirukan intonasi.',
      situationalTitle: 'Frasa situasional',
      situationalDescription:
        'Ungkapan praktis yang sering dipakai di bandara, hotel, restoran, toko, dan situasi darurat.',
      readingsTitle: 'Bacaan',
      readingsDescription:
        'Teks pendek bertingkat untuk melatih pemahaman sambil menambah kosakata baru.',
      loading: 'Memuat materi...',
      loadError: 'Materi gagal dimuat. Coba muat ulang halaman.',
      notFound: 'Halaman materi tidak ditemukan.',
    },
    contact: {
      label: 'Kontak',
      heading: 'Mari kita bicara',
      description:
        'Punya pertanyaan atau ide proyek? Kirim pesan atau hubungi saya lewat tautan di bawah.',
      emailLabel: 'Email',
      linkedinLabel: 'LinkedIn',
      githubLabel: 'GitHub',
      tiktokLabel: 'TikTok',
      linkedinValue: 'Fuadarben',
      githubValue: 'Fuadarben',
      tiktokValue: '@fuad6175',
      mapLabel: 'Lokasi',
      mapOpen: 'Buka di Google Maps',
      note: 'Biasanya saya membalas dalam 1ÔÇô2 hari kerja. Jangan ragu untuk menyapa.',
      form: {
        name: 'Nama',
        namePlaceholder: 'Nama Anda',
        email: 'Email',
        emailPlaceholder: 'nama@email.com',
        message: 'Pesan',
        messagePlaceholder: 'Ceritakan sedikit tentang proyek atau pertanyaan Anda...',
        submit: 'Kirim Pesan',
        sending: 'Mengirim...',
        deliveryNote: 'Pesan akan dikirim langsung ke email saya.',
        success: 'Terima kasih! Pesan Anda sudah terkirim.',
        error: 'Maaf, pesan gagal dikirim. Silakan coba lagi atau email saya langsung.',
      },
    },
  },

  jv: {
    meta: {
      title: 'AFU ÔÇö Portofolio',
      description:
        'Portofolio pribadi AFU, frontend developer. Karya, skill, lan cara ngubungi aku.',
      ogLocale: 'jv_ID',
    },
    nav: {
      main: 'Navigasi utama',
      beranda: 'Ngarep',
      tentang: 'Babagan',
      proyek: 'Proyek',
      hobby: 'Hobi',
      materi: 'Materi',
      mikrotik: 'Mikrotik',
      bahasa: 'Basa',
      jepang: 'Jepang',
      mandarin: 'Mandarin',
      korea: 'Korea',
      lainnya: 'Liyane',
      kontak: 'Kontak',
      talk: 'Ayo ngobrol',
      openMenu: 'Bukak menu',
      closeMenu: 'Tutup menu',
      clock: 'Wektu saiki',
      cursor: 'Kursor',
      cursorOn: 'Kursor kustom aktif',
      cursorOff: 'Kursor kustom mati',
    },
    language: {
      label: 'Basa',
      open: 'Pilih basa',
    },
    hero: {
      greeting: 'Halo, aku',
      role: 'Frontend Developer',
      availability: 'Sedia kanggo proyek anyar',
      description:
        'Aku nggawe antarmuka web sing resik, cepet, lan kepenak digunakake. Seneng nyederhanakake bab sing rumit dadi pengalaman sing prasaja.',
      ctaProjects: 'Deleng Proyek',
      ctaContact: 'Hubungi Aku',
      scroll: 'Gulung',
    },
    about: {
      label: 'Babagan Aku',
      heading: 'Sithik babagan aku',
      description: 'Perkenalan singkat, keahlian, lan bab sing aku seneng garap.',
      location: 'Blitar, Jawa Timur, Indonesia',
      photoAlt: 'Foto profil AFU',
      paragraphs: [
        'Halo! Aku developer sekaligus Network Engineer sing seneng marang detail cilik: jaringan, tipografi sing kepenak diwaca, lan interaksi sing krasa alami.',
        'Saben dina aku kerja minangka karyawan swasta ing bagean NOC (Network Operations Center) ing sawijining perusahaan, ngawasi lan njaga jaringan tetep stabil. Ing njaba pegawean, aku seneng sinau desain antarmuka lan nulis cathetan babagan frontend, utamane bab nggawe tampilan sing rapi, kepenak diwaca, lan gampang digunakake.',
        'Aku seneng nggabungake rong donya iki: ketelitian sawijining network engineer lan kepekaan marang desain. Yen kasengsem ngrembug utawa kolaborasi, monggo hubungi aku.',
      ],
    },
    projects: {
      label: 'Proyek',
      heading: 'Sawetara karya sing aku gawe',
      description:
        'Conto proyek placeholder. Ganti judul, gambar, teknologi, lan tautan ing src/data/portfolio.js.',
      demo: 'Demo',
      source: 'Kode sumber',
      imageAltPrefix: 'Ilustrasi proyek',
    },
    hobby: {
      label: 'Hobi',
      heading: 'Bab sing aku seneng',
      description:
        'Aktivitas ing njaba pegawean sing nggawe aku tetep penasaran lan terus sinau.',
      galleryLabel: 'Galeri aktivitas',
      galleryHint: 'Foto ganti otomatis',
      photoAlt: 'Foto aktivitas',
      photoTitle: 'Momen hiking',
      photoMeta: 'Dokumentasi perjalanan lan pendakian.',
      photoOpen: 'Deleng foto',
      scrollHint: 'Geser kanggo ndeleng kabeh foto.',
      filterLabel: 'Filter media',
      filterAll: 'Kabeh',
      filterPhoto: 'Foto',
      prevPhoto: 'Foto sadurunge',
      nextPhoto: 'Foto sabanjure',
      pauseSlideshow: 'Jeda slideshow',
      playSlideshow: 'Lanjutake slideshow',
      highlightsLabel: 'Sorotan Instagram',
      highlightsHint: 'Crita perjalanan lan keseharianku.',
      highlightsOpen: 'Bukak sorotan ing Instagram',
      highlightsAll: 'Deleng kabeh ing Instagram',
      tiktokLabel: 'TikTok',
      tiktokHint: 'Video perjalanan lan momen ing mburi pendakian.',
      tiktokOpen: 'Nonton video ing TikTok',
      tiktokAll: 'Bukak TikTok',
      tiktokViews: 'tayangan',
      socialLabel: 'Instagram & TikTok',
      socialHint: 'Sorotan lan video perjalanan.',
      socialOpen: 'Bukak ing media sosial',
    },
    materi: {
      label: 'Materi',
      heading: 'Cathetan & materi sinau',
      description:
        'Kumpulan cathetan sing aku susun nalika sinau. Pilih kategori ing ngisor utawa liwat menu Materi.',
      soon: 'Enggal',
      groups: [
        {
          key: 'mikrotik',
          title: 'Mikrotik',
          description: 'Dasar RouterOS nganti konfigurasi jaringan saben dina.',
          items: [
            {
              title: 'Materi MTCNA Lengkap',
              description:
                'Panduan lengkap MTCNA: dasar jaringan, RouterOS, DHCP, routing, wireless, firewall, QoS, tunnel, lan latihan soal.',
              url: `${import.meta.env.BASE_URL}images/materi-mtcna.html`,
              newTab: true,
            },
            {
              title: 'Dasar RouterOS',
              description: 'Ngenal WinBox, IP address, DHCP, lan routing dasar.',
            },
            {
              title: 'VLAN & Bridge',
              description:
                'Misahake jaringan nganggo VLAN lan nyambungake liwat bridge.',
            },
            {
              title: 'Firewall & NAT',
              description: 'Ngatur filter, NAT, lan keamanan dasar ing RouterOS.',
            },
          ],
        },
        {
          key: 'bahasa',
          title: 'Basa',
          description:
            'Cathetan sinau basa manca, saka dasar nganti percakapan.',
          items: [
            {
              title: 'Jepang',
              description:
                'Hiragana, katakana, kosakata, lan tata basa dasar.',
              url: '#/bahasa/jepang',
            },
            {
              title: 'Mandarin',
              description:
                'Pinyin, papat nada, lan hanzi sing kerep digunakake.',
              url: '#/bahasa/mandarin',
            },
            {
              title: 'Korea',
              description:
                'Hangul, batchim, lan frasa kanggo percakapan saben dina.',
              url: '#/bahasa/korea',
            },
          ],
        },
        {
          key: 'lainnya',
          title: 'Liyane',
          description: 'Cathetan kerja, sumber sinau, lan topik bebas.',
          items: [
            {
              title: 'Tips Karier NOC',
              description:
                'Pengalaman lan piwulang nalika kerja ing Network Operations Center.',
            },
            {
              title: 'Sumber Sinau',
              description:
                'Daftar situs, video, lan buku kanggo sinau jaringan lan frontend.',
            },
            {
              title: 'Cathetan Desain UI',
              description:
                'Prinsip layout, warna, lan tipografi sing aku gunakake ing proyek pribadi.',
            },
          ],
        },
      ],
    },
    materiPage: {
      breadcrumb: 'Materi / Basa',
      back: 'Bali menyang Materi',
      topicsTitle: 'Sing disinaoni',
      phrasesTitle: 'Frasa dhasar',
      phraseLabel: 'Frasa',
      readingLabel: 'Cara maca',
      meaningLabel: 'Arti',
      tipsTitle: 'Tips sinau',
      tips: [
        'Latihan sithik nanging rutin saben dina luwih efektif tinimbang sinau suwe sepisan seminggu.',
        'Waca conto ukara kanthi swara banter supaya pelafalan lan pola ukara luwih cepet nempel.',
        'Baleni materi lawas kanthi berkala, contone nganggo kartu kosakata utawa cathetan cekak.',
      ],
      resourcesTitle: 'Sumber sinau',
      otherLanguages: 'Materi basa liyane',
      materialLabel: 'Materi lengkap',
      materialTitle: 'Sinau luwih jero',
      materialIntro:
        'Kosakata, tata basa, percakapan, lan wacan sing dirangkum saka cathetan sinauku ing repositori sumber.',
      sourceLabel: 'Deleng sumber data',
      tabs: {
        vocab: 'Kosakata',
        grammar: 'Tata basa',
        conversation: 'Percakapan',
        reading: 'Wacan',
      },
      vocabTitle: 'Kosakata',
      vocabDescription:
        'Pilih kategori utawa golek tembung tartamtu. Saben kartu ngemot tulisan asli, cara maca, lan artine.',
      searchPlaceholder: 'Golek tembung, cara maca, utawa arti...',
      allCategories: 'Kabeh',
      searchResults: 'Asil panggolekan',
      listen: 'Rungokake',
      speechHint: 'Klik kartu utawa ikon speaker kanggo ngrungokake pelafalan.',
      wordUnit: 'tembung',
      showMore: 'Tampilake luwih akeh',
      noResults: 'Ora ana kosakata sing cocog.',
      sourceNote:
        'Arti kosakata ditulis ing basa Indonesia miturut sumber materi. Data dijupuk saka repositori Fuadarben.',
      grammarTitle: 'Tata basa',
      grammarDescription:
        'Partikel, kata bantu bilangan, pola ukara, lan idiom sing digunakake ing percakapan saben dina.',
      particlesTitle: 'Partikel',
      measureTitle: 'Kata bantu bilangan',
      patternsTitle: 'Pola ukara',
      idiomsTitle: 'Idiom & ungkapan',
      levelBasic: 'Dasar',
      levelAdvanced: 'Lanjutan',
      dialogsTitle: 'Dialog conto',
      dialogsDescription:
        'Percakapan cekak kanggo latihan maca, ngrungokake, lan niru intonasi.',
      situationalTitle: 'Frasa situasional',
      situationalDescription:
        'Ungkapan praktis sing kerep digunakake ing bandara, hotel, restoran, toko, lan kahanan darurat.',
      readingsTitle: 'Wacan',
      readingsDescription:
        'Teks cekak bertingkat kanggo nglatih pemahaman karo nambah kosakata anyar.',
      loading: 'Ngamot materi...',
      loadError: 'Materi gagal dimuat. Coba muat ulang halaman.',
      notFound: 'Halaman materi ora ditemokake.',
    },
    contact: {
      label: 'Kontak',
      heading: 'Ayo ngobrol',
      description:
        'Duwe pitakonan utawa ide proyek? Kirim pesen utawa hubungi aku liwat tautan ing ngisor.',
      emailLabel: 'Email',
      linkedinLabel: 'LinkedIn',
      githubLabel: 'GitHub',
      tiktokLabel: 'TikTok',
      linkedinValue: 'Fuadarben',
      githubValue: 'Fuadarben',
      tiktokValue: '@fuad6175',
      mapLabel: 'Lokasi',
      mapOpen: 'Bukak ing Google Maps',
      note: 'Biasane aku mangsuli ing 1ÔÇô2 dina kerja. Aja ragu kanggo nyapa.',
      form: {
        name: 'Jeneng',
        namePlaceholder: 'Jeneng sampeyan',
        email: 'Email',
        emailPlaceholder: 'jeneng@email.com',
        message: 'Pesen',
        messagePlaceholder: 'Critakna sithik babagan proyek utawa pitakonan sampeyan...',
        submit: 'Kirim Pesen',
        sending: 'Ngirim...',
        deliveryNote: 'Pesen bakal langsung dikirim menyang emailku.',
        success: 'Matur nuwun! Pesen sampeyan wis dikirim.',
        error: 'Nyuwun sewu, pesen gagal dikirim. Coba maneh utawa email aku langsung.',
      },
    },
    footer: {
      madeWith: 'Digawe nganggo React & Tailwind CSS.',
      backToTop: 'Bali menyang ndhuwur',
      visits: 'kunjungan',
      location: 'Saka {place}',
    },
  },

  en: {
    meta: {
      title: 'AFU ÔÇö Portfolio',
      description:
        'Personal portfolio of AFU, a frontend developer. Work, skills, and ways to get in touch.',
    },
    nav: {
      main: 'Main navigation',
      beranda: 'Home',
      tentang: 'About',
      proyek: 'Projects',
      hobby: 'Hobbies',
      materi: 'Materials',
      mikrotik: 'MikroTik',
      bahasa: 'Language',
      jepang: 'Japanese',
      mandarin: 'Mandarin',
      korea: 'Korean',
      lainnya: 'Others',
      kontak: 'Contact',
      talk: "Let's talk",
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      clock: 'Current time',
      cursor: 'Cursor',
      cursorOn: 'Custom cursor on',
      cursorOff: 'Custom cursor off',
    },
    language: {
      label: 'Language',
      open: 'Choose language',
    },
    hero: {
      greeting: "Hi, I'm",
      role: 'Frontend Developer',
      availability: 'Available for new projects',
      description:
        'I build clean, fast, and enjoyable web interfaces. I like turning complex ideas into simple experiences.',
      ctaProjects: 'View Projects',
      ctaContact: 'Get in Touch',
      scroll: 'Scroll',
    },
    about: {
      label: 'About',
      heading: 'A little about me',
      description: 'A short introduction, my skills, and what I like to work on.',
      location: 'Blitar, East Java, Indonesia',
      photoAlt: 'Photo of AFU',
      paragraphs: [
        "Hi! I'm a developer and Network Engineer who cares about the little details: networks, typography that reads well, and interactions that feel natural.",
        'Day to day I work as a private-sector employee in the NOC (Network Operations Center) of a company, monitoring and keeping the network stable. Outside of work, I enjoy studying interface design and writing notes about frontend development, especially about making interfaces clean, comfortable to read, and easy to use.',
        "I enjoy combining these two worlds: the precision of a network engineer and a sensitivity to design. If you'd like to discuss or collaborate, feel free to get in touch.",
      ],
    },
    projects: {
      label: 'Projects',
      heading: 'A few things I have built',
      description:
        'These are placeholder projects. Replace the titles, images, technologies, and links in src/data/portfolio.js.',
      demo: 'Live demo',
      source: 'Source code',
      imageAltPrefix: 'Illustration of project',
    },
    hobby: {
      label: 'Hobbies',
      heading: 'Things I enjoy',
      description:
        'Activities outside work that keep me curious and always learning.',
      galleryLabel: 'Activity gallery',
      galleryHint: 'Photos advance automatically',
      photoAlt: 'Activity photo',
      photoTitle: 'Hiking moment',
      photoMeta: 'Trip and hiking documentation.',
      photoOpen: 'View photo',
      scrollHint: 'Swipe to see all photos.',
      filterLabel: 'Filter media',
      filterAll: 'All',
      filterPhoto: 'Photos',
      prevPhoto: 'Previous photo',
      nextPhoto: 'Next photo',
      pauseSlideshow: 'Pause slideshow',
      playSlideshow: 'Resume slideshow',
      highlightsLabel: 'Instagram highlights',
      highlightsHint: 'Travel stories and everyday moments.',
      highlightsOpen: 'Open highlight on Instagram',
      highlightsAll: 'View all on Instagram',
      tiktokLabel: 'TikTok',
      tiktokHint: 'Travel videos and moments from the trail.',
      tiktokOpen: 'Watch video on TikTok',
      tiktokAll: 'Open TikTok',
      tiktokViews: 'views',
      socialLabel: 'Instagram & TikTok',
      socialHint: 'Highlights and travel videos.',
      socialOpen: 'Open on social media',
    },
    materi: {
      label: 'Materials',
      heading: 'Notes & learning materials',
      description:
        'A collection of notes I put together while learning. Pick a category below or from the Materials menu.',
      soon: 'Soon',
      groups: [
        {
          key: 'mikrotik',
          title: 'MikroTik',
          description: 'From RouterOS basics to everyday network configuration.',
          items: [
            {
              title: 'Complete MTCNA Guide',
              description:
                'A complete MTCNA guide: networking basics, RouterOS, DHCP, routing, wireless, firewall, QoS, tunnels, and practice questions.',
              url: `${import.meta.env.BASE_URL}images/materi-mtcna.html`,
              newTab: true,
            },
            {
              title: 'RouterOS Basics',
              description:
                'Getting to know WinBox, IP addressing, DHCP, and basic routing.',
            },
            {
              title: 'VLAN & Bridge',
              description:
                'Separating networks with VLANs and connecting them through a bridge.',
            },
            {
              title: 'Firewall & NAT',
              description:
                'Setting up filters, NAT, and basic security on RouterOS.',
            },
          ],
        },
        {
          key: 'bahasa',
          title: 'Language',
          description:
            'Notes for learning foreign languages, from the basics to conversation.',
          items: [
            {
              title: 'Japanese',
              description:
                'Hiragana, katakana, vocabulary, and basic grammar.',
              url: '#/bahasa/jepang',
            },
            {
              title: 'Mandarin',
              description:
                'Pinyin, the four tones, and commonly used hanzi.',
              url: '#/bahasa/mandarin',
            },
            {
              title: 'Korean',
              description:
                'Hangul, batchim, and everyday conversation phrases.',
              url: '#/bahasa/korea',
            },
          ],
        },
        {
          key: 'lainnya',
          title: 'Others',
          description: 'Work notes, learning resources, and free topics.',
          items: [
            {
              title: 'NOC Career Tips',
              description:
                'Experience and lessons from working in a Network Operations Center.',
            },
            {
              title: 'Learning Resources',
              description:
                'Websites, videos, and books for learning networking and frontend.',
            },
            {
              title: 'UI Design Notes',
              description:
                'Layout, color, and typography principles I use in personal projects.',
            },
          ],
        },
      ],
    },
    materiPage: {
      breadcrumb: 'Materials / Language',
      back: 'Back to Materials',
      topicsTitle: "What you'll learn",
      phrasesTitle: 'Basic phrases',
      phraseLabel: 'Phrase',
      readingLabel: 'Reading',
      meaningLabel: 'Meaning',
      tipsTitle: 'Study tips',
      tips: [
        'A short practice session every day beats one long session each week.',
        'Read example sentences out loud so pronunciation and sentence patterns stick faster.',
        'Review older material regularly, for example with flashcards or short notes.',
      ],
      resourcesTitle: 'Learning resources',
      otherLanguages: 'Other language materials',
      materialLabel: 'Full material',
      materialTitle: 'Go deeper',
      materialIntro:
        'Vocabulary, grammar, conversations, and readings gathered from my study notes in the source repository.',
      sourceLabel: 'View data source',
      tabs: {
        vocab: 'Vocabulary',
        grammar: 'Grammar',
        conversation: 'Conversation',
        reading: 'Reading',
      },
      vocabTitle: 'Vocabulary',
      vocabDescription:
        'Pick a category or search for a word. Each card shows the original script, reading, and meaning.',
      searchPlaceholder: 'Search a word, reading, or meaning...',
      allCategories: 'All',
      searchResults: 'Search results',
      listen: 'Listen',
      speechHint: 'Click a card or the speaker icon to hear the pronunciation.',
      wordUnit: 'words',
      showMore: 'Show more',
      noResults: 'No matching vocabulary.',
      sourceNote:
        'Vocabulary meanings are in Indonesian, following the source material. Data comes from the Fuadarben repository.',
      grammarTitle: 'Grammar',
      grammarDescription:
        'Particles, measure words, sentence patterns, and idioms used in everyday conversation.',
      particlesTitle: 'Particles',
      measureTitle: 'Measure words',
      patternsTitle: 'Sentence patterns',
      idiomsTitle: 'Idioms & expressions',
      levelBasic: 'Basic',
      levelAdvanced: 'Advanced',
      dialogsTitle: 'Sample dialogues',
      dialogsDescription:
        'Short conversations for reading practice, listening, and shadowing intonation.',
      situationalTitle: 'Situational phrases',
      situationalDescription:
        'Practical expressions for airports, hotels, restaurants, shops, and emergencies.',
      readingsTitle: 'Readings',
      readingsDescription:
        'Short graded texts to practise comprehension while picking up new vocabulary.',
      loading: 'Loading material...',
      loadError: 'Could not load the material. Try reloading the page.',
      notFound: 'Material page not found.',
    },
    contact: {
      label: 'Contact',
      heading: "Let's talk",
      description:
        'Have a question or a project idea? Send me a message or reach out through the links below.',
      emailLabel: 'Email',
      linkedinLabel: 'LinkedIn',
      githubLabel: 'GitHub',
      tiktokLabel: 'TikTok',
      linkedinValue: 'Fuadarben',
      githubValue: 'Fuadarben',
      tiktokValue: '@fuad6175',
      mapLabel: 'Location',
      mapOpen: 'Open in Google Maps',
      note: 'I usually reply within 1ÔÇô2 business days. Feel free to say hello.',
      form: {
        name: 'Name',
        namePlaceholder: 'Your name',
        email: 'Email',
        emailPlaceholder: 'name@email.com',
        message: 'Message',
        messagePlaceholder: 'Tell me a bit about your project or question...',
        submit: 'Send Message',
        sending: 'Sending...',
        deliveryNote: 'Your message will be sent directly to my email.',
        success: 'Thanks! Your message has been sent.',
        error: 'Sorry, your message could not be sent. Please try again or email me directly.',
      },
    },
    footer: {
      madeWith: 'Built with React & Tailwind CSS.',
      backToTop: 'Back to top',
      visits: 'visits',
      location: 'From {place}',
    },
  },

  ja: {
    meta: {
      title: 'AFU ÔÇö ÒâØÒâ╝ÒâêÒâòÒé®Òâ¬Òé¬',
      description:
        'ÒâòÒâ¡Òâ│ÒâêÒé¿Òâ│ÒâëÚûïþÖ║ÞÇàÒÇüAFUÒü«ÒâØÒâ╝ÒâêÒâòÒé®Òâ¬Òé¬ÒÇéõ¢£ÕôüÒÇüÒé╣Òé¡Òâ½ÒÇüÒüèÕòÅÒüäÕÉêÒéÅÒüøµû╣µ│òÒÇé',
    },
    nav: {
      main: 'ÒâíÒéñÒâ│ÒâèÒâôÒé▓Òâ╝ÒéÀÒâºÒâ│',
      beranda: 'ÒâøÒâ╝Òâá',
      tentang: 'Þç¬ÕÀ▒þ┤╣õ╗ï',
      proyek: 'ÒâùÒâ¡Òé©ÒéºÒé»Òâê',
      hobby: 'ÞÂúÕæ│',
      materi: 'µòÖµØÉ',
      mikrotik: 'MikroTik',
      bahasa: 'Þ¿ÇÞ¬×',
      jepang: 'µùÑµ£¼Þ¬×',
      mandarin: 'õ©¡Õø¢Þ¬×',
      korea: 'ÚƒôÕø¢Þ¬×',
      lainnya: 'ÒüØÒü«õ╗û',
      kontak: 'ÒüèÕòÅÒüäÕÉêÒéÅÒüø',
      talk: 'ÒüèÞ®▒ÒüùÒüùÒü¥ÒüùÒéçÒüå',
      openMenu: 'ÒâíÒâïÒâÑÒâ╝ÒéÆÚûïÒüÅ',
      closeMenu: 'ÒâíÒâïÒâÑÒâ╝ÒéÆÚûëÒüÿÒéï',
      clock: 'þÅ¥Õ£¿µÖéÕê╗',
      cursor: 'カーソル',
      cursorOn: 'カスタムカーソル ON',
      cursorOff: 'カスタムカーソル OFF',
    },
    language: {
      label: 'Þ¿ÇÞ¬×',
      open: 'Þ¿ÇÞ¬×ÒéÆÚü©µè×',
    },
    hero: {
      greeting: 'ÒüôÒéôÒü½ÒüíÒü»ÒÇü',
      role: 'ÒâòÒâ¡Òâ│ÒâêÒé¿Òâ│ÒâëÒé¿Òâ│Òé©ÒâïÒéó',
      availability: 'µû░ÒüùÒüäÒâùÒâ¡Òé©ÒéºÒé»ÒâêÒéÆÕÅùõ╗ÿõ©¡',
      description:
        'þºüÒü»Òé»Òâ¬Òâ╝Òâ│ÒüºÚ½ÿÚÇƒÒÇüõ¢┐ÒüäÒéäÒüÖÒüäWebÒéñÒâ│Òé┐Òâ╝ÒâòÒéºÒâ╝Òé╣ÒéÆÕêÂõ¢£ÒüùÒüªÒüäÒü¥ÒüÖÒÇéÞñçÚøæÒü¬ÒééÒü«ÒéÆÒéÀÒâ│ÒâùÒâ½Òü¬õ¢ôÚ¿ôÒü½ÕñëÒüêÒéïÒüôÒü¿ÒüîÕÑ¢ÒüìÒüºÒüÖÒÇé',
      ctaProjects: 'ÒâùÒâ¡Òé©ÒéºÒé»ÒâêÒéÆÞªïÒéï',
      ctaContact: 'ÒüèÕòÅÒüäÕÉêÒéÅÒüø',
      scroll: 'Òé╣Òé»Òâ¡Òâ╝Òâ½',
    },
    about: {
      label: 'Þç¬ÕÀ▒þ┤╣õ╗ï',
      heading: 'þºüÒü½ÒüñÒüäÒüª',
      description: 'þ░íÕìÿÒü¬Þç¬ÕÀ▒þ┤╣õ╗ïÒÇüÒé╣Òé¡Òâ½ÒÇüÒüØÒüùÒüªÕ¥ùµäÅÒü¬ÒüôÒü¿ÒüºÒüÖÒÇé',
      location: 'ÒéñÒâ│ÒâëÒâìÒéÀÒéóÒâ╗µØ▒Òé©ÒâúÒâ»ÕÀ×ÒâûÒâ¬Òé┐Òâ╝Òâ½',
      photoAlt: 'AFUÒü«ÒâùÒâ¡ÒâòÒéúÒâ╝Òâ½ÕåÖþ£ƒ',
      paragraphs: [
        'ÒüôÒéôÒü½ÒüíÒü»ÒÇéþºüÒü»ÚûïþÖ║ÞÇàÒüºÒüéÒéèÒÇüÒâìÒââÒâêÒâ»Òâ╝Òé»Òé¿Òâ│Òé©ÒâïÒéóÒüºÒééÒüéÒéèÒü¥ÒüÖÒÇéÒâìÒââÒâêÒâ»Òâ╝Òé»ÒÇüÞ¬¡Òü┐ÒéäÒüÖÒüäÒé┐ÒéñÒâØÒé░Òâ®ÒâòÒéúÒÇüÞç¬þäÂÒü¬µôìõ¢£µäƒÒü¿ÒüäÒüúÒüƒþ┤░Úâ¿Òü½ÒüôÒüáÒéÅÒüúÒüªÒüäÒü¥ÒüÖÒÇé',
        'µÖ«µ«ÁÒü»õ╝üµÑ¡Òü«NOC´╝êÒâìÒââÒâêÒâ»Òâ╝Òé»Òé¬ÒâÜÒâ¼Òâ╝ÒéÀÒâºÒâ│Òé╗Òâ│Òé┐Òâ╝´╝ëÒüºþñ¥ÕôíÒü¿ÒüùÒüªÕâìÒüìÒÇüÒâìÒââÒâêÒâ»Òâ╝Òé»ÒéÆþøúÞªûÒüùÒüªÕ«ëÕ«Üþ¿╝ÕâìÒéÆµö»ÒüêÒüªÒüäÒü¥ÒüÖÒÇéõ╗òõ║ïõ╗ÑÕñûÒüºÒü»UIÒâçÒéÂÒéñÒâ│ÒéÆÕ¡ªÒü│ÒÇüÒâòÒâ¡Òâ│ÒâêÒé¿Òâ│ÒâëÒÇüþë╣Òü½ÞªïÒéäÒüÖÒüÅÞ¬¡Òü┐ÒéäÒüÖÒüÅõ¢┐ÒüäÒéäÒüÖÒüäþö╗ÚØóÒüÑÒüÅÒéèÒü½ÒüñÒüäÒüªÒü«ÒâíÒâóÒéÆµø©ÒüäÒüªÒüäÒü¥ÒüÖÒÇé',
        'ÒâìÒââÒâêÒâ»Òâ╝Òé»Òé¿Òâ│Òé©ÒâïÒéóÒü«µ¡úþó║ÒüòÒü¿ÒâçÒéÂÒéñÒâ│Òü©Òü«µäƒµÇºÒÇüÒüôÒü«õ║îÒüñÒü«õ©ûþòîÒéÆþÁäÒü┐ÕÉêÒéÅÒüøÒéïÒü«ÒüîÕÑ¢ÒüìÒüºÒüÖÒÇéÒâçÒéúÒé╣Òé½ÒââÒéÀÒâºÒâ│ÒéäÒé│Òâ®Òâ£Òâ¼Òâ╝ÒéÀÒâºÒâ│Òü½ÒüöÞêêÕæ│ÒüîÒüéÒéîÒü░ÒÇüÒüèµ░ùÞ╗¢Òü½ÒüöÚÇúþÁíÒüÅÒüáÒüòÒüäÒÇé',
      ],
    },
    projects: {
      label: 'ÒâùÒâ¡Òé©ÒéºÒé»Òâê',
      heading: 'ÒüôÒéîÒü¥ÒüºÒü½õ¢£ÒüúÒüƒÒééÒü«',
      description:
        'ÒüôÒéîÒü»ÒéÁÒâ│ÒâùÒâ½Òü«ÒâùÒâ¡Òé©ÒéºÒé»ÒâêÒüºÒüÖÒÇéÒé┐ÒéñÒâêÒâ½ÒÇüþö╗ÕâÅÒÇüµèÇÞíôÒÇüÒâ¬Òâ│Òé»Òü» src/data/portfolio.js ÒüºÕñëµø┤ÒüºÒüìÒü¥ÒüÖÒÇé',
      demo: 'ÒâçÒâóÒéÆÞªïÒéï',
      source: 'Òé¢Òâ╝Òé╣Òé│Òâ╝Òâë',
      imageAltPrefix: 'ÒâùÒâ¡Òé©ÒéºÒé»ÒâêÒü«ÒéñÒâ®Òé╣Òâê',
    },
    hobby: {
      label: 'ÞÂúÕæ│',
      heading: 'ÕÑ¢ÒüìÒü¬ÒüôÒü¿',
      description: 'õ╗òõ║ïõ╗ÑÕñûÒüºÕÑ¢ÕÑçÕ┐âÒéÆµîüÒüíþÂÜÒüæÒÇüÕ¡ªÒü│Òü½ÒüñÒü¬ÒüîÒéïµ┤╗ÕïòÒüºÒüÖÒÇé',
      galleryLabel: 'µ┤╗ÕïòÒé«ÒâúÒâ®Òâ¬Òâ╝',
      galleryHint: 'ÕåÖþ£ƒÒü»Þç¬ÕïòÒüºÕêçÒéèµø┐ÒéÅÒéèÒü¥ÒüÖ',
      photoAlt: 'µ┤╗ÕïòÕåÖþ£ƒ',
      photoTitle: 'ÒâÅÒéñÒé¡Òâ│Òé░Òü«µÇØÒüäÕç║',
      photoMeta: 'µùàÒü¿þÖ╗Õ▒▒Òü«Þ¿ÿÚî▓ÒÇé',
      photoOpen: 'ÕåÖþ£ƒÒéÆÞªïÒéï',
      scrollHint: 'Òé╣Òâ»ÒéñÒâùÒüùÒüªÒüÖÒü╣ÒüªÒü«ÕåÖþ£ƒÒéÆÞªïÒéïÒÇé',
      filterLabel: 'ÒâíÒâçÒéúÒéóÒéÆþÁ×ÒéèÞ¥╝ÒéÇ',
      filterAll: 'ÒüÖÒü╣Òüª',
      filterPhoto: 'ÕåÖþ£ƒ',
      prevPhoto: 'ÕëìÒü«ÕåÖþ£ƒ',
      nextPhoto: 'µ¼íÒü«ÕåÖþ£ƒ',
      pauseSlideshow: 'Òé╣Òâ®ÒéñÒâëÒéÀÒâºÒâ╝ÒéÆõ©ÇµÖéÕü£µ¡ó',
      playSlideshow: 'Òé╣Òâ®ÒéñÒâëÒéÀÒâºÒâ╝ÒéÆÕåìÚûï',
      highlightsLabel: 'Instagram ÒâÅÒéñÒâ®ÒéñÒâê',
      highlightsHint: 'µùàÒü¿µùÑÕ©©Òü«Òé╣ÒâêÒâ╝Òâ¬Òâ╝ÒÇé',
      highlightsOpen: 'Instagram ÒüºÒâÅÒéñÒâ®ÒéñÒâêÒéÆÚûïÒüÅ',
      highlightsAll: 'Instagram ÒüºÒüÖÒü╣ÒüªÞªïÒéï',
      tiktokLabel: 'TikTok',
      tiktokHint: 'µùàÒü«Õïòþö╗Òü¿þÖ╗Õ▒▒Òü«ÞúÅÕü┤ÒÇé',
      tiktokOpen: 'TikTok ÒüºÕïòþö╗ÒéÆÞªïÒéï',
      tiktokAll: 'TikTok ÒéÆÚûïÒüÅ',
      tiktokViews: 'Õø×Õåìþöƒ',
      socialLabel: 'Instagram & TikTok',
      socialHint: 'ÒâÅÒéñÒâ®ÒéñÒâêÒü¿µùàÒü«Õïòþö╗ÒÇé',
      socialOpen: 'SNS ÒüºÚûïÒüÅ',
    },
    materi: {
      label: 'µòÖµØÉ',
      heading: 'ÒâÄÒâ╝ÒâêÒü¿Õ¡ªþ┐ÆµòÖµØÉ',
      description:
        'Õ¡ªÒü│Òü¬ÒüîÒéëÒü¥Òü¿ÒéüÒüƒÒâÄÒâ╝ÒâêÒüºÒüÖÒÇéõ©ïÒü«Òé½ÒâåÒé┤Òâ¬ÒÇüÒü¥ÒüƒÒü»ÒÇîµòÖµØÉÒÇìÒâíÒâïÒâÑÒâ╝ÒüïÒéëÚü©Òü╣Òü¥ÒüÖÒÇé',
      soon: 'µ║ûÕéÖõ©¡',
      groups: [
        {
          key: 'mikrotik',
          title: 'MikroTik',
          description: 'RouterOSÒü«Õƒ║þñÄÒüïÒéëµùÑÒÇàÒü«ÒâìÒââÒâêÒâ»Òâ╝Òé»Þ¿¡Õ«ÜÒü¥ÒüºÒÇé',
          items: [
            {
              title: 'MTCNA Õ«îÕà¿Òé¼ÒéñÒâë',
              description:
                'ÒâìÒââÒâêÒâ»Òâ╝Òé»Õƒ║þñÄÒÇüRouterOSÒÇüDHCPÒÇüÒâ½Òâ╝ÒâåÒéúÒâ│Òé░ÒÇüþäíþÀÜÒÇüÒâòÒéíÒéñÒéóÒéªÒé®Òâ╝Òâ½ÒÇüQoSÒÇüÒâêÒâ│ÒâìÒâ½ÒÇüþÀ┤þ┐ÆÕòÅÚíîÒéÆÕÅÄÚî▓ÒüùÒüƒÕ«îÕà¿Òé¼ÒéñÒâëÒÇé',
              url: `${import.meta.env.BASE_URL}images/materi-mtcna.html`,
              newTab: true,
            },
            {
              title: 'RouterOSÒü«Õƒ║þñÄ',
              description:
                'WinBoxÒÇüIPÒéóÒâëÒâ¼Òé╣ÒÇüDHCPÒÇüÕƒ║µ£¼þÜäÒü¬Òâ½Òâ╝ÒâåÒéúÒâ│Òé░ÒéÆÕ¡ªÒü│Òü¥ÒüÖÒÇé',
            },
            {
              title: 'VLANÒü¿ÒâûÒâ¬ÒââÒé©',
              description: 'VLANÒüºÒâìÒââÒâêÒâ»Òâ╝Òé»ÒéÆÕêåÒüæÒÇüÒâûÒâ¬ÒââÒé©ÒüºµÄÑþÂÜÒüùÒü¥ÒüÖÒÇé',
            },
            {
              title: 'ÒâòÒéíÒéñÒéóÒéªÒé®Òâ╝Òâ½Òü¿NAT',
              description:
                'RouterOSÒüºÒâòÒéúÒâ½Òé┐ÒÇüNATÒÇüÕƒ║µ£¼þÜäÒü¬Òé╗Òé¡ÒâÑÒâ¬ÒâåÒéúÒéÆÞ¿¡Õ«ÜÒüùÒü¥ÒüÖÒÇé',
            },
          ],
        },
        {
          key: 'bahasa',
          title: 'Þ¿ÇÞ¬×',
          description: 'Õƒ║þñÄÒüïÒéëõ╝ÜÞ®▒Òü¥ÒüºÒÇüÕñûÕø¢Þ¬×Õ¡ªþ┐ÆÒü«ÒâÄÒâ╝ÒâêÒÇé',
          items: [
            {
              title: 'µùÑµ£¼Þ¬×',
              description: 'Òü▓ÒéëÒüîÒü¬ÒÇüÒé½Òé┐Òé½ÒâèÒÇüÞ¬×Õ¢ÖÒÇüÕƒ║µ£¼µûçµ│òÒÇé',
              url: '#/bahasa/jepang',
            },
            {
              title: 'õ©¡Õø¢Þ¬×',
              description: 'ÒâöÒâ│ÒéñÒâ│ÒÇüÕøøÕú░ÒÇüÒéêÒüÅõ¢┐Òüåµ╝óÕ¡ùÒÇé',
              url: '#/bahasa/mandarin',
            },
            {
              title: 'ÚƒôÕø¢Þ¬×',
              description: 'ÒâÅÒâ│Òé░Òâ½ÒÇüÒâæÒââÒâüÒâáÒÇüµùÑÕ©©õ╝ÜÞ®▒Òü«ÒâòÒâ¼Òâ╝Òé║ÒÇé',
              url: '#/bahasa/korea',
            },
          ],
        },
        {
          key: 'lainnya',
          title: 'ÒüØÒü«õ╗û',
          description: 'õ╗òõ║ïÒü«ÒâíÒâóÒÇüÕ¡ªþ┐ÆÒâ¬Òé¢Òâ╝Òé╣ÒÇüÞç¬þö▒Òü¬ÒâåÒâ╝Òâ×ÒÇé',
          items: [
            {
              title: 'NOCÒé¡ÒâúÒâ¬ÒéóÒü«ÒâÆÒâ│Òâê',
              description:
                'ÒâìÒââÒâêÒâ»Òâ╝Òé»Òé¬ÒâÜÒâ¼Òâ╝ÒéÀÒâºÒâ│Òé╗Òâ│Òé┐Òâ╝ÒüºÕâìÒüäÒüªÕ¥ùÒüƒþÁîÚ¿ôÒü¿Õ¡ªÒü│ÒÇé',
            },
            {
              title: 'Õ¡ªþ┐ÆÒâ¬Òé¢Òâ╝Òé╣',
              description:
                'ÒâìÒââÒâêÒâ»Òâ╝Òé»Òü¿ÒâòÒâ¡Òâ│ÒâêÒé¿Òâ│ÒâëÒéÆÕ¡ªÒüÂÒüƒÒéüÒü«ÒéÁÒéñÒâêÒÇüÕïòþö╗ÒÇüµø©þ▒ìÒÇé',
            },
            {
              title: 'UIÒâçÒéÂÒéñÒâ│Òü«ÒâíÒâó',
              description:
                'ÕÇïõ║║ÒâùÒâ¡Òé©ÒéºÒé»ÒâêÒüºõ¢┐ÒüúÒüªÒüäÒéïÒâ¼ÒéñÒéóÒéªÒâêÒÇüÚàìÞë▓ÒÇüÒé┐ÒéñÒâØÒé░Òâ®ÒâòÒéúÒü«ÕÄƒÕëçÒÇé',
            },
          ],
        },
      ],
    },
    materiPage: {
      breadcrumb: 'µòÖµØÉ / Þ¿ÇÞ¬×',
      back: 'µòÖµØÉÒü½µê╗Òéï',
      topicsTitle: 'Õ¡ªÒüÂÒüôÒü¿',
      phrasesTitle: 'Õƒ║µ£¼ÒâòÒâ¼Òâ╝Òé║',
      phraseLabel: 'ÒâòÒâ¼Òâ╝Òé║',
      readingLabel: 'Þ¬¡Òü┐µû╣',
      meaningLabel: 'µäÅÕæ│',
      tipsTitle: 'Õ¡ªþ┐ÆÒü«Òé│Òâä',
      tips: [
        'µ»ÄµùÑÕ░æÒüùÒüÜÒüñþÀ┤þ┐ÆÒüÖÒéïÒü╗ÒüåÒüîÒÇüÚÇ▒Òü½õ©ÇÕ║ªÒü¥Òü¿ÒéüÒüªÕ¡ªÒüÂÒéêÒéèÕè╣µ×£þÜäÒüºÒüÖÒÇé',
        'õ¥ïµûçÒéÆÕú░Òü½Õç║ÒüùÒüªÞ¬¡ÒéÇÒü¿ÒÇüþÖ║Úƒ│Òü¿µûçÕ×ïÒüîµù®ÒüÅÞ║½Òü½ÒüñÒüìÒü¥ÒüÖÒÇé',
        'ÕìÿÞ¬×Òé½Òâ╝ÒâëÒéäþƒ¡ÒüäÒâÄÒâ╝ÒâêÒüºÒÇüÕ«Üµ£ƒþÜäÒü½Õ¥®þ┐ÆÒüùÒü¥ÒüùÒéçÒüåÒÇé',
      ],
      resourcesTitle: 'Õ¡ªþ┐ÆÒâ¬Òé¢Òâ╝Òé╣',
      otherLanguages: 'Òü╗ÒüïÒü«Þ¿ÇÞ¬×µòÖµØÉ',
      materialLabel: 'µòÖµØÉõ©ÇÞªº',
      materialTitle: 'ÒééÒüúÒü¿µÀ▒ÒüÅÕ¡ªÒüÂ',
      materialIntro:
        'Õ¡ªþ┐ÆÒâÄÒâ╝ÒâêÒü¿Þ│çµûÖÒâ¬ÒâØÒé©ÒâêÒâ¬ÒüïÒéëÒü¥Òü¿ÒéüÒüƒÞ¬×Õ¢ÖÒÇüµûçµ│òÒÇüõ╝ÜÞ®▒ÒÇüÞ¬¡ÞºúÒüºÒüÖÒÇé',
      sourceLabel: 'ÒâçÒâ╝Òé┐ÕàâÒéÆÞªïÒéï',
      tabs: {
        vocab: 'Þ¬×Õ¢Ö',
        grammar: 'µûçµ│ò',
        conversation: 'õ╝ÜÞ®▒',
        reading: 'Þ¬¡Þºú',
      },
      vocabTitle: 'Þ¬×Õ¢Ö',
      vocabDescription:
        'Òé½ÒâåÒé┤Òâ¬ÒéÆÚü©ÒüÂÒüïÒÇüÕìÿÞ¬×ÒéÆµñ£þ┤óÒüùÒüªÒüÅÒüáÒüòÒüäÒÇéÕÉäÒé½Òâ╝ÒâëÒü½Þí¿Þ¿ÿÒâ╗Þ¬¡Òü┐µû╣Òâ╗µäÅÕæ│ÒéÆÞ╝ëÒüøÒüªÒüäÒü¥ÒüÖÒÇé',
      searchPlaceholder: 'ÕìÿÞ¬×Òâ╗Þ¬¡Òü┐µû╣Òâ╗µäÅÕæ│ÒéÆµñ£þ┤ó...',
      allCategories: 'ÒüÖÒü╣Òüª',
      searchResults: 'µñ£þ┤óþÁÉµ×£',
      listen: 'Þü×ÒüÅ',
      speechHint: 'Òé½Òâ╝ÒâëÒü¥ÒüƒÒü»Òé╣ÒâöÒâ╝Òé½Òâ╝ÒéóÒéñÒé│Òâ│ÒéÆÒé»Òâ¬ÒââÒé»ÒüÖÒéïÒü¿þÖ║Úƒ│ÒéÆÕåìþöƒÒüùÒü¥ÒüÖÒÇé',
      wordUnit: 'Þ¬×',
      showMore: 'ÒééÒüúÒü¿ÞªïÒéï',
      noResults: 'Þ®▓Õ¢ôÒüÖÒéïÞ¬×Õ¢ÖÒüîÒüéÒéèÒü¥ÒüøÒéôÒÇé',
      sourceNote:
        'Þ¬×Õ¢ÖÒü«µäÅÕæ│Òü»Þ│çµûÖÒü½ÕÉêÒéÅÒüøÒüªÒéñÒâ│ÒâëÒâìÒéÀÒéóÞ¬×ÒüºÞ¿ÿÞ╝ëÒüùÒüªÒüäÒü¥ÒüÖÒÇéÒâçÒâ╝Òé┐Òü» Fuadarben Òâ¬ÒâØÒé©ÒâêÒâ¬ÒüïÒéëÕÅûÕ¥ùÒüùÒü¥ÒüùÒüƒÒÇé',
      grammarTitle: 'µûçµ│ò',
      grammarDescription:
        'µùÑÕ©©õ╝ÜÞ®▒Òüºõ¢┐ÒüåÕè®Þ®×ÒÇüÕè®µò░Þ®×ÒÇüµûçÕ×ïÒÇüµàúþö¿ÕÅÑÒéÆÒü¥Òü¿ÒéüÒü¥ÒüùÒüƒÒÇé',
      particlesTitle: 'Õè®Þ®×',
      measureTitle: 'Õè®µò░Þ®×',
      patternsTitle: 'µûçÕ×ï',
      idiomsTitle: 'µàúþö¿ÕÅÑÒâ╗Þí¿þÅ¥',
      levelBasic: 'Õƒ║þñÄ',
      levelAdvanced: 'Õ┐£þö¿',
      dialogsTitle: 'õ╝ÜÞ®▒õ¥ï',
      dialogsDescription:
        'Þ¬¡ÞºúÒâ╗Òâ¬Òé╣ÒâïÒâ│Òé░Òâ╗Úƒ│Þ¬¡Òü«þÀ┤þ┐ÆÒü½õ¢┐ÒüêÒéïþƒ¡Òüäõ╝ÜÞ®▒ÒüºÒüÖÒÇé',
      situationalTitle: 'Õá┤ÚØóÕêÑÒâòÒâ¼Òâ╝Òé║',
      situationalDescription:
        'þ®║µ©»ÒÇüÒâøÒâåÒâ½ÒÇüÒâ¼Òé╣ÒâêÒâ®Òâ│ÒÇüÞ▓ÀÒüäþë®ÒÇüþÀèµÇÑµÖéÒü½õ¢┐ÒüêÒéïÕ«ƒþö¿Þí¿þÅ¥ÒüºÒüÖÒÇé',
      readingsTitle: 'Þ¬¡Þºú',
      readingsDescription:
        'µû░ÒüùÒüäÞ¬×Õ¢ÖÒéÆÕóùÒéäÒüùÒü¬ÒüîÒéëÞ¬¡ÞºúÕèøÒéÆÚìøÒüêÒéïþƒ¡Òüäµûçþ½áÒüºÒüÖÒÇé',
      loading: 'µòÖµØÉÒéÆÞ¬¡Òü┐Þ¥╝Òü┐õ©¡...',
      loadError: 'µòÖµØÉÒéÆÞ¬¡Òü┐Þ¥╝ÒéüÒü¥ÒüøÒéôÒüºÒüùÒüƒÒÇéÒâÜÒâ╝Òé©ÒéÆÕåìÞ¬¡Òü┐Þ¥╝Òü┐ÒüùÒüªÒüÅÒüáÒüòÒüäÒÇé',
      notFound: 'µòÖµØÉÒâÜÒâ╝Òé©ÒüîÞªïÒüñÒüïÒéèÒü¥ÒüøÒéôÒÇé',
    },
    contact: {
      label: 'ÒüèÕòÅÒüäÕÉêÒéÅÒüø',
      heading: 'ÒüèÞ®▒ÒüùÒüùÒü¥ÒüùÒéçÒüå',
      description:
        'ÒüöÞ│¬ÕòÅÒéäÒâùÒâ¡Òé©ÒéºÒé»ÒâêÒü«ÒéóÒéñÒâçÒéóÒüîÒüéÒéèÒü¥ÒüÖÒüï´╝ƒõ©ïÒü«Òâ¬Òâ│Òé»ÒüïÒéëÒâíÒââÒé╗Òâ╝Òé©ÒéÆÚÇüÒüúÒüªÒüÅÒüáÒüòÒüäÒÇé',
      emailLabel: 'ÒâíÒâ╝Òâ½',
      linkedinLabel: 'LinkedIn',
      githubLabel: 'GitHub',
      tiktokLabel: 'TikTok',
      linkedinValue: 'Fuadarben',
      githubValue: 'Fuadarben',
      tiktokValue: '@fuad6175',
      mapLabel: 'Õá┤µëÇ',
      mapOpen: 'Google Òâ×ÒââÒâùÒüºÚûïÒüÅ',
      note: 'ÚÇÜÕ©©1ÒÇ£2ÕûÂµÑ¡µùÑõ╗ÑÕåàÒü½Þ┐öõ┐íÒüùÒü¥ÒüÖÒÇéÒüôÒü«µûçþ½áÒééÒâùÒâ¼Òâ╝Òé╣ÒâøÒâ½ÒâÇÒâ╝Òü¬Òü«ÒüºÒÇüÞç¬þö▒Òü½Õñëµø┤ÒüùÒüªÒüÅÒüáÒüòÒüäÒÇé',
      form: {
        name: 'ÒüèÕÉìÕëì',
        namePlaceholder: 'ÒüèÕÉìÕëìÒéÆÕàÑÕèø',
        email: 'ÒâíÒâ╝Òâ½ÒéóÒâëÒâ¼Òé╣',
        emailPlaceholder: 'name@example.com',
        message: 'ÒâíÒââÒé╗Òâ╝Òé©',
        messagePlaceholder: 'ÒâùÒâ¡Òé©ÒéºÒé»ÒâêÒéäÒüöÞ│¬ÕòÅÒü½ÒüñÒüäÒüªµòÖÒüêÒüªÒüÅÒüáÒüòÒüä...',
        submit: 'ÚÇüõ┐íÒüÖÒéï',
        sending: 'ÚÇüõ┐íõ©¡...',
        deliveryNote: 'ÒâíÒââÒé╗Òâ╝Òé©Òü»þºüÒü«ÒâíÒâ╝Òâ½Òü½þø┤µÄÑÚÇüõ┐íÒüòÒéîÒü¥ÒüÖÒÇé',
        success: 'ÒüéÒéèÒüîÒü¿ÒüåÒüöÒüûÒüäÒü¥ÒüÖ´╝üÒâíÒââÒé╗Òâ╝Òé©ÒéÆÚÇüõ┐íÒüùÒü¥ÒüùÒüƒÒÇé',
        error: 'þö│ÒüùÞ¿│ÒüéÒéèÒü¥ÒüøÒéôÒÇéÒâíÒââÒé╗Òâ╝Òé©ÒéÆÚÇüõ┐íÒüºÒüìÒü¥ÒüøÒéôÒüºÒüùÒüƒÒÇéÒééÒüåõ©ÇÕ║ªÒüèÞ®ªÒüùÒüäÒüƒÒüáÒüÅÒüïÒÇüþø┤µÄÑÒâíÒâ╝Òâ½ÒüùÒüªÒüÅÒüáÒüòÒüäÒÇé',
      },
    },
    footer: {
      madeWith: 'ReactÒü¿Tailwind CSSÒüºõ¢£µêÉÒÇé',
      backToTop: 'ÒâêÒââÒâùÒü©µê╗Òéï',
      visits: 'Õø×Òü«Þ¿¬ÕòÅ',
      location: '{place} ÒüïÒéë',
    },
  },

  zh: {
    meta: {
      title: 'AFU ÔÇö õ¢£ÕôüÚøå',
      description: 'AFU þÜäõ©¬õ║║õ¢£ÕôüÚøå´╝îÕëìþ½»Õ╝ÇÕÅæÞÇàÒÇéõ¢£ÕôüÒÇüµèÇÞâ¢õ╗ÑÕÅèÞüöþ│╗µû╣Õ╝ÅÒÇé',
    },
    nav: {
      main: 'õ©╗Õ»╝Þê¬',
      beranda: 'ÚªûÚíÁ',
      tentang: 'Õà│õ║Ä',
      proyek: 'Úí╣þø«',
      hobby: 'þê▒ÕÑ¢',
      materi: 'ÞÁäµûÖ',
      mikrotik: 'MikroTik',
      bahasa: 'Þ»¡Þ¿Ç',
      jepang: 'µùÑÞ»¡',
      mandarin: 'õ©¡µûç',
      korea: 'Úƒ®Þ»¡',
      lainnya: 'ÕàÂõ╗û',
      kontak: 'Þüöþ│╗',
      talk: 'ÞüèÞüèÕÉº',
      openMenu: 'µëôÕ╝ÇÞÅ£Õìò',
      closeMenu: 'Õà│Úù¡ÞÅ£Õìò',
      clock: 'Õ¢ôÕëìµùÂÚù┤',
      cursor: '鼠标',
      cursorOn: '自定义光标：开',
      cursorOff: '自定义光标：关',
    },
    language: {
      label: 'Þ»¡Þ¿Ç',
      open: 'ÚÇëµï®Þ»¡Þ¿Ç',
    },
    hero: {
      greeting: 'õ¢áÕÑ¢´╝îµêæµÿ»',
      role: 'Õëìþ½»Õ╝ÇÕÅæÞÇà',
      availability: 'ÕÅ»µë┐µÄÑµû░Úí╣þø«',
      description:
        'µêæõ©ôµ│¿õ║ÄµëôÚÇáþ«Çµ┤üÒÇüÕ┐½ÚÇƒõ©öµÿôþö¿þÜäþ¢æÚíÁþòîÚØóÒÇéÕû£µ¼óµèèÕñìµØéþÜäÚù«ÚóÿÞ¢¼Õîûõ©║þ«ÇÕìòþÜäõ¢ôÚ¬îÒÇé',
      ctaProjects: 'µƒÑþ£ïÚí╣þø«',
      ctaContact: 'Þüöþ│╗µêæ',
      scroll: 'µ╗ÜÕè¿',
    },
    about: {
      label: 'Õà│õ║Äµêæ',
      heading: 'þ«ÇÕìòõ╗ïþ╗ìõ©Çõ©ïÞç¬ÕÀ▒',
      description: 'þ«Çþƒ¡õ╗ïþ╗ìÒÇüµêæþÜäµèÇÞâ¢´╝îõ╗ÑÕÅèµêæÕû£µ¼óÕüÜþÜäõ║ïÒÇé',
      location: 'Õì░Õ║ªÕ░╝ÞÑ┐õ║Ü´╝îõ©£þê¬Õôçþ£ü´╝îÕï┐ÚçîÞ¥¥',
      photoAlt: 'AFU þÜäõ©¬õ║║þàºþëç',
      paragraphs: [
        'õ¢áÕÑ¢´╝üµêæµÿ»õ©ÇÕÉìÕ╝ÇÕÅæÞÇà´╝îÕÉîµùÂõ╣ƒµÿ»õ©ÇÕÉìþ¢æþ╗£ÕÀÑþ¿ïÕ©ê´╝îµ│¿Úçìþ╗åÞèé´╝Üþ¢æþ╗£ÒÇüÞêÆÚÇéþÜäµÄÆþëê´╝îõ╗ÑÕÅèÞç¬þäÂþÜäõ║ñõ║Æõ¢ôÚ¬îÒÇé',
        'µùÑÕ©©µêæÕ£¿õ©ÇÕ«ÂÕà¼ÕÅ©þÜä NOC´╝êþ¢æþ╗£Þ┐ÉÞÉÑõ©¡Õ┐â´╝ëÕÀÑõ¢£´╝îÞ┤ƒÞ┤úþøæµÄºÕ╣Âõ┐ØÚÜ£þ¢æþ╗£þ¿│Õ«ÜÞ┐ÉÞíîÒÇéÕÀÑõ¢£õ╣ïõ¢Ö´╝îµêæÕû£µ¼óþáöþ®ÂþòîÚØóÞ«¥Þ«í´╝îÕ╣ÂÞ«░Õ¢òÕëìþ½»þø©Õà│þÜäÕ┐âÕ¥ù´╝îÕ░ñÕàÂµÿ»Õªéõ¢òµëôÚÇáµò┤µ┤üÒÇüµÿôÞ»╗ÒÇüµÿôþö¿þÜäþòîÚØóÒÇé',
        'µêæÕû£µ¼óµèèÞ┐Öõ©ñõ©¬õ©ûþòîþ╗ôÕÉêÞÁÀµØÑ´╝Üþ¢æþ╗£ÕÀÑþ¿ïÕ©êþÜäõ©ÑÞ░¿õ©ÄÕ»╣Þ«¥Þ«íþÜäµòÅµäƒÒÇéÕªéµ×£õ¢áµ£ëÕà┤ÞÂúõ║ñµÁüµêûÕÉêõ¢£´╝îµ¼óÞ┐ÄÞüöþ│╗µêæÒÇé',
      ],
    },
    projects: {
      label: 'Úí╣þø«',
      heading: 'µêæÕüÜÞ┐çþÜäõ©Çõ║øõ¢£Õôü',
      description:
        'Þ┐Öõ║øµÿ»Õìáõ¢ìÚí╣þø«ÒÇéÞ»ÀÕ£¿ src/data/portfolio.js õ©¡µø┐µìóµáçÚóÿÒÇüÕø¥þëçÒÇüµèÇµ£»µáêÕÆîÚô¥µÄÑÒÇé',
      demo: 'Õ£¿þ║┐µ╝öþñ║',
      source: 'µ║Éõ╗úþáü',
      imageAltPrefix: 'Úí╣þø«µÅÆÕø¥',
    },
    hobby: {
      label: 'þê▒ÕÑ¢',
      heading: 'µêæÕû£µ¼óþÜäõ║ï',
      description: 'ÕÀÑõ¢£õ╣ïÕñûÞ«®µêæõ┐ØµîüÕÑ¢ÕÑçÒÇüõ©ìµû¡Õ¡ªõ╣áþÜäµ┤╗Õè¿ÒÇé',
      galleryLabel: 'µ┤╗Õè¿þø©Õåî',
      galleryHint: 'þàºþëçÞç¬Õè¿Õêçµìó',
      photoAlt: 'µ┤╗Õè¿þàºþëç',
      photoTitle: 'Õ¥Æµ¡Ñþ×¼Úù┤',
      photoMeta: 'µùàÞíîõ©ÄþÖ╗Õ▒▒Þ«░Õ¢òÒÇé',
      photoOpen: 'µƒÑþ£ïþàºþëç',
      scrollHint: 'µ╗æÕè¿µƒÑþ£ïµëÇµ£ëþàºþëçÒÇé',
      filterLabel: 'þ¡øÚÇëÕ¬Æõ¢ô',
      filterAll: 'Õà¿Úâ¿',
      filterPhoto: 'þàºþëç',
      prevPhoto: 'õ©èõ©ÇÕ╝áþàºþëç',
      nextPhoto: 'õ©ïõ©ÇÕ╝áþàºþëç',
      pauseSlideshow: 'µÜéÕü£Õ╣╗þü»þëç',
      playSlideshow: 'þ╗ºþ╗¡Õ╣╗þü»þëç',
      highlightsLabel: 'Instagram þ▓¥ÚÇë',
      highlightsHint: 'µêæþÜäµùàÞíîõ©ÄµùÑÕ©©µòàõ║ïÒÇé',
      highlightsOpen: 'Õ£¿ Instagram µëôÕ╝Çþ▓¥ÚÇë',
      highlightsAll: 'Õ£¿ Instagram µƒÑþ£ïÕà¿Úâ¿',
      tiktokLabel: 'TikTok',
      tiktokHint: 'µùàÚÇöÞºåÚóæõ©ÄþÖ╗Õ▒▒Õ╣òÕÉÄÒÇé',
      tiktokOpen: 'Õ£¿ TikTok Þºéþ£ïÞºåÚóæ',
      tiktokAll: 'µëôÕ╝Ç TikTok',
      tiktokViews: 'µ¼íÞºéþ£ï',
      socialLabel: 'Instagram & TikTok',
      socialHint: 'þ▓¥ÚÇëõ©ÄµùàÞíîÞºåÚóæÒÇé',
      socialOpen: 'Õ£¿þñ¥õ║ñÕ¬Æõ¢ôµëôÕ╝Ç',
    },
    materi: {
      label: 'ÞÁäµûÖ',
      heading: 'þ¼öÞ«░õ©ÄÕ¡ªõ╣áÞÁäµûÖ',
      description:
        'µêæÕ£¿Õ¡ªõ╣áÞ┐çþ¿ïõ©¡µò┤þÉåþÜäþ¼öÞ«░ÒÇéÕÅ»õ╗Äõ©ïµû╣Õêåþ▒╗µêûÔÇ£ÞÁäµûÖÔÇØÞÅ£Õìòõ©¡ÚÇëµï®ÒÇé',
      soon: 'Õì│Õ░åµÄ¿Õç║',
      groups: [
        {
          key: 'mikrotik',
          title: 'MikroTik',
          description: 'õ╗Ä RouterOS Õƒ║þíÇÕê░µùÑÕ©©þ¢æþ╗£Úàìþ¢«ÒÇé',
          items: [
            {
              title: 'MTCNA Õ«îµò┤µîçÕìù',
              description:
                'µöÂÕ¢òþ¢æþ╗£Õƒ║þíÇÒÇüRouterOSÒÇüDHCPÒÇüÞÀ»þö▒ÒÇüµùáþ║┐ÒÇüÚÿ▓þü½ÕóÖÒÇüQoSÒÇüÚÜºÚüôÕÆîþ╗âõ╣áÚóÿþÜäÕ«îµò┤Õ¡ªõ╣áµîçÕìùÒÇé',
              url: `${import.meta.env.BASE_URL}images/materi-mtcna.html`,
              newTab: true,
            },
            {
              title: 'RouterOS Õƒ║þíÇ',
              description: 'Þ«ñÞ»å WinBoxÒÇüIP Õ£░ÕØÇÒÇüDHCP ÕÆîÕƒ║þíÇÞÀ»þö▒ÒÇé',
            },
            {
              title: 'VLAN õ©Äþ¢æµíÑ',
              description: 'þö¿ VLAN ÕêÆÕêåþ¢æþ╗£´╝îÕ╣ÂÚÇÜÞ┐çþ¢æµíÑÞ┐×µÄÑÒÇé',
            },
            {
              title: 'Úÿ▓þü½ÕóÖõ©Ä NAT',
              description: 'Õ£¿ RouterOS õ©èÞ«¥þ¢«Þ┐çµ╗ñÒÇüNAT ÕÆîÕƒ║þíÇÕ«ëÕà¿ÒÇé',
            },
          ],
        },
        {
          key: 'bahasa',
          title: 'Þ»¡Þ¿Ç',
          description: 'õ╗ÄÕƒ║þíÇÕê░õ╝ÜÞ»ØþÜäÕñûÞ»¡Õ¡ªõ╣áþ¼öÞ«░ÒÇé',
          items: [
            {
              title: 'µùÑÞ»¡',
              description: 'Õ╣│ÕüçÕÉìÒÇüþëçÕüçÕÉìÒÇüÞ»ìµ▒çÕÆîÕƒ║þíÇÞ»¡µ│òÒÇé',
              url: '#/bahasa/jepang',
            },
            {
              title: 'õ©¡µûç',
              description: 'µï╝Úƒ│ÒÇüÕøøÕú░ÕÆîÕ©©þö¿µ▒ëÕ¡ùÒÇé',
              url: '#/bahasa/mandarin',
            },
            {
              title: 'Úƒ®Þ»¡',
              description: 'Úƒ®µûçÕ¡ùµ»ìÒÇüµöÂÚƒ│ÕÆîµùÑÕ©©õ╝ÜÞ»Øþƒ¡Þ»¡ÒÇé',
              url: '#/bahasa/korea',
            },
          ],
        },
        {
          key: 'lainnya',
          title: 'ÕàÂõ╗û',
          description: 'ÕÀÑõ¢£þ¼öÞ«░ÒÇüÕ¡ªõ╣áÞÁäµ║ÉÕÆîÞç¬þö▒Þ»ØÚóÿÒÇé',
          items: [
            {
              title: 'NOC Þüîõ©ÜÕ╗║Þ««',
              description: 'Õ£¿þ¢æþ╗£Þ┐ÉÞÉÑõ©¡Õ┐âÕÀÑõ¢£þÜäþ╗ÅÚ¬îõ©ÄµöÂÞÄÀÒÇé',
            },
            {
              title: 'Õ¡ªõ╣áÞÁäµ║É',
              description: 'Õ¡ªõ╣áþ¢æþ╗£ÕÆîÕëìþ½»þÜäþ¢æþ½ÖÒÇüÞºåÚóæõ©Äõ╣ªþ▒ìÒÇé',
            },
            {
              title: 'UI Þ«¥Þ«íþ¼öÞ«░',
              description: 'µêæÕ£¿õ©¬õ║║Úí╣þø«õ©¡õ¢┐þö¿þÜäÕ©âÕ▒ÇÒÇüÚàìÞë▓ÕÆîµÄÆþëêÕÄƒÕêÖÒÇé',
            },
          ],
        },
      ],
    },
    materiPage: {
      breadcrumb: 'ÞÁäµûÖ / Þ»¡Þ¿Ç',
      back: 'Þ┐öÕø×ÞÁäµûÖ',
      topicsTitle: 'Õ¡ªõ╣áÕåàÕ«╣',
      phrasesTitle: 'Õƒ║þíÇþƒ¡Þ»¡',
      phraseLabel: 'þƒ¡Þ»¡',
      readingLabel: 'Þ»╗Úƒ│',
      meaningLabel: 'ÕÉ½õ╣ë',
      tipsTitle: 'Õ¡ªõ╣áÕ╗║Þ««',
      tips: [
        'µ»ÅÕñ®Õ░æÚçÅþ╗âõ╣á´╝îµ»öµ»ÅÕæ¿õ©Çµ¼íÚò┐µùÂÚù┤Õ¡ªõ╣áµø┤µ£ëµòêÒÇé',
        'ÕñºÕú░µ£ùÞ»╗õ¥ïÕÅÑ´╝îÕÅæÚƒ│ÕÆîÕÅÑÕ×ïõ╝ÜÞ«░Õ¥ùµø┤Õ┐½ÒÇé',
        'Õ«Üµ£ƒÕñìõ╣áµùºÕåàÕ«╣´╝îõ¥ïÕªéõ¢┐þö¿ÕìòÞ»ìÕìíµêûþ«Çþƒ¡þ¼öÞ«░ÒÇé',
      ],
      resourcesTitle: 'Õ¡ªõ╣áÞÁäµ║É',
      otherLanguages: 'ÕàÂõ╗ûÞ»¡Þ¿ÇÞÁäµûÖ',
      materialLabel: 'Õ«îµò┤ÞÁäµûÖ',
      materialTitle: 'µÀ▒ÕàÑÕ¡ªõ╣á',
      materialIntro: 'õ╗ÄÕ¡ªõ╣áþ¼öÞ«░ÕÆîÞÁäµûÖõ╗ôÕ║ôµò┤þÉåþÜäÞ»ìµ▒çÒÇüÞ»¡µ│òÒÇüõ╝ÜÞ»Øõ©ÄÚÿàÞ»╗ÒÇé',
      sourceLabel: 'µƒÑþ£ïµò░µì«µØÑµ║É',
      tabs: {
        vocab: 'Þ»ìµ▒ç',
        grammar: 'Þ»¡µ│ò',
        conversation: 'õ╝ÜÞ»Ø',
        reading: 'ÚÿàÞ»╗',
      },
      vocabTitle: 'Þ»ìµ▒ç',
      vocabDescription: 'ÚÇëµï®Õêåþ▒╗µêûµÉ£þ┤óÕìòÞ»ìÒÇéµ»ÅÕ╝áÕìíþëçÕîàÕÉ½ÕÄƒµûçÒÇüÞ»╗Úƒ│ÕÆîÕÉ½õ╣ëÒÇé',
      searchPlaceholder: 'µÉ£þ┤óÕìòÞ»ìÒÇüÞ»╗Úƒ│µêûÕÉ½õ╣ë...',
      allCategories: 'Õà¿Úâ¿',
      searchResults: 'µÉ£þ┤óþ╗ôµ×£',
      listen: 'µ£ùÞ»╗',
      speechHint: 'þé╣Õç╗Õìíþëçµêûµë¼Õú░ÕÖ¿Õø¥µáçÕì│ÕÅ»µöÂÕÉ¼ÕÅæÚƒ│ÒÇé',
      wordUnit: 'õ©¬Þ»ì',
      showMore: 'µÿ¥þñ║µø┤ÕñÜ',
      noResults: 'µ▓íµ£ëÕî╣ÚàìþÜäÞ»ìµ▒çÒÇé',
      sourceNote: 'Þ»ìµ▒çÕÉ½õ╣ëµîëÞÁäµûÖµØÑµ║Éõ¢┐þö¿Õì░Õ░╝Þ»¡ÒÇéµò░µì«µØÑÞç¬ Fuadarben õ╗ôÕ║ôÒÇé',
      grammarTitle: 'Þ»¡µ│ò',
      grammarDescription: 'µùÑÕ©©õ╝ÜÞ»Øõ©¡Õ©©þö¿þÜäÕè®Þ»ìÒÇüÚçÅÞ»ìÒÇüÕÅÑÕ×ïÕÆîµâ»þö¿Þ»¡ÒÇé',
      particlesTitle: 'Õè®Þ»ì',
      measureTitle: 'ÚçÅÞ»ì',
      patternsTitle: 'ÕÅÑÕ×ï',
      idiomsTitle: 'µâ»þö¿Þ»¡õ©ÄÞí¿Þ¥¥',
      levelBasic: 'Õƒ║þíÇ',
      levelAdvanced: 'Þ┐øÚÿÂ',
      dialogsTitle: 'Õ»╣Þ»Øþñ║õ¥ï',
      dialogsDescription: 'ÚÇéÕÉêÚÿàÞ»╗ÒÇüÕÉ¼ÕèøÕÆîÞÀƒÞ»╗þ╗âõ╣áþÜäþ«Çþƒ¡Õ»╣Þ»ØÒÇé',
      situationalTitle: 'µâàµÖ»þƒ¡Þ»¡',
      situationalDescription: 'µ£║Õ£║ÒÇüÚàÆÕ║ùÒÇüÚñÉÕÄàÒÇüÞ┤¡þë®ÕÆîþ┤ºµÇÑµâàÕåÁõ©ïÕ©©þö¿þÜäÕ«×þö¿Þí¿Þ¥¥ÒÇé',
      readingsTitle: 'ÚÿàÞ»╗',
      readingsDescription: 'þö¿õ║Äþ╗âõ╣áþÉåÞºúÕ╣Âþº»þ┤»µû░Þ»ìµ▒çþÜäþƒ¡þ»çÕêåþ║ºµûçµ£¼ÒÇé',
      loading: 'µ¡úÕ£¿ÕèáÞ¢¢ÞÁäµûÖ...',
      loadError: 'ÞÁäµûÖÕèáÞ¢¢Õñ▒Þ┤Ñ´╝îÞ»ÀÕêÀµû░ÚíÁÚØóÚçìÞ»òÒÇé',
      notFound: 'µ£¬µë¥Õê░ÞÁäµûÖÚíÁÚØóÒÇé',
    },
    contact: {
      label: 'Þüöþ│╗',
      heading: 'µêæõ╗¼ÞüèÞüèÕÉº',
      description: 'µ£ëþûæÚù«µêûÚí╣þø«µâ│µ│ò´╝ƒþ╗ÖµêæþòÖÞ¿Ç´╝îµêûÚÇÜÞ┐çõ©ïµû╣Úô¥µÄÑÞüöþ│╗µêæÒÇé',
      emailLabel: 'Úé«þ«▒',
      linkedinLabel: 'LinkedIn',
      githubLabel: 'GitHub',
      tiktokLabel: 'TikTok',
      linkedinValue: 'Fuadarben',
      githubValue: 'Fuadarben',
      tiktokValue: '@fuad6175',
      mapLabel: 'õ¢ìþ¢«',
      mapOpen: 'Õ£¿Þ░Àµ¡îÕ£░Õø¥õ©¡µëôÕ╝Ç',
      note: 'µêæÚÇÜÕ©©õ╝ÜÕ£¿ 1ÔÇô2 õ©¬ÕÀÑõ¢£µùÑÕåàÕø×ÕñìÒÇéÞ┐Öµ«ÁµûçÕ¡ùÕÉîµáÀµÿ»Õìáõ¢ìÕåàÕ«╣´╝îµ¼óÞ┐ÄÞç¬ÞíîÞ░âµò┤ÒÇé',
      form: {
        name: 'ÕºôÕÉì',
        namePlaceholder: 'õ¢áþÜäÕºôÕÉì',
        email: 'Úé«þ«▒',
        emailPlaceholder: 'name@email.com',
        message: 'þòÖÞ¿Ç',
        messagePlaceholder: 'þ«ÇÕìòõ╗ïþ╗ìõ©Çõ©ïõ¢áþÜäÚí╣þø«µêûÚù«Úóÿ...',
        submit: 'ÕÅæÚÇüµÂêµü»',
        sending: 'ÕÅæÚÇüõ©¡...',
        deliveryNote: 'µÂêµü»Õ░åþø┤µÄÑÕÅæÚÇüÕê░µêæþÜäÚé«þ«▒ÒÇé',
        success: 'Þ░óÞ░ó´╝üõ¢áþÜäµÂêµü»ÕÀ▓ÕÅæÚÇüÒÇé',
        error: 'µè▒µ¡ë´╝îµÂêµü»ÕÅæÚÇüÕñ▒Þ┤ÑÒÇéÞ»ÀÚçìÞ»òµêûþø┤µÄÑþ╗ÖµêæÕÅæÚé«õ╗ÂÒÇé',
      },
    },
    footer: {
      madeWith: 'õ¢┐þö¿ React ÕÆî Tailwind CSS µ×äÕ╗║ÒÇé',
      backToTop: 'Þ┐öÕø×ÚíÂÚâ¿',
      visits: 'µ¼íÞ«┐Úù«',
      location: 'µØÑÞç¬ {place}',
    },
  },
}

// Halaman materi per bahasa (rute: #/bahasa/<slug>) -----------------
export const languagePages = [
  {
    slug: 'jepang',
    code: 'JA',
    badge: 'JLPT N5 ÔÇô N4',
    glyph: 'Òüé',
    title: { id: 'Bahasa Jepang', en: 'Japanese', ja: 'µùÑµ£¼Þ¬×', zh: 'µùÑÞ»¡', jv: 'Basa Jepang' },
    intro: {
      id: 'Mulai dari hiragana dan katakana, lalu membangun kosakata serta tata bahasa dasar. Halaman ini merangkum catatan belajar saya.',
      en: 'Start with hiragana and katakana, then build vocabulary and basic grammar. This page gathers the notes from my own study.',
      ja: 'Òü▓ÒéëÒüîÒü¬Òü¿Òé½Òé┐Òé½ÒâèÒüïÒéëÕºïÒéüÒüªÒÇüÞ¬×Õ¢ÖÒü¿Õƒ║µ£¼µûçµ│òÒéÆÞ║½Òü½ÒüñÒüæÒü¥ÒüÖÒÇéÒüôÒü«ÒâÜÒâ╝Òé©Òü»þºüÒü«Õ¡ªþ┐ÆÒâÄÒâ╝ÒâêÒéÆÒü¥Òü¿ÒéüÒüƒÒééÒü«ÒüºÒüÖÒÇé',
      zh: 'õ╗ÄÕ╣│ÕüçÕÉìÕÆîþëçÕüçÕÉìÕ╝ÇÕºï´╝îÚÇÉµ¡Ñþº»þ┤»Þ»ìµ▒çÕÆîÕƒ║þíÇÞ»¡µ│òÒÇéµ£¼ÚíÁµò┤þÉåõ║åµêæþÜäÕ¡ªõ╣áþ¼öÞ«░ÒÇé',
      jv: 'Diwiwiti saka hiragana lan katakana, banjur mbangun kosakata sarta tata basa dhasar. Kaca iki ngringkes cathetan sinauku.',
    },
    topics: {
      id: [
        'Hiragana & katakana',
        'Kosakata harian',
        'Partikel & pola kalimat',
        'Kanji dasar N5',
      ],
      en: [
        'Hiragana & katakana',
        'Everyday vocabulary',
        'Particles & sentence patterns',
        'Basic N5 kanji',
      ],
      ja: ['Òü▓ÒéëÒüîÒü¬Òâ╗Òé½Òé┐Òé½Òâè', 'µùÑÕ©©Þ¬×Õ¢Ö', 'Õè®Þ®×Òü¿µûçÕ×ï', 'N5Òü«Õƒ║µ£¼µ╝óÕ¡ù'],
      zh: ['Õ╣│ÕüçÕÉìõ©ÄþëçÕüçÕÉì', 'µùÑÕ©©Þ»ìµ▒ç', 'Õè®Þ»ìõ©ÄÕÅÑÕ×ï', 'N5 Õƒ║þíÇµ▒ëÕ¡ù'],
      jv: ['Hiragana & katakana', 'Kosakata saben dina', 'Partikel & pola ukara', 'Kanji dhasar N5'],
    },
    phrases: [
      {
        text: 'ÒüôÒéôÒü½ÒüíÒü»',
        reading: 'Konnichiwa',
        meaning: { id: 'Halo', en: 'Hello', ja: 'ÒüôÒéôÒü½ÒüíÒü»', zh: 'õ¢áÕÑ¢' },
      },
      {
        text: 'ÒüéÒéèÒüîÒü¿ÒüåÒüöÒüûÒüäÒü¥ÒüÖ',
        reading: 'Arigat┼ì gozaimasu',
        meaning: {
          id: 'Terima kasih',
          en: 'Thank you',
          ja: 'ÒüéÒéèÒüîÒü¿ÒüåÒüöÒüûÒüäÒü¥ÒüÖ',
          zh: 'Þ░óÞ░ó',
        },
      },
      {
        text: 'ÒüèÒü»ÒéêÒüåÒüöÒüûÒüäÒü¥ÒüÖ',
        reading: 'Ohay┼ì gozaimasu',
        meaning: {
          id: 'Selamat pagi',
          en: 'Good morning',
          ja: 'ÒüèÒü»ÒéêÒüåÒüöÒüûÒüäÒü¥ÒüÖ',
          zh: 'µù®õ©èÕÑ¢',
        },
      },
      {
        text: 'ÒüÖÒü┐Òü¥ÒüøÒéô',
        reading: 'Sumimasen',
        meaning: {
          id: 'Permisi / maaf',
          en: 'Excuse me / sorry',
          ja: 'ÒüÖÒü┐Òü¥ÒüøÒéô',
          zh: 'õ©ìÕÑ¢µäÅµÇØ',
        },
      },
      {
        text: 'Òü»ÒüÿÒéüÒü¥ÒüùÒüª',
        reading: 'Hajimemashite',
        meaning: {
          id: 'Senang berkenalan',
          en: 'Nice to meet you',
          ja: 'Òü»ÒüÿÒéüÒü¥ÒüùÒüª',
          zh: 'Õ¥êÚ½ÿÕà┤Þ«ñÞ»åõ¢á',
        },
      },
      {
        text: 'ÒüèÕàâµ░ùÒüºÒüÖÒüï',
        reading: 'O-genki desu ka',
        meaning: {
          id: 'Apa kabar?',
          en: 'How are you?',
          ja: 'ÒüèÕàâµ░ùÒüºÒüÖÒüï',
          zh: 'õ¢áÕÑ¢ÕÉù´╝ƒ',
        },
      },
    ],
    resources: [
      { name: 'NHK Easy News', url: 'https://www3.nhk.or.jp/news/easy/' },
      { name: "Tae Kim's Guide", url: 'https://guidetojapanese.org/learn/' },
      { name: 'Jisho', url: 'https://jisho.org/' },
    ],
  },
  {
    slug: 'mandarin',
    code: 'ZH',
    badge: 'HSK 1 ÔÇô 2',
    glyph: 'õ¢á',
    title: { id: 'Bahasa Mandarin', en: 'Mandarin', ja: 'õ©¡Õø¢Þ¬×', zh: 'õ©¡µûç', jv: 'Basa Mandarin' },
    intro: {
      id: 'Dimulai dari pinyin dan nada, lalu mengenal hanzi serta pola kalimat yang paling sering dipakai.',
      en: 'Start with pinyin and tones, then get to know the most common hanzi and sentence patterns.',
      ja: 'ÒâöÒâ│ÒéñÒâ│Òü¿Õú░Þ¬┐ÒüïÒéëÕºïÒéüÒÇüÒéêÒüÅõ¢┐Òüåµ╝óÕ¡ùÒü¿µûçÕ×ïÒéÆÕ¡ªÒü│Òü¥ÒüÖÒÇé',
      zh: 'õ╗Äµï╝Úƒ│ÕÆîÕú░Þ░âÕ╝ÇÕºï´╝îÕåìÞ«ñÞ»åµ£ÇÕ©©þö¿þÜäµ▒ëÕ¡ùÕÆîÕÅÑÕ×ïÒÇé',
      jv: 'Diwiwiti saka pinyin lan nada, banjur ngenal hanzi lan pola ukara sing paling kerep digunakake.',
    },
    topics: {
      id: [
        'Pinyin & empat nada',
        'Hanzi dasar',
        'Kosakata harian',
        'Pola kalimat sederhana',
      ],
      en: [
        'Pinyin & four tones',
        'Basic hanzi',
        'Everyday vocabulary',
        'Simple sentence patterns',
      ],
      ja: ['ÒâöÒâ│ÒéñÒâ│Òü¿ÕøøÕú░', 'Õƒ║µ£¼Òü«µ╝óÕ¡ù', 'µùÑÕ©©Þ¬×Õ¢Ö', 'þ░íÕìÿÒü¬µûçÕ×ï'],
      zh: ['µï╝Úƒ│õ©ÄÕøøÕú░', 'Õƒ║þíÇµ▒ëÕ¡ù', 'µùÑÕ©©Þ»ìµ▒ç', 'þ«ÇÕìòÕÅÑÕ×ï'],
      jv: ['Pinyin & papat nada', 'Hanzi dhasar', 'Kosakata saben dina', 'Pola ukara prasaja'],
    },
    phrases: [
      {
        text: 'õ¢áÕÑ¢',
        reading: 'nÃÉ hÃÄo',
        meaning: { id: 'Halo', en: 'Hello', ja: 'ÒüôÒéôÒü½ÒüíÒü»', zh: 'õ¢áÕÑ¢' },
      },
      {
        text: 'Þ░óÞ░ó',
        reading: 'xi├¿xie',
        meaning: {
          id: 'Terima kasih',
          en: 'Thank you',
          ja: 'ÒüéÒéèÒüîÒü¿Òüå',
          zh: 'Þ░óÞ░ó',
        },
      },
      {
        text: 'µù®õ©èÕÑ¢',
        reading: 'zÃÄoshang hÃÄo',
        meaning: {
          id: 'Selamat pagi',
          en: 'Good morning',
          ja: 'ÒüèÒü»ÒéêÒüåÒüöÒüûÒüäÒü¥ÒüÖ',
          zh: 'µù®õ©èÕÑ¢',
        },
      },
      {
        text: 'Õ»╣õ©ìÞÁÀ',
        reading: 'du├¼buqÃÉ',
        meaning: {
          id: 'Maaf',
          en: 'Sorry',
          ja: 'ÒüöÒéüÒéôÒü¬ÒüòÒüä',
          zh: 'Õ»╣õ©ìÞÁÀ',
        },
      },
      {
        text: 'Õ¥êÚ½ÿÕà┤Þ«ñÞ»åõ¢á',
        reading: 'h─øn g─üox├¼ng r├¿nshi nÃÉ',
        meaning: {
          id: 'Senang berkenalan',
          en: 'Nice to meet you',
          ja: 'Òü»ÒüÿÒéüÒü¥ÒüùÒüª',
          zh: 'Õ¥êÚ½ÿÕà┤Þ«ñÞ»åõ¢á',
        },
      },
      {
        text: 'õ¢áÕÑ¢ÕÉù´╝ƒ',
        reading: 'nÃÉ hÃÄo ma?',
        meaning: {
          id: 'Apa kabar?',
          en: 'How are you?',
          ja: 'Õàâµ░ùÒüºÒüÖÒüï´╝ƒ',
          zh: 'õ¢áÕÑ¢ÕÉù´╝ƒ',
        },
      },
    ],
    resources: [
      { name: 'Hacking Chinese', url: 'https://www.hackingchinese.com/' },
      { name: 'Pleco', url: 'https://www.pleco.com/' },
      { name: 'MDBG Dictionary', url: 'https://www.mdbg.net/chinese/dictionary' },
    ],
  },
  {
    slug: 'korea',
    code: 'KO',
    badge: 'TOPIK I',
    glyph: 'Ýò£',
    title: { id: 'Bahasa Korea', en: 'Korean', ja: 'ÚƒôÕø¢Þ¬×', zh: 'Úƒ®Þ»¡', jv: 'Basa Korea' },
    intro: {
      id: 'Belajar Hangul dari nol, memahami batchim, lalu berlatih kosakata dan kalimat sehari-hari.',
      en: 'Learn Hangul from scratch, understand batchim, then practise everyday vocabulary and sentences.',
      ja: 'ÒâÅÒâ│Òé░Òâ½ÒéÆÒé╝Òâ¡ÒüïÒéëÕ¡ªÒü│ÒÇüÒâæÒââÒâüÒâáÒéÆþÉåÞºúÒüùÒüªÒÇüµùÑÕ©©Òü«Þ¬×Õ¢ÖÒü¿µûçÒéÆþÀ┤þ┐ÆÒüùÒü¥ÒüÖÒÇé',
      zh: 'õ╗ÄÚøÂÕ╝ÇÕºïÕ¡ªõ╣áÚƒ®µûçÕ¡ùµ»ì´╝îþÉåÞºúµöÂÚƒ│´╝îÕåìþ╗âõ╣áµùÑÕ©©Þ»ìµ▒çÕÆîÕÅÑÕ¡ÉÒÇé',
      jv: 'Sinau Hangul saka nol, mangerteni batchim, banjur latihan kosakata lan ukara saben dina.',
    },
    topics: {
      id: [
        'Hangul & pelafalan',
        'Batchim',
        'Kosakata harian',
        'Pola kalimat dasar',
      ],
      en: [
        'Hangul & pronunciation',
        'Batchim',
        'Everyday vocabulary',
        'Basic sentence patterns',
      ],
      ja: ['ÒâÅÒâ│Òé░Òâ½Òü¿þÖ║Úƒ│', 'ÒâæÒââÒâüÒâá', 'µùÑÕ©©Þ¬×Õ¢Ö', 'Õƒ║µ£¼µûçÕ×ï'],
      zh: ['Úƒ®µûçÕ¡ùµ»ìõ©ÄÕÅæÚƒ│', 'µöÂÚƒ│´╝êBatchim´╝ë', 'µùÑÕ©©Þ»ìµ▒ç', 'Õƒ║þíÇÕÅÑÕ×ï'],
      jv: ['Hangul & pelafalan', 'Batchim', 'Kosakata saben dina', 'Pola ukara dhasar'],
    },
    phrases: [
      {
        text: 'ýòêÙàòÝòÿýä©ýÜö',
        reading: 'annyeonghaseyo',
        meaning: { id: 'Halo', en: 'Hello', ja: 'ÒüôÒéôÒü½ÒüíÒü»', zh: 'õ¢áÕÑ¢' },
      },
      {
        text: 'Û░Éýé¼Ýò®ÙïêÙïñ',
        reading: 'gamsahamnida',
        meaning: {
          id: 'Terima kasih',
          en: 'Thank you',
          ja: 'ÒüéÒéèÒüîÒü¿ÒüåÒüöÒüûÒüäÒü¥ÒüÖ',
          zh: 'Þ░óÞ░ó',
        },
      },
      {
        text: 'ýóïýØÇ ýòäý╣¿ý×àÙïêÙïñ',
        reading: 'joeun achimimnida',
        meaning: {
          id: 'Selamat pagi',
          en: 'Good morning',
          ja: 'ÒüèÒü»ÒéêÒüåÒüöÒüûÒüäÒü¥ÒüÖ',
          zh: 'µù®õ©èÕÑ¢',
        },
      },
      {
        text: 'ýúäýåíÝò®ÙïêÙïñ',
        reading: 'joesonghamnida',
        meaning: {
          id: 'Maaf',
          en: 'Sorry',
          ja: 'ÒüÖÒü┐Òü¥ÒüøÒéô',
          zh: 'Õ»╣õ©ìÞÁÀ',
        },
      },
      {
        text: 'ÙºîÙéÿýä£ Ù░ÿÛ░æýèÁÙïêÙïñ',
        reading: 'mannaseo bangapseumnida',
        meaning: {
          id: 'Senang berkenalan',
          en: 'Nice to meet you',
          ja: 'Òü»ÒüÿÒéüÒü¥ÒüùÒüª',
          zh: 'Õ¥êÚ½ÿÕà┤Þ«ñÞ»åõ¢á',
        },
      },
      {
        text: 'ýû┤Ùû╗Û▓î ýºÇÙé┤ýä©ýÜö?',
        reading: 'eotteoke jinaeseyo?',
        meaning: {
          id: 'Apa kabar?',
          en: 'How are you?',
          ja: 'Õàâµ░ùÒüºÒüÖÒüï´╝ƒ',
          zh: 'õ¢áÕÑ¢ÕÉù´╝ƒ',
        },
      },
    ],
    resources: [
      {
        name: 'Talk To Me In Korean',
        url: 'https://talktomeinkorean.com/',
      },
      {
        name: 'How to Study Korean',
        url: 'https://www.howtostudykorean.com/',
      },
      { name: 'Naver Dictionary', url: 'https://en.dict.naver.com/' },
    ],
  },
]
