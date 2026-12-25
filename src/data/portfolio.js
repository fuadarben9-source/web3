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
  { code: 'ja', label: '日本語', short: 'JP' },
  { code: 'zh', label: '中文', short: 'ZH' },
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
    icon: 'city',
    url: 'https://www.instagram.com/stories/highlights/17868686085626058/',
  },
  {
    title: 'Musik',
    image: `${import.meta.env.BASE_URL}images/highlights/04.jpg`,
    url: 'https://www.instagram.com/stories/highlights/18122775619875053/',
  },
  {
    title: 'BLITAR',
    icon: 'city',
    url: 'https://www.instagram.com/stories/highlights/18342728287301497/',
  },
  {
    title: 'MALANG',
    icon: 'city',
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
    icon: 'mountain',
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
    title: 'Lawu — 8 orang',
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
  name: 'AFU', // 👉 GANTI: nama Anda
  initials: 'AFU', // 👉 GANTI: inisial untuk logo/foto placeholder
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
      value: '3+', // 👉 GANTI sesuai data Anda
      label: {
        id: 'Tahun pengalaman',
        en: 'Years of experience',
        ja: '年の経験',
        zh: '年经验',
      },
    },
    {
      value: '12+',
      label: {
        id: 'Proyek selesai',
        en: 'Projects completed',
        ja: '完了したプロジェクト',
        zh: '完成项目',
      },
    },
    {
      value: '100%',
      label: {
        id: 'Perhatian pada detail',
        en: 'Attention to detail',
        ja: '細部へのこだわり',
        zh: '注重细节',
      },
    },
  ],
}

// Daftar skill, dikelompokkan agar rapi --------------------------
export const skillGroups = [
  {
    title: { id: 'Frontend', en: 'Frontend', ja: 'フロントエンド', zh: '前端' },
    items: { id: ['React', 'JavaScript', 'TypeScript', 'Tailwind CSS', 'HTML & CSS'], en: ['React', 'JavaScript', 'TypeScript', 'Tailwind CSS', 'HTML & CSS'], ja: ['React', 'JavaScript', 'TypeScript', 'Tailwind CSS', 'HTML & CSS'], zh: ['React', 'JavaScript', 'TypeScript', 'Tailwind CSS', 'HTML & CSS'] },
  },
  {
    title: { id: 'Tooling', en: 'Tooling', ja: '開発ツール', zh: '工具' },
    items: { id: ['Vite', 'Git', 'Figma', 'npm'], en: ['Vite', 'Git', 'Figma', 'npm'], ja: ['Vite', 'Git', 'Figma', 'npm'], zh: ['Vite', 'Git', 'Figma', 'npm'] },
  },
  {
    title: { id: 'Lainnya', en: 'Other', ja: 'その他', zh: '其他' },
    items: {
      id: ['Responsive Design', 'UI/UX Dasar', 'REST API'],
      en: ['Responsive Design', 'Basic UI/UX', 'REST API'],
      ja: ['レスポンシブデザイン', 'UI/UX基礎', 'REST API'],
      zh: ['响应式设计', 'UI/UX 基础', 'REST API'],
    },
  },
]

// Data proyek — tambahkan atau hapus objek sesuai kebutuhan ------
export const projects = [
  {
    id: 1,
    image: `${import.meta.env.BASE_URL}images/project-1.svg`, // 👉 GANTI: gambar di folder public/images/
    technologies: ['React', 'Tailwind CSS', 'Vite'],
    demo: 'https://example.com', // 👉 GANTI: tautan demo
    source: 'https://github.com/username-placeholder', // 👉 GANTI: tautan kode
    title: {
      id: 'Toko Online Minimalis',
      en: 'Minimalist Online Store',
      ja: 'ミニマルなオンラインストア',
      zh: '极简在线商店',
    },
    description: {
      id: 'Etalase produk dengan filter kategori, keranjang sederhana, dan tampilan yang nyaman di layar kecil. Studi kasus placeholder untuk portofolio.',
      en: 'An online storefront with category filters, a simple cart, and a layout that works well on small screens. A placeholder case study for this portfolio.',
      ja: 'カテゴリー絞り込み、シンプルなカート、小さな画面でも使いやすいレイアウトを備えたオンラインストア。ポートフォリオ用のサンプルケーススタディです。',
      zh: '带有分类筛选和简易购物车的在线商店，在小屏幕上也能保持舒适的浏览体验。这是用于作品集的占位案例。',
    },
  },
  {
    id: 2,
    image: `${import.meta.env.BASE_URL}images/project-2.svg`,
    technologies: ['React', 'Recharts', 'CSS'],
    demo: 'https://example.com',
    source: 'https://github.com/username-placeholder',
    title: {
      id: 'Dashboard Analytics',
      en: 'Analytics Dashboard',
      ja: '分析ダッシュボード',
      zh: '数据分析仪表盘',
    },
    description: {
      id: 'Dashboard untuk memantau metrik utama dengan grafik ringan dan layout yang mudah dipindai. Cocok untuk menunjukkan skill data visual Anda.',
      en: 'A dashboard for tracking key metrics with lightweight charts and an easy-to-scan layout. A good place to show your data visualization skills.',
      ja: '主要な指標を軽量なグラフで確認できるダッシュボード。データ可視化のスキルを伝えるのに適したサンプルです。',
      zh: '用于跟踪关键指标的数据仪表盘，配有轻量图表和便于快速浏览的布局。适合用来展示你的数据可视化能力。',
    },
  },
  {
    id: 3,
    image: `${import.meta.env.BASE_URL}images/project-3.svg`,
    technologies: ['React', 'Tailwind CSS', 'Figma'],
    demo: 'https://example.com',
    source: 'https://github.com/username-placeholder',
    title: {
      id: 'Landing Page Startup',
      en: 'Startup Landing Page',
      ja: 'スタートアップのランディングページ',
      zh: '初创公司落地页',
    },
    description: {
      id: 'Halaman pemasaran satu halaman dengan hero, fitur, testimoni, dan formulir kontak. Contoh lain yang bisa Anda ganti dengan karya nyata.',
      en: 'A one-page marketing site with a hero, features, testimonials, and a contact form. Another example you can swap for real work.',
      ja: 'ヒーロー、機能紹介、お客様の声、お問い合わせフォームを備えた1ページのマーケティングサイト。実際の制作物に差し替えられるサンプルです。',
      zh: '包含首屏、功能亮点、客户评价和联系表单的单页营销网站。这是另一个可以替换为你真实作品的示例。',
    },
  },
]

// Semua teks antarmuka & konten per bahasa -----------------------
export const content = {
  id: {
    meta: {
      title: 'AFU — Portofolio',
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
      note: 'Biasanya saya membalas dalam 1–2 hari kerja. Jangan ragu untuk menyapa.',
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
      title: 'AFU — Portofolio',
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
      note: 'Biasane aku mangsuli ing 1–2 dina kerja. Aja ragu kanggo nyapa.',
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
      title: 'AFU — Portfolio',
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
      note: 'I usually reply within 1–2 business days. Feel free to say hello.',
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
      title: 'AFU — ポートフォリオ',
      description:
        'フロントエンド開発者、AFUのポートフォリオ。作品、スキル、お問い合わせ方法。',
    },
    nav: {
      main: 'メインナビゲーション',
      beranda: 'ホーム',
      tentang: '自己紹介',
      proyek: 'プロジェクト',
      hobby: '趣味',
      materi: '教材',
      mikrotik: 'MikroTik',
      bahasa: '言語',
      jepang: '日本語',
      mandarin: '中国語',
      korea: '韓国語',
      lainnya: 'その他',
      kontak: 'お問い合わせ',
      talk: 'お話ししましょう',
      openMenu: 'メニューを開く',
      closeMenu: 'メニューを閉じる',
      clock: '現在時刻',
    },
    language: {
      label: '言語',
      open: '言語を選択',
    },
    hero: {
      greeting: 'こんにちは、',
      role: 'フロントエンドエンジニア',
      availability: '新しいプロジェクトを受付中',
      description:
        '私はクリーンで高速、使いやすいWebインターフェースを制作しています。複雑なものをシンプルな体験に変えることが好きです。',
      ctaProjects: 'プロジェクトを見る',
      ctaContact: 'お問い合わせ',
      scroll: 'スクロール',
    },
    about: {
      label: '自己紹介',
      heading: '私について',
      description: '簡単な自己紹介、スキル、そして得意なことです。',
      location: 'インドネシア・東ジャワ州ブリタール',
      photoAlt: 'AFUのプロフィール写真',
      paragraphs: [
        'こんにちは。私は開発者であり、ネットワークエンジニアでもあります。ネットワーク、読みやすいタイポグラフィ、自然な操作感といった細部にこだわっています。',
        '普段は企業のNOC（ネットワークオペレーションセンター）で社員として働き、ネットワークを監視して安定稼働を支えています。仕事以外ではUIデザインを学び、フロントエンド、特に見やすく読みやすく使いやすい画面づくりについてのメモを書いています。',
        'ネットワークエンジニアの正確さとデザインへの感性、この二つの世界を組み合わせるのが好きです。ディスカッションやコラボレーションにご興味があれば、お気軽にご連絡ください。',
      ],
    },
    projects: {
      label: 'プロジェクト',
      heading: 'これまでに作ったもの',
      description:
        'これはサンプルのプロジェクトです。タイトル、画像、技術、リンクは src/data/portfolio.js で変更できます。',
      demo: 'デモを見る',
      source: 'ソースコード',
      imageAltPrefix: 'プロジェクトのイラスト',
    },
    hobby: {
      label: '趣味',
      heading: '好きなこと',
      description: '仕事以外で好奇心を持ち続け、学びにつながる活動です。',
      galleryLabel: '活動ギャラリー',
      galleryHint: '写真は自動で切り替わります',
      photoAlt: '活動写真',
      photoTitle: 'ハイキングの思い出',
      photoMeta: '旅と登山の記録。',
      photoOpen: '写真を見る',
      scrollHint: 'スワイプしてすべての写真を見る。',
      filterLabel: 'メディアを絞り込む',
      filterAll: 'すべて',
      filterPhoto: '写真',
      prevPhoto: '前の写真',
      nextPhoto: '次の写真',
      pauseSlideshow: 'スライドショーを一時停止',
      playSlideshow: 'スライドショーを再開',
      highlightsLabel: 'Instagram ハイライト',
      highlightsHint: '旅と日常のストーリー。',
      highlightsOpen: 'Instagram でハイライトを開く',
      highlightsAll: 'Instagram ですべて見る',
      tiktokLabel: 'TikTok',
      tiktokHint: '旅の動画と登山の裏側。',
      tiktokOpen: 'TikTok で動画を見る',
      tiktokAll: 'TikTok を開く',
      tiktokViews: '回再生',
      socialLabel: 'Instagram & TikTok',
      socialHint: 'ハイライトと旅の動画。',
      socialOpen: 'SNS で開く',
    },
    materi: {
      label: '教材',
      heading: 'ノートと学習教材',
      description:
        '学びながらまとめたノートです。下のカテゴリ、または「教材」メニューから選べます。',
      soon: '準備中',
      groups: [
        {
          key: 'mikrotik',
          title: 'MikroTik',
          description: 'RouterOSの基礎から日々のネットワーク設定まで。',
          items: [
            {
              title: 'MTCNA 完全ガイド',
              description:
                'ネットワーク基礎、RouterOS、DHCP、ルーティング、無線、ファイアウォール、QoS、トンネル、練習問題を収録した完全ガイド。',
              url: `${import.meta.env.BASE_URL}images/materi-mtcna.html`,
              newTab: true,
            },
            {
              title: 'RouterOSの基礎',
              description:
                'WinBox、IPアドレス、DHCP、基本的なルーティングを学びます。',
            },
            {
              title: 'VLANとブリッジ',
              description: 'VLANでネットワークを分け、ブリッジで接続します。',
            },
            {
              title: 'ファイアウォールとNAT',
              description:
                'RouterOSでフィルタ、NAT、基本的なセキュリティを設定します。',
            },
          ],
        },
        {
          key: 'bahasa',
          title: '言語',
          description: '基礎から会話まで、外国語学習のノート。',
          items: [
            {
              title: '日本語',
              description: 'ひらがな、カタカナ、語彙、基本文法。',
              url: '#/bahasa/jepang',
            },
            {
              title: '中国語',
              description: 'ピンイン、四声、よく使う漢字。',
              url: '#/bahasa/mandarin',
            },
            {
              title: '韓国語',
              description: 'ハングル、パッチム、日常会話のフレーズ。',
              url: '#/bahasa/korea',
            },
          ],
        },
        {
          key: 'lainnya',
          title: 'その他',
          description: '仕事のメモ、学習リソース、自由なテーマ。',
          items: [
            {
              title: 'NOCキャリアのヒント',
              description:
                'ネットワークオペレーションセンターで働いて得た経験と学び。',
            },
            {
              title: '学習リソース',
              description:
                'ネットワークとフロントエンドを学ぶためのサイト、動画、書籍。',
            },
            {
              title: 'UIデザインのメモ',
              description:
                '個人プロジェクトで使っているレイアウト、配色、タイポグラフィの原則。',
            },
          ],
        },
      ],
    },
    materiPage: {
      breadcrumb: '教材 / 言語',
      back: '教材に戻る',
      topicsTitle: '学ぶこと',
      phrasesTitle: '基本フレーズ',
      phraseLabel: 'フレーズ',
      readingLabel: '読み方',
      meaningLabel: '意味',
      tipsTitle: '学習のコツ',
      tips: [
        '毎日少しずつ練習するほうが、週に一度まとめて学ぶより効果的です。',
        '例文を声に出して読むと、発音と文型が早く身につきます。',
        '単語カードや短いノートで、定期的に復習しましょう。',
      ],
      resourcesTitle: '学習リソース',
      otherLanguages: 'ほかの言語教材',
      materialLabel: '教材一覧',
      materialTitle: 'もっと深く学ぶ',
      materialIntro:
        '学習ノートと資料リポジトリからまとめた語彙、文法、会話、読解です。',
      sourceLabel: 'データ元を見る',
      tabs: {
        vocab: '語彙',
        grammar: '文法',
        conversation: '会話',
        reading: '読解',
      },
      vocabTitle: '語彙',
      vocabDescription:
        'カテゴリを選ぶか、単語を検索してください。各カードに表記・読み方・意味を載せています。',
      searchPlaceholder: '単語・読み方・意味を検索...',
      allCategories: 'すべて',
      searchResults: '検索結果',
      listen: '聞く',
      speechHint: 'カードまたはスピーカーアイコンをクリックすると発音を再生します。',
      wordUnit: '語',
      showMore: 'もっと見る',
      noResults: '該当する語彙がありません。',
      sourceNote:
        '語彙の意味は資料に合わせてインドネシア語で記載しています。データは Fuadarben リポジトリから取得しました。',
      grammarTitle: '文法',
      grammarDescription:
        '日常会話で使う助詞、助数詞、文型、慣用句をまとめました。',
      particlesTitle: '助詞',
      measureTitle: '助数詞',
      patternsTitle: '文型',
      idiomsTitle: '慣用句・表現',
      levelBasic: '基礎',
      levelAdvanced: '応用',
      dialogsTitle: '会話例',
      dialogsDescription:
        '読解・リスニング・音読の練習に使える短い会話です。',
      situationalTitle: '場面別フレーズ',
      situationalDescription:
        '空港、ホテル、レストラン、買い物、緊急時に使える実用表現です。',
      readingsTitle: '読解',
      readingsDescription:
        '新しい語彙を増やしながら読解力を鍛える短い文章です。',
      loading: '教材を読み込み中...',
      loadError: '教材を読み込めませんでした。ページを再読み込みしてください。',
      notFound: '教材ページが見つかりません。',
    },
    contact: {
      label: 'お問い合わせ',
      heading: 'お話ししましょう',
      description:
        'ご質問やプロジェクトのアイデアがありますか？下のリンクからメッセージを送ってください。',
      emailLabel: 'メール',
      linkedinLabel: 'LinkedIn',
      githubLabel: 'GitHub',
      tiktokLabel: 'TikTok',
      linkedinValue: 'Fuadarben',
      githubValue: 'Fuadarben',
      tiktokValue: '@fuad6175',
      mapLabel: '場所',
      mapOpen: 'Google マップで開く',
      note: '通常1〜2営業日以内に返信します。この文章もプレースホルダーなので、自由に変更してください。',
      form: {
        name: 'お名前',
        namePlaceholder: 'お名前を入力',
        email: 'メールアドレス',
        emailPlaceholder: 'name@example.com',
        message: 'メッセージ',
        messagePlaceholder: 'プロジェクトやご質問について教えてください...',
        submit: '送信する',
        sending: '送信中...',
        deliveryNote: 'メッセージは私のメールに直接送信されます。',
        success: 'ありがとうございます！メッセージを送信しました。',
        error: '申し訳ありません。メッセージを送信できませんでした。もう一度お試しいただくか、直接メールしてください。',
      },
    },
    footer: {
      madeWith: 'ReactとTailwind CSSで作成。',
      backToTop: 'トップへ戻る',
      visits: '回の訪問',
      location: '{place} から',
    },
  },

  zh: {
    meta: {
      title: 'AFU — 作品集',
      description: 'AFU 的个人作品集，前端开发者。作品、技能以及联系方式。',
    },
    nav: {
      main: '主导航',
      beranda: '首页',
      tentang: '关于',
      proyek: '项目',
      hobby: '爱好',
      materi: '资料',
      mikrotik: 'MikroTik',
      bahasa: '语言',
      jepang: '日语',
      mandarin: '中文',
      korea: '韩语',
      lainnya: '其他',
      kontak: '联系',
      talk: '聊聊吧',
      openMenu: '打开菜单',
      closeMenu: '关闭菜单',
      clock: '当前时间',
    },
    language: {
      label: '语言',
      open: '选择语言',
    },
    hero: {
      greeting: '你好，我是',
      role: '前端开发者',
      availability: '可承接新项目',
      description:
        '我专注于打造简洁、快速且易用的网页界面。喜欢把复杂的问题转化为简单的体验。',
      ctaProjects: '查看项目',
      ctaContact: '联系我',
      scroll: '滚动',
    },
    about: {
      label: '关于我',
      heading: '简单介绍一下自己',
      description: '简短介绍、我的技能，以及我喜欢做的事。',
      location: '印度尼西亚，东爪哇省，勿里达',
      photoAlt: 'AFU 的个人照片',
      paragraphs: [
        '你好！我是一名开发者，同时也是一名网络工程师，注重细节：网络、舒适的排版，以及自然的交互体验。',
        '日常我在一家公司的 NOC（网络运营中心）工作，负责监控并保障网络稳定运行。工作之余，我喜欢研究界面设计，并记录前端相关的心得，尤其是如何打造整洁、易读、易用的界面。',
        '我喜欢把这两个世界结合起来：网络工程师的严谨与对设计的敏感。如果你有兴趣交流或合作，欢迎联系我。',
      ],
    },
    projects: {
      label: '项目',
      heading: '我做过的一些作品',
      description:
        '这些是占位项目。请在 src/data/portfolio.js 中替换标题、图片、技术栈和链接。',
      demo: '在线演示',
      source: '源代码',
      imageAltPrefix: '项目插图',
    },
    hobby: {
      label: '爱好',
      heading: '我喜欢的事',
      description: '工作之外让我保持好奇、不断学习的活动。',
      galleryLabel: '活动相册',
      galleryHint: '照片自动切换',
      photoAlt: '活动照片',
      photoTitle: '徒步瞬间',
      photoMeta: '旅行与登山记录。',
      photoOpen: '查看照片',
      scrollHint: '滑动查看所有照片。',
      filterLabel: '筛选媒体',
      filterAll: '全部',
      filterPhoto: '照片',
      prevPhoto: '上一张照片',
      nextPhoto: '下一张照片',
      pauseSlideshow: '暂停幻灯片',
      playSlideshow: '继续幻灯片',
      highlightsLabel: 'Instagram 精选',
      highlightsHint: '我的旅行与日常故事。',
      highlightsOpen: '在 Instagram 打开精选',
      highlightsAll: '在 Instagram 查看全部',
      tiktokLabel: 'TikTok',
      tiktokHint: '旅途视频与登山幕后。',
      tiktokOpen: '在 TikTok 观看视频',
      tiktokAll: '打开 TikTok',
      tiktokViews: '次观看',
      socialLabel: 'Instagram & TikTok',
      socialHint: '精选与旅行视频。',
      socialOpen: '在社交媒体打开',
    },
    materi: {
      label: '资料',
      heading: '笔记与学习资料',
      description:
        '我在学习过程中整理的笔记。可从下方分类或“资料”菜单中选择。',
      soon: '即将推出',
      groups: [
        {
          key: 'mikrotik',
          title: 'MikroTik',
          description: '从 RouterOS 基础到日常网络配置。',
          items: [
            {
              title: 'MTCNA 完整指南',
              description:
                '收录网络基础、RouterOS、DHCP、路由、无线、防火墙、QoS、隧道和练习题的完整学习指南。',
              url: `${import.meta.env.BASE_URL}images/materi-mtcna.html`,
              newTab: true,
            },
            {
              title: 'RouterOS 基础',
              description: '认识 WinBox、IP 地址、DHCP 和基础路由。',
            },
            {
              title: 'VLAN 与网桥',
              description: '用 VLAN 划分网络，并通过网桥连接。',
            },
            {
              title: '防火墙与 NAT',
              description: '在 RouterOS 上设置过滤、NAT 和基础安全。',
            },
          ],
        },
        {
          key: 'bahasa',
          title: '语言',
          description: '从基础到会话的外语学习笔记。',
          items: [
            {
              title: '日语',
              description: '平假名、片假名、词汇和基础语法。',
              url: '#/bahasa/jepang',
            },
            {
              title: '中文',
              description: '拼音、四声和常用汉字。',
              url: '#/bahasa/mandarin',
            },
            {
              title: '韩语',
              description: '韩文字母、收音和日常会话短语。',
              url: '#/bahasa/korea',
            },
          ],
        },
        {
          key: 'lainnya',
          title: '其他',
          description: '工作笔记、学习资源和自由话题。',
          items: [
            {
              title: 'NOC 职业建议',
              description: '在网络运营中心工作的经验与收获。',
            },
            {
              title: '学习资源',
              description: '学习网络和前端的网站、视频与书籍。',
            },
            {
              title: 'UI 设计笔记',
              description: '我在个人项目中使用的布局、配色和排版原则。',
            },
          ],
        },
      ],
    },
    materiPage: {
      breadcrumb: '资料 / 语言',
      back: '返回资料',
      topicsTitle: '学习内容',
      phrasesTitle: '基础短语',
      phraseLabel: '短语',
      readingLabel: '读音',
      meaningLabel: '含义',
      tipsTitle: '学习建议',
      tips: [
        '每天少量练习，比每周一次长时间学习更有效。',
        '大声朗读例句，发音和句型会记得更快。',
        '定期复习旧内容，例如使用单词卡或简短笔记。',
      ],
      resourcesTitle: '学习资源',
      otherLanguages: '其他语言资料',
      materialLabel: '完整资料',
      materialTitle: '深入学习',
      materialIntro: '从学习笔记和资料仓库整理的词汇、语法、会话与阅读。',
      sourceLabel: '查看数据来源',
      tabs: {
        vocab: '词汇',
        grammar: '语法',
        conversation: '会话',
        reading: '阅读',
      },
      vocabTitle: '词汇',
      vocabDescription: '选择分类或搜索单词。每张卡片包含原文、读音和含义。',
      searchPlaceholder: '搜索单词、读音或含义...',
      allCategories: '全部',
      searchResults: '搜索结果',
      listen: '朗读',
      speechHint: '点击卡片或扬声器图标即可收听发音。',
      wordUnit: '个词',
      showMore: '显示更多',
      noResults: '没有匹配的词汇。',
      sourceNote: '词汇含义按资料来源使用印尼语。数据来自 Fuadarben 仓库。',
      grammarTitle: '语法',
      grammarDescription: '日常会话中常用的助词、量词、句型和惯用语。',
      particlesTitle: '助词',
      measureTitle: '量词',
      patternsTitle: '句型',
      idiomsTitle: '惯用语与表达',
      levelBasic: '基础',
      levelAdvanced: '进阶',
      dialogsTitle: '对话示例',
      dialogsDescription: '适合阅读、听力和跟读练习的简短对话。',
      situationalTitle: '情景短语',
      situationalDescription: '机场、酒店、餐厅、购物和紧急情况下常用的实用表达。',
      readingsTitle: '阅读',
      readingsDescription: '用于练习理解并积累新词汇的短篇分级文本。',
      loading: '正在加载资料...',
      loadError: '资料加载失败，请刷新页面重试。',
      notFound: '未找到资料页面。',
    },
    contact: {
      label: '联系',
      heading: '我们聊聊吧',
      description: '有疑问或项目想法？给我留言，或通过下方链接联系我。',
      emailLabel: '邮箱',
      linkedinLabel: 'LinkedIn',
      githubLabel: 'GitHub',
      tiktokLabel: 'TikTok',
      linkedinValue: 'Fuadarben',
      githubValue: 'Fuadarben',
      tiktokValue: '@fuad6175',
      mapLabel: '位置',
      mapOpen: '在谷歌地图中打开',
      note: '我通常会在 1–2 个工作日内回复。这段文字同样是占位内容，欢迎自行调整。',
      form: {
        name: '姓名',
        namePlaceholder: '你的姓名',
        email: '邮箱',
        emailPlaceholder: 'name@email.com',
        message: '留言',
        messagePlaceholder: '简单介绍一下你的项目或问题...',
        submit: '发送消息',
        sending: '发送中...',
        deliveryNote: '消息将直接发送到我的邮箱。',
        success: '谢谢！你的消息已发送。',
        error: '抱歉，消息发送失败。请重试或直接给我发邮件。',
      },
    },
    footer: {
      madeWith: '使用 React 和 Tailwind CSS 构建。',
      backToTop: '返回顶部',
      visits: '次访问',
      location: '来自 {place}',
    },
  },
}

// Halaman materi per bahasa (rute: #/bahasa/<slug>) -----------------
export const languagePages = [
  {
    slug: 'jepang',
    code: 'JA',
    badge: 'JLPT N5 – N4',
    glyph: 'あ',
    title: { id: 'Bahasa Jepang', en: 'Japanese', ja: '日本語', zh: '日语', jv: 'Basa Jepang' },
    intro: {
      id: 'Mulai dari hiragana dan katakana, lalu membangun kosakata serta tata bahasa dasar. Halaman ini merangkum catatan belajar saya.',
      en: 'Start with hiragana and katakana, then build vocabulary and basic grammar. This page gathers the notes from my own study.',
      ja: 'ひらがなとカタカナから始めて、語彙と基本文法を身につけます。このページは私の学習ノートをまとめたものです。',
      zh: '从平假名和片假名开始，逐步积累词汇和基础语法。本页整理了我的学习笔记。',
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
      ja: ['ひらがな・カタカナ', '日常語彙', '助詞と文型', 'N5の基本漢字'],
      zh: ['平假名与片假名', '日常词汇', '助词与句型', 'N5 基础汉字'],
      jv: ['Hiragana & katakana', 'Kosakata saben dina', 'Partikel & pola ukara', 'Kanji dhasar N5'],
    },
    phrases: [
      {
        text: 'こんにちは',
        reading: 'Konnichiwa',
        meaning: { id: 'Halo', en: 'Hello', ja: 'こんにちは', zh: '你好' },
      },
      {
        text: 'ありがとうございます',
        reading: 'Arigatō gozaimasu',
        meaning: {
          id: 'Terima kasih',
          en: 'Thank you',
          ja: 'ありがとうございます',
          zh: '谢谢',
        },
      },
      {
        text: 'おはようございます',
        reading: 'Ohayō gozaimasu',
        meaning: {
          id: 'Selamat pagi',
          en: 'Good morning',
          ja: 'おはようございます',
          zh: '早上好',
        },
      },
      {
        text: 'すみません',
        reading: 'Sumimasen',
        meaning: {
          id: 'Permisi / maaf',
          en: 'Excuse me / sorry',
          ja: 'すみません',
          zh: '不好意思',
        },
      },
      {
        text: 'はじめまして',
        reading: 'Hajimemashite',
        meaning: {
          id: 'Senang berkenalan',
          en: 'Nice to meet you',
          ja: 'はじめまして',
          zh: '很高兴认识你',
        },
      },
      {
        text: 'お元気ですか',
        reading: 'O-genki desu ka',
        meaning: {
          id: 'Apa kabar?',
          en: 'How are you?',
          ja: 'お元気ですか',
          zh: '你好吗？',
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
    badge: 'HSK 1 – 2',
    glyph: '你',
    title: { id: 'Bahasa Mandarin', en: 'Mandarin', ja: '中国語', zh: '中文', jv: 'Basa Mandarin' },
    intro: {
      id: 'Dimulai dari pinyin dan nada, lalu mengenal hanzi serta pola kalimat yang paling sering dipakai.',
      en: 'Start with pinyin and tones, then get to know the most common hanzi and sentence patterns.',
      ja: 'ピンインと声調から始め、よく使う漢字と文型を学びます。',
      zh: '从拼音和声调开始，再认识最常用的汉字和句型。',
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
      ja: ['ピンインと四声', '基本の漢字', '日常語彙', '簡単な文型'],
      zh: ['拼音与四声', '基础汉字', '日常词汇', '简单句型'],
      jv: ['Pinyin & papat nada', 'Hanzi dhasar', 'Kosakata saben dina', 'Pola ukara prasaja'],
    },
    phrases: [
      {
        text: '你好',
        reading: 'nǐ hǎo',
        meaning: { id: 'Halo', en: 'Hello', ja: 'こんにちは', zh: '你好' },
      },
      {
        text: '谢谢',
        reading: 'xièxie',
        meaning: {
          id: 'Terima kasih',
          en: 'Thank you',
          ja: 'ありがとう',
          zh: '谢谢',
        },
      },
      {
        text: '早上好',
        reading: 'zǎoshang hǎo',
        meaning: {
          id: 'Selamat pagi',
          en: 'Good morning',
          ja: 'おはようございます',
          zh: '早上好',
        },
      },
      {
        text: '对不起',
        reading: 'duìbuqǐ',
        meaning: {
          id: 'Maaf',
          en: 'Sorry',
          ja: 'ごめんなさい',
          zh: '对不起',
        },
      },
      {
        text: '很高兴认识你',
        reading: 'hěn gāoxìng rènshi nǐ',
        meaning: {
          id: 'Senang berkenalan',
          en: 'Nice to meet you',
          ja: 'はじめまして',
          zh: '很高兴认识你',
        },
      },
      {
        text: '你好吗？',
        reading: 'nǐ hǎo ma?',
        meaning: {
          id: 'Apa kabar?',
          en: 'How are you?',
          ja: '元気ですか？',
          zh: '你好吗？',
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
    glyph: '한',
    title: { id: 'Bahasa Korea', en: 'Korean', ja: '韓国語', zh: '韩语', jv: 'Basa Korea' },
    intro: {
      id: 'Belajar Hangul dari nol, memahami batchim, lalu berlatih kosakata dan kalimat sehari-hari.',
      en: 'Learn Hangul from scratch, understand batchim, then practise everyday vocabulary and sentences.',
      ja: 'ハングルをゼロから学び、パッチムを理解して、日常の語彙と文を練習します。',
      zh: '从零开始学习韩文字母，理解收音，再练习日常词汇和句子。',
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
      ja: ['ハングルと発音', 'パッチム', '日常語彙', '基本文型'],
      zh: ['韩文字母与发音', '收音（Batchim）', '日常词汇', '基础句型'],
      jv: ['Hangul & pelafalan', 'Batchim', 'Kosakata saben dina', 'Pola ukara dhasar'],
    },
    phrases: [
      {
        text: '안녕하세요',
        reading: 'annyeonghaseyo',
        meaning: { id: 'Halo', en: 'Hello', ja: 'こんにちは', zh: '你好' },
      },
      {
        text: '감사합니다',
        reading: 'gamsahamnida',
        meaning: {
          id: 'Terima kasih',
          en: 'Thank you',
          ja: 'ありがとうございます',
          zh: '谢谢',
        },
      },
      {
        text: '좋은 아침입니다',
        reading: 'joeun achimimnida',
        meaning: {
          id: 'Selamat pagi',
          en: 'Good morning',
          ja: 'おはようございます',
          zh: '早上好',
        },
      },
      {
        text: '죄송합니다',
        reading: 'joesonghamnida',
        meaning: {
          id: 'Maaf',
          en: 'Sorry',
          ja: 'すみません',
          zh: '对不起',
        },
      },
      {
        text: '만나서 반갑습니다',
        reading: 'mannaseo bangapseumnida',
        meaning: {
          id: 'Senang berkenalan',
          en: 'Nice to meet you',
          ja: 'はじめまして',
          zh: '很高兴认识你',
        },
      },
      {
        text: '어떻게 지내세요?',
        reading: 'eotteoke jinaeseyo?',
        meaning: {
          id: 'Apa kabar?',
          en: 'How are you?',
          ja: '元気ですか？',
          zh: '你好吗？',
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
