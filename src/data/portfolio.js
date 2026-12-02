/**
 * ============================================================
 * FILE KONTEN PUSAT (4 BAHASA: ID / EN / JP / ZH)
 * ============================================================
 * Semua teks website ada di file ini.
 *
 * Cara mengubah teks:
 * - Teks biasa: tulis langsung, mis. name: 'AFU'
 * - Teks yang berbeda per bahasa: isi keempat kunci `id`, `en`, `ja`, `zh`
 *   (contoh: title: { id: '...', en: '...', ja: '...', zh: '...' })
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
]

export const defaultLanguage = 'id'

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
      { key: 'bahasa', href: '#materi-bahasa' },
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
  photo: '/images/fuad.jpeg', // Foto profil di public/images/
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
    image: '/images/project-1.svg', // 👉 GANTI: gambar di folder public/images/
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
    image: '/images/project-2.svg',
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
    image: '/images/project-3.svg',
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
      lainnya: 'Lain-lain',
      kontak: 'Kontak',
      talk: 'Mari bicara',
      openMenu: 'Buka menu',
      closeMenu: 'Tutup menu',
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
      items: [
        {
          title: 'Jaringan & Homelab',
          description:
            'Merakit lab kecil di rumah, mencoba konfigurasi router, VLAN, dan memantau lalu lintas jaringan.',
        },
        {
          title: 'Desain Antarmuka',
          description:
            'Mengumpulkan referensi layout, tipografi, dan warna, lalu mengubahnya menjadi tampilan yang rapi.',
        },
        {
          title: 'Menulis Catatan',
          description:
            'Mencatat pelajaran seputar jaringan dan frontend agar lebih mudah dipahami dan dibagikan.',
        },
      ],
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
          description: 'Istilah teknis dan latihan menulis yang jelas.',
          items: [
            {
              title: 'Istilah Teknis IT',
              description:
                'Kumpulan istilah jaringan dan pemrograman beserta artinya.',
            },
            {
              title: 'Tata Bahasa Praktis',
              description:
                'Catatan grammar yang sering dipakai saat menulis email dan dokumentasi.',
            },
            {
              title: 'Latihan Menulis',
              description:
                'Contoh kalimat dan latihan singkat untuk menulis teknis.',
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
    contact: {
      label: 'Kontak',
      heading: 'Mari kita bicara',
      description:
        'Punya pertanyaan atau ide proyek? Kirim pesan atau hubungi saya lewat tautan di bawah.',
      emailLabel: 'Email',
      linkedinLabel: 'LinkedIn',
      githubLabel: 'GitHub',
      linkedinValue: 'Fuadarben',
      githubValue: 'Fuadarben',
      mapLabel: 'Lokasi',
      mapOpen: 'Buka di Google Maps',
      note: 'Biasanya saya membalas dalam 1–2 hari kerja. Teks di sini juga placeholder, silakan sesuaikan.',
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
    footer: {
      madeWith: 'Dibuat dengan React & Tailwind CSS.',
      backToTop: 'Kembali ke atas',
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
      lainnya: 'Others',
      kontak: 'Contact',
      talk: "Let's talk",
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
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
      items: [
        {
          title: 'Networking & Homelab',
          description:
            'Building a small home lab, experimenting with router configuration, VLANs, and monitoring network traffic.',
        },
        {
          title: 'Interface Design',
          description:
            'Collecting references for layout, typography, and color, then turning them into clean interfaces.',
        },
        {
          title: 'Writing Notes',
          description:
            'Writing down lessons about networking and frontend so they are easier to understand and share.',
        },
      ],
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
          description: 'Technical terms and clear writing practice.',
          items: [
            {
              title: 'IT Technical Terms',
              description:
                'A collection of networking and programming terms with their meanings.',
            },
            {
              title: 'Practical Grammar',
              description:
                'Grammar notes I often use when writing emails and documentation.',
            },
            {
              title: 'Writing Practice',
              description:
                'Example sentences and short exercises for technical writing.',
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
    contact: {
      label: 'Contact',
      heading: "Let's talk",
      description:
        'Have a question or a project idea? Send me a message or reach out through the links below.',
      emailLabel: 'Email',
      linkedinLabel: 'LinkedIn',
      githubLabel: 'GitHub',
      linkedinValue: 'Fuadarben',
      githubValue: 'Fuadarben',
      mapLabel: 'Location',
      mapOpen: 'Open in Google Maps',
      note: 'I usually reply within 1–2 business days. This text is a placeholder too — feel free to adjust it.',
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
      lainnya: 'その他',
      kontak: 'お問い合わせ',
      talk: 'お話ししましょう',
      openMenu: 'メニューを開く',
      closeMenu: 'メニューを閉じる',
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
      items: [
        {
          title: 'ネットワークとホームラボ',
          description:
            '自宅に小さなラボを作り、ルーター設定やVLAN、通信の監視を試しています。',
        },
        {
          title: 'UIデザイン',
          description:
            'レイアウト、タイポグラフィ、配色の参考を集め、整った画面に落とし込むのが好きです。',
        },
        {
          title: 'ノートを書く',
          description:
            'ネットワークやフロントエンドで学んだことを、わかりやすく共有できるよう記録しています。',
        },
      ],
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
          description: '技術用語と、わかりやすい文章の練習。',
          items: [
            {
              title: 'IT技術用語',
              description: 'ネットワークとプログラミングの用語と意味をまとめます。',
            },
            {
              title: '実践的な文法',
              description:
                'メールやドキュメントを書くときによく使う文法のメモ。',
            },
            {
              title: 'ライティング練習',
              description: '技術文書を書くための例文と短い練習。',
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
    contact: {
      label: 'お問い合わせ',
      heading: 'お話ししましょう',
      description:
        'ご質問やプロジェクトのアイデアがありますか？下のリンクからメッセージを送ってください。',
      emailLabel: 'メール',
      linkedinLabel: 'LinkedIn',
      githubLabel: 'GitHub',
      linkedinValue: 'Fuadarben',
      githubValue: 'Fuadarben',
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
      lainnya: '其他',
      kontak: '联系',
      talk: '聊聊吧',
      openMenu: '打开菜单',
      closeMenu: '关闭菜单',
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
      items: [
        {
          title: '网络与家庭实验室',
          description:
            '在家里搭建小型实验室，尝试路由器配置、VLAN，并监控网络流量。',
        },
        {
          title: '界面设计',
          description:
            '收集布局、排版和配色的参考，再把它们变成整洁的界面。',
        },
        {
          title: '写笔记',
          description:
            '记录网络和前端方面的学习心得，让知识更容易理解和分享。',
        },
      ],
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
          description: '技术术语与清晰的写作练习。',
          items: [
            {
              title: 'IT 技术术语',
              description: '网络与编程术语及其含义的整理。',
            },
            {
              title: '实用语法',
              description: '写邮件和文档时常用的语法笔记。',
            },
            {
              title: '写作练习',
              description: '用于技术写作的例句和简短练习。',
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
    contact: {
      label: '联系',
      heading: '我们聊聊吧',
      description: '有疑问或项目想法？给我留言，或通过下方链接联系我。',
      emailLabel: '邮箱',
      linkedinLabel: 'LinkedIn',
      githubLabel: 'GitHub',
      linkedinValue: 'Fuadarben',
      githubValue: 'Fuadarben',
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
    },
  },
}
