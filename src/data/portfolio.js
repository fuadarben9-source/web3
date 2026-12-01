/**
 * ============================================================
 * FILE KONTEN PUSAT (3 BAHASA: ID / EN / JP)
 * ============================================================
 * Semua teks website ada di file ini.
 *
 * Cara mengubah teks:
 * - Teks biasa: tulis langsung, mis. name: 'AFU'
 * - Teks yang berbeda per bahasa: isi ketiga kunci `id`, `en`, `ja`
 *   (contoh: title: { id: '...', en: '...', ja: '...' })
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
]

export const defaultLanguage = 'id'

// Menu navbar: `key` dipakai untuk mengambil terjemahan nav.<key>
export const navItems = [
  { key: 'beranda', href: '#beranda' },
  { key: 'tentang', href: '#tentang' },
  { key: 'proyek', href: '#proyek' },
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
  email: 'namaanda@email.com', // 👉 GANTI: email Anda
  linkedin: 'https://www.linkedin.com/in/username-placeholder', // 👉 GANTI
  github: 'https://github.com/username-placeholder', // 👉 GANTI
  photo: '/images/profile-afu.svg', // 👉 GANTI: letakkan foto di public/images/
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
      },
    },
    {
      value: '12+',
      label: {
        id: 'Proyek selesai',
        en: 'Projects completed',
        ja: '完了したプロジェクト',
      },
    },
    {
      value: '100%',
      label: {
        id: 'Perhatian pada detail',
        en: 'Attention to detail',
        ja: '細部へのこだわり',
      },
    },
  ],
}

// Daftar skill, dikelompokkan agar rapi --------------------------
export const skillGroups = [
  {
    title: { id: 'Frontend', en: 'Frontend', ja: 'フロントエンド' },
    items: { id: ['React', 'JavaScript', 'TypeScript', 'Tailwind CSS', 'HTML & CSS'], en: ['React', 'JavaScript', 'TypeScript', 'Tailwind CSS', 'HTML & CSS'], ja: ['React', 'JavaScript', 'TypeScript', 'Tailwind CSS', 'HTML & CSS'] },
  },
  {
    title: { id: 'Tooling', en: 'Tooling', ja: '開発ツール' },
    items: { id: ['Vite', 'Git', 'Figma', 'npm'], en: ['Vite', 'Git', 'Figma', 'npm'], ja: ['Vite', 'Git', 'Figma', 'npm'] },
  },
  {
    title: { id: 'Lainnya', en: 'Other', ja: 'その他' },
    items: {
      id: ['Responsive Design', 'UI/UX Dasar', 'REST API'],
      en: ['Responsive Design', 'Basic UI/UX', 'REST API'],
      ja: ['レスポンシブデザイン', 'UI/UX基礎', 'REST API'],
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
    },
    description: {
      id: 'Etalase produk dengan filter kategori, keranjang sederhana, dan tampilan yang nyaman di layar kecil. Studi kasus placeholder untuk portofolio.',
      en: 'An online storefront with category filters, a simple cart, and a layout that works well on small screens. A placeholder case study for this portfolio.',
      ja: 'カテゴリー絞り込み、シンプルなカート、小さな画面でも使いやすいレイアウトを備えたオンラインストア。ポートフォリオ用のサンプルケーススタディです。',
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
    },
    description: {
      id: 'Dashboard untuk memantau metrik utama dengan grafik ringan dan layout yang mudah dipindai. Cocok untuk menunjukkan skill data visual Anda.',
      en: 'A dashboard for tracking key metrics with lightweight charts and an easy-to-scan layout. A good place to show your data visualization skills.',
      ja: '主要な指標を軽量なグラフで確認できるダッシュボード。データ可視化のスキルを伝えるのに適したサンプルです。',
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
    },
    description: {
      id: 'Halaman pemasaran satu halaman dengan hero, fitur, testimoni, dan formulir kontak. Contoh lain yang bisa Anda ganti dengan karya nyata.',
      en: 'A one-page marketing site with a hero, features, testimonials, and a contact form. Another example you can swap for real work.',
      ja: 'ヒーロー、機能紹介、お客様の声、お問い合わせフォームを備えた1ページのマーケティングサイト。実際の制作物に差し替えられるサンプルです。',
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
      location: 'Jakarta, Indonesia', // 👉 GANTI: kota Anda
      photoAlt: 'Ilustrasi profil profesional AFU — ganti dengan foto asli jika diinginkan',
      paragraphs: [
        'Halo! Saya adalah developer yang tertarik pada detail kecil: spacing yang pas, tipografi yang enak dibaca, dan interaksi yang terasa alami.',
        'Sehari-hari saya bekerja dengan React dan Tailwind CSS untuk membuat website yang responsif serta mudah dipelihara. Di luar pekerjaan, saya suka mempelajari desain antarmuka dan menulis catatan tentang frontend.',
        'Teks di sini adalah placeholder. Ceritakan sedikit tentang latar belakang, minat, dan apa yang ingin Anda capai.',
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
    contact: {
      label: 'Kontak',
      heading: 'Mari kita bicara',
      description:
        'Punya pertanyaan atau ide proyek? Kirim pesan atau hubungi saya lewat tautan di bawah.',
      emailLabel: 'Email',
      linkedinLabel: 'LinkedIn',
      githubLabel: 'GitHub',
      linkedinValue: 'Profil LinkedIn',
      githubValue: 'Profil GitHub',
      note: 'Biasanya saya membalas dalam 1–2 hari kerja. Teks di sini juga placeholder, silakan sesuaikan.',
      form: {
        name: 'Nama',
        namePlaceholder: 'Nama Anda',
        email: 'Email',
        emailPlaceholder: 'nama@email.com',
        message: 'Pesan',
        messagePlaceholder: 'Ceritakan sedikit tentang proyek atau pertanyaan Anda...',
        submit: 'Kirim Pesan',
        demoNote: 'Demo tampilan — tidak ada data yang dikirim.',
        success: 'Terima kasih! Ini hanya simulasi, pesan tidak benar-benar dikirim.',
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
      location: 'Jakarta, Indonesia',
      photoAlt: 'Professional illustrated portrait of AFU — replace with a real photo if you like',
      paragraphs: [
        "Hi! I'm a developer who cares about the little details: the right spacing, typography that reads well, and interactions that feel natural.",
        'Day to day I work with React and Tailwind CSS to build responsive, maintainable websites. Outside of work, I enjoy studying interface design and writing notes about frontend development.',
        'This text is a placeholder. Tell us a bit about your background, interests, and what you want to achieve.',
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
    contact: {
      label: 'Contact',
      heading: "Let's talk",
      description:
        'Have a question or a project idea? Send me a message or reach out through the links below.',
      emailLabel: 'Email',
      linkedinLabel: 'LinkedIn',
      githubLabel: 'GitHub',
      linkedinValue: 'LinkedIn profile',
      githubValue: 'GitHub profile',
      note: 'I usually reply within 1–2 business days. This text is a placeholder too — feel free to adjust it.',
      form: {
        name: 'Name',
        namePlaceholder: 'Your name',
        email: 'Email',
        emailPlaceholder: 'name@email.com',
        message: 'Message',
        messagePlaceholder: 'Tell me a bit about your project or question...',
        submit: 'Send Message',
        demoNote: 'Demo form — no data is sent.',
        success: 'Thanks! This is just a simulation; your message was not actually sent.',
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
      location: 'Jakarta, Indonesia',
      photoAlt: 'AFUのプロフェッショナルなイラストポートレート — 必要なら実際の写真に差し替えてください',
      paragraphs: [
        'こんにちは。余白、読みやすいタイポグラフィ、自然な操作感など、細部にこだわる開発者です。',
        '日々ReactとTailwind CSSを使って、レスポンシブで保守しやすいWebサイトを制作しています。仕事以外ではUIデザインを学び、フロントエンドについてのメモを書いています。',
        'この文章はプレースホルダーです。ご自身の経歴や興味、目標を書いてみてください。',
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
    contact: {
      label: 'お問い合わせ',
      heading: 'お話ししましょう',
      description:
        'ご質問やプロジェクトのアイデアがありますか？下のリンクからメッセージを送ってください。',
      emailLabel: 'メール',
      linkedinLabel: 'LinkedIn',
      githubLabel: 'GitHub',
      linkedinValue: 'LinkedInプロフィール',
      githubValue: 'GitHubプロフィール',
      note: '通常1〜2営業日以内に返信します。この文章もプレースホルダーなので、自由に変更してください。',
      form: {
        name: 'お名前',
        namePlaceholder: 'お名前を入力',
        email: 'メールアドレス',
        emailPlaceholder: 'name@example.com',
        message: 'メッセージ',
        messagePlaceholder: 'プロジェクトやご質問について教えてください...',
        submit: '送信する',
        demoNote: 'これはデモフォームです。データは送信されません。',
        success: 'ありがとうございます！これはデモのため、メッセージは実際には送信されていません。',
      },
    },
    footer: {
      madeWith: 'ReactとTailwind CSSで作成。',
      backToTop: 'トップへ戻る',
    },
  },
}
