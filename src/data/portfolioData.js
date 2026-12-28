export const profileData = {
  name: 'Muhammad Firman Hidayat',
  shortName: 'Firman',
  brandName: 'mamandev studio',
  brandMark: 'mds',
  brandLead: 'mamandev',
  brandAccent: 'studio',
  role: 'Full Stack Web Developer & Founder of mamandev studio',
  location: 'Tangerang, Indonesia',
  phone: '+62 895-6346-55946',
  email: 'firman.mamandev@gmail.com',
  avatar: '/assets/profile-firman.jpg',
  cvUrl: '/assets/CV-Muhammad-Firman-Hidayat.pdf',
  cvFileName: 'CV-Muhammad-Firman-Hidayat.pdf',
  taglineLead: 'From Concept to Code,',
  taglineAccent: 'From Vision to Reality',
  taglineSub:
    'Portofolio Muhammad Firman Hidayat sekaligus studio pengembangan web untuk membantu bisnis dan personal membangun, meluncurkan, serta mengelola website modern.',
  summary:
    'Full Stack Web Developer sekaligus pendiri mamandev studio dengan pengalaman membangun aplikasi web melalui proyek personal, klien, dan pelatihan menggunakan React.js, Vue.js, Node.js, Express.js, PHP, dan Laravel. Terampil mengembangkan antarmuka responsif, RESTful API, integrasi database, autentikasi, serta alur kerja e-commerce. Terbiasa dengan Next.js dan deployment aplikasi melalui Hostinger cPanel.',
  summarySecondary:
    'Melalui mamandev studio, saya membantu UMKM, brand, dan individu memiliki website yang cepat, profesional, dan mudah dirawat — mulai dari pembuatan awal hingga pengelolaan berkelanjutan. Saya juga memanfaatkan OpenAI Codex untuk prototyping dan pengembangan berbantuan AI dengan tetap meninjau serta memahami setiap baris kode agar maintainable.',
  socials: {
    whatsapp: 'https://wa.me/62895634655946',
    email: 'mailto:firman.mamandev@gmail.com',
    linkedin: 'https://www.linkedin.com/in/muhammad-firman-hidayat',
    github: 'https://github.com/mamantube',
    portfolio: 'https://firman-ten.vercel.app/',
  },
  highlights: [
    { label: 'Brand Studio', value: 'mamandev studio' },
    { label: 'Lokasi', value: 'Tangerang, ID' },
    { label: 'Pendidikan', value: 'UIN Jakarta • Cumlaude' },
    { label: 'Sertifikasi', value: '5+ Kredensial' },
  ],
};

export const servicesData = [
  {
    id: 'creation',
    icon: 'Code2',
    badge: 'Build',
    title: 'Pembuatan Website Custom',
    desc: 'Merancang dan membangun website profesional dari nol sesuai kebutuhan bisnis — mulai dari landing page, company profile, hingga e-commerce & web app full-stack.',
    features: [
      'Desain modern, responsif & dukungan Dark/Light Mode',
      'Frontend React.js, Next.js, atau Vue.js yang cepat',
      'Backend RESTful API Node.js/Express atau Laravel',
      'Integrasi database MySQL/MongoDB & payment gateway',
    ],
  },
  {
    id: 'management',
    icon: 'Wrench',
    badge: 'Manage',
    title: 'Pengelolaan & Maintenance',
    desc: 'Website sudah jalan tapi tidak sempat mengurusnya? Serahkan perawatan rutin, pembaruan konten, hingga urusan teknis hosting ke mamandev studio.',
    features: [
      'Update konten, produk, halaman & fitur berkala',
      'Perbaikan bug dan pengecekan performa rutin',
      'Deployment & pengelolaan server via Hostinger cPanel',
      'Dukungan teknis cepat melalui WhatsApp',
    ],
  },
  {
    id: 'redesign',
    icon: 'Sparkles',
    badge: 'Upgrade',
    title: 'Redesign & Optimasi Web',
    desc: 'Ubah website lama yang lambat atau terlihat usang menjadi tampilan yang segar, mudah dinavigasi, dan nyaman diakses dari smartphone maupun desktop.',
    features: [
      'Modernisasi tampilan UI/UX agar lebih meyakinkan',
      'Perbaikan responsivitas di berbagai ukuran layar',
      'Refactoring kode agar lebih rapi & mudah dirawat',
      'Penambahan fitur seperti form WhatsApp & dashboard admin',
    ],
  },
];

export const serviceProcessData = [
  {
    step: '01',
    title: 'Konsultasi',
    desc: 'Diskusi tujuan website, fitur yang dibutuhkan, dan estimasi waktu pengerjaan.',
  },
  {
    step: '02',
    title: 'Desain & Build',
    desc: 'Pembuatan tampilan dan pengembangan sistem secara bertahap dengan update rutin.',
  },
  {
    step: '03',
    title: 'Review & Launch',
    desc: 'Uji coba di berbagai perangkat, revisi akhir, lalu deployment ke domain & hosting.',
  },
  {
    step: '04',
    title: 'Kelola & Support',
    desc: 'Pendampingan pasca-rilis, update konten, maintenance, dan pengembangan lanjutan.',
  },
];

export const servicePackagesData = [
  {
    id: 'starter',
    name: 'Starter Web',
    tagline: 'Landing Page & Company Profile',
    highlight: false,
    desc: 'Cocok untuk UMKM, personal brand, event, atau profil usaha yang butuh hadir online dengan cepat dan meyakinkan.',
    items: [
      'Desain modern & responsif mobile-first',
      'Halaman profil, layanan, galeri & kontak',
      'Integrasi tombol WhatsApp & tautan sosial',
      'Bantuan setup domain & deployment hosting',
    ],
    waMessage: 'Halo mamandev studio, saya ingin konsultasi paket Starter Web (Landing Page / Company Profile).',
  },
  {
    id: 'business',
    name: 'Custom Web App',
    tagline: 'E-Commerce, Rental & Dashboard Admin',
    highlight: true,
    desc: 'Solusi lengkap untuk bisnis yang membutuhkan katalog dinamis, transaksi online, autentikasi pengguna, dan panel admin.',
    items: [
      'Frontend React.js / Vue.js + Backend API',
      'Katalog produk, keranjang & manajemen pesanan',
      'Sistem autentikasi & dashboard admin terpadu',
      'Integrasi payment gateway (opsional, mis. Midtrans)',
    ],
    waMessage: 'Halo mamandev studio, saya ingin konsultasi pembuatan Custom Web App / E-Commerce.',
  },
  {
    id: 'care',
    name: 'Care & Maintenance',
    tagline: 'Pengelolaan Website Berkala',
    highlight: false,
    desc: 'Untuk website yang sudah aktif dan membutuhkan partner teknis untuk pembaruan konten, perbaikan, dan perawatan rutin.',
    items: [
      'Update konten, banner & penambahan halaman',
      'Perbaikan bug & pengecekan kompatibilitas',
      'Manajemen deployment & Hostinger cPanel',
      'Konsultasi & support prioritas via WhatsApp',
    ],
    waMessage: 'Halo mamandev studio, saya ingin tanya mengenai layanan Care & Maintenance (pengelolaan website).',
  },
];

export const projectsData = [
  {
    slug: 'maremo',
    indexLabel: '01',
    title: 'MAREMO',
    subtitle: 'Platform Rental Kendaraan Full-Stack',
    category: 'Full Stack • Booking & Payment',
    year: '2024',
    organization: 'Eduwork.id',
    organizationUrl: 'https://eduwork.id/',
    liveUrl: 'https://front-end-app-rental-mobil.vercel.app/',
    repoUrl: null,
    accentClass: 'primary',
    shortDesc:
      'Platform penyewaan kendaraan modern dengan frontend React.js, backend REST API Node.js, integrasi pembayaran Midtrans, serta dashboard admin lengkap.',
    fullDesc:
      'MAREMO adalah aplikasi web penyewaan kendaraan end-to-end yang dibangun untuk menyederhanakan proses pencarian armada hingga pelacakan pesanan. Pengguna dapat menjelajahi katalog kendaraan secara dinamis, mengelola keranjang sewa, melakukan autentikasi akun, membayar melalui payment gateway Midtrans, dan memantau status transaksi secara real-time. Di sisi pengelola, tersedia dashboard admin khusus untuk mengontrol inventaris kendaraan, transaksi, dan data pengguna.',
    stack: ['React.js', 'Node.js', 'Express.js', 'RESTful API', 'Midtrans', 'MongoDB / Mongoose'],
    role: 'Full Stack Developer',
    features: [
      {
        title: 'Katalog Kendaraan Dinamis',
        desc: 'Jelajah dan filter daftar armada secara cepat dengan informasi spesifikasi, ketersediaan, dan tarif sewa.',
      },
      {
        title: 'Keranjang & Checkout Terintegrasi',
        desc: 'Pengelolaan item sewa, pemilihan durasi, dan perhitungan biaya otomatis sebelum pembayaran.',
      },
      {
        title: 'Payment Gateway Midtrans',
        desc: 'Integrasi alur pembayaran digital yang aman beserta pembaruan status pesanan otomatis.',
      },
      {
        title: 'Autentikasi Pengguna',
        desc: 'Sistem login, registrasi, dan proteksi rute untuk menjaga keamanan data transaksi pengguna.',
      },
      {
        title: 'Order Status Tracking',
        desc: 'Pemantauan progres pesanan mulai dari menunggu pembayaran, dikonfirmasi, hingga selesai.',
      },
      {
        title: 'Dashboard Admin Terpadu',
        desc: 'Panel pengelolaan inventaris kendaraan, riwayat transaksi, dan manajemen pengguna.',
      },
    ],
    workflowSteps: [
      { step: 'Explore', desc: 'User memilih kendaraan dari katalog dinamis.' },
      { step: 'Book', desc: 'Atur jadwal sewa & masukkan ke keranjang.' },
      { step: 'Pay', desc: 'Selesaikan pembayaran lewat Midtrans.' },
      { step: 'Track', desc: 'Pantau status order & dikelola admin.' },
    ],
  },
  {
    slug: 'mamanshop',
    indexLabel: '02',
    title: 'MAMANSHOP',
    subtitle: 'Platform E-Commerce Vue.js & Laravel',
    category: 'Full Stack • E-Commerce',
    year: '2025',
    organization: 'Eduwork.id',
    organizationUrl: 'https://eduwork.id/',
    liveUrl: null,
    repoUrl: 'https://github.com/mamantube/mamanshop',
    accentClass: 'accent',
    shortDesc:
      'Aplikasi e-commerce modern berbasis Vue.js dan Laravel REST API dengan autentikasi Laravel Sanctum, keranjang belanja, dan dashboard admin.',
    fullDesc:
      'MAMANSHOP dikembangkan sebagai platform belanja online dengan arsitektur decoupled antara frontend Vue.js yang responsif dan backend Laravel REST API yang terstruktur. Aplikasi ini mendukung eksplorasi katalog produk, pengelolaan keranjang belanja, serta autentikasi berbasis token yang aman menggunakan Laravel Sanctum. Pengelola toko mendapatkan dashboard admin lengkap untuk mengurus inventaris, memproses transaksi, dan mengatur akun pengguna.',
    stack: ['Vue.js', 'Laravel', 'PHP', 'Laravel Sanctum', 'RESTful API', 'MySQL'],
    role: 'Full Stack Developer',
    features: [
      {
        title: 'Arsitektur Decoupled Vue + Laravel',
        desc: 'Pemisahan bersih antara antarmuka reaktif Vue.js dan layanan RESTful API berbasis Laravel MVC.',
      },
      {
        title: 'Autentikasi Laravel Sanctum',
        desc: 'Proteksi endpoint API menggunakan token session modern yang ringan dan aman.',
      },
      {
        title: 'Katalog Produk Responsif',
        desc: 'Tampilan produk terstruktur dan nyaman diakses dari layar desktop, tablet, maupun ponsel.',
      },
      {
        title: 'Shopping Cart Fungsional',
        desc: 'Tambah, ubah kuantitas, dan kelola produk pilihan dengan ringkasan belanja real-time.',
      },
      {
        title: 'Manajemen Inventaris Admin',
        desc: 'Kontrol stok, kategori, serta pembaruan informasi produk dari satu dashboard terpusat.',
      },
      {
        title: 'Monitoring Transaksi & User',
        desc: 'Pelacakan pesanan masuk dan administrasi pengguna secara rapi dan terstruktur.',
      },
    ],
    workflowSteps: [
      { step: 'Browse', desc: 'Jelajahi koleksi produk di storefront Vue.js.' },
      { step: 'Cart', desc: 'Simpan & atur kuantitas di keranjang belanja.' },
      { step: 'Auth', desc: 'Verifikasi aman via Laravel Sanctum API.' },
      { step: 'Manage', desc: 'Admin kelola stok, transaksi, dan user.' },
    ],
  },
  {
    slug: 'maman-gadget',
    indexLabel: '03',
    title: 'MAMAN-GADGET',
    subtitle: 'E-Commerce Gadget React.js & Laravel',
    category: 'Full Stack • Tech Store',
    year: '2025',
    organization: 'Eduwork.id',
    organizationUrl: 'https://eduwork.id/',
    liveUrl: null,
    repoUrl: 'https://github.com/mamantube/maman-gadget',
    accentClass: 'secondary',
    shortDesc:
      'Toko online gadget & elektronik dengan React.js frontend, Laravel REST API, autentikasi Sanctum, dan panel admin untuk inventaris serta transaksi.',
    fullDesc:
      'MAMAN-GADGET adalah aplikasi e-commerce khusus perangkat gadget yang memadukan pengalaman pengguna interaktif dari React.js dengan ketangguhan backend Laravel REST API. Dibangun dengan alur lengkap mulai dari katalog produk, keranjang belanja, hingga autentikasi menggunakan Laravel Sanctum. Sistem ini dilengkapi dashboard admin yang memungkinkan pengelolaan produk, inventaris, transaksi, dan data pengguna secara efisien.',
    stack: ['React.js', 'Laravel', 'PHP', 'Laravel Sanctum', 'RESTful API', 'MySQL'],
    role: 'Full Stack Developer',
    features: [
      {
        title: 'Storefront Gadget Interaktif',
        desc: 'Antarmuka React.js modular untuk menampilkan smartphone, aksesori, dan spesifikasi unggulan.',
      },
      {
        title: 'Laravel REST API Backend',
        desc: 'Endpoint API terstandarisasi untuk sinkronisasi katalog, keranjang, transaksi, dan autentikasi.',
      },
      {
        title: 'Keamanan Laravel Sanctum',
        desc: 'Akses terotorisasi antara pelanggan dan admin menggunakan mekanisme autentikasi API modern.',
      },
      {
        title: 'Alur Keranjang Belanja Cepat',
        desc: 'Pembaruan item belanja responsif dengan validasi ketersediaan produk.',
      },
      {
        title: 'CRUD Produk & Inventaris',
        desc: 'Dashboard admin memudahkan penambahan gadget baru, pengaturan harga, dan pembaruan stok.',
      },
      {
        title: 'Rekap Transaksi & Pengguna',
        desc: 'Akses cepat ke status order pelanggan dan administrasi akun dalam satu tampilan.',
      },
    ],
    workflowSteps: [
      { step: 'Discover', desc: 'Temukan gadget dengan katalog React.js cepat.' },
      { step: 'Select', desc: 'Tambahkan perangkat favorit ke keranjang.' },
      { step: 'Secure', desc: 'Otorisasi pesanan dengan Laravel Sanctum.' },
      { step: 'Fulfill', desc: 'Admin kelola produk, stok & transaksi.' },
    ],
  },
];

export const skillCategories = [
  {
    title: 'Frontend',
    icon: 'Layout',
    items: ['React.js', 'Next.js', 'Vue.js', 'JavaScript', 'HTML5', 'CSS3', 'Bootstrap', 'Responsive UI'],
  },
  {
    title: 'Backend',
    icon: 'Server',
    items: ['Node.js', 'Express.js', 'PHP', 'Laravel', 'RESTful API', 'MVC'],
  },
  {
    title: 'Database & ODM/ORM',
    icon: 'Database',
    items: ['MySQL', 'MongoDB', 'Mongoose', 'Sequelize'],
  },
  {
    title: 'Dev Tools & AI Workflow',
    icon: 'Sparkles',
    items: ['Git', 'GitHub', 'GitLab', 'OpenAI Codex (AI-Assisted Dev)'],
  },
  {
    title: 'Deployment & Workflow',
    icon: 'Rocket',
    items: ['Hostinger cPanel', 'Web Deployment', 'Code Review', 'Scrum', 'Collaborative Dev'],
  },
  {
    title: 'Soft Skills',
    icon: 'Users',
    items: ['Communication', 'Adaptability', 'Collaboration', 'Problem Solving', 'Continuous Learning'],
  },
];

export const educationData = {
  degree: "Bachelor's Degree in Religious Studies",
  institution: 'UIN Syarif Hidayatullah Jakarta',
  year: '2022',
  honor: 'Cumlaude',
};

export const certificationsData = [
  {
    issuer: 'Eduwork',
    title: 'Laravel Fullstack & Vue.js',
    date: 'Januari 2026',
    url: 'https://drive.google.com/file/d/1BQaaj3DQmO4oE7b3bGrxPHa2f-2dRL4L/view?usp=sharing',
  },
  {
    issuer: 'Eduwork',
    title: 'MERN Stack',
    date: 'September 2023',
    url: 'https://drive.google.com/file/d/19eiscKu30WXyJg4mYXL5YLCHrvk0BEh6/view?usp=sharing',
  },
  {
    issuer: 'Dicoding',
    title: 'Creating Front-End Web for Beginners',
    date: 'Maret 2023',
    url: 'https://drive.google.com/file/d/1MWcILDVj20RGCMBLx5X-hvVAai_HkVUr/view?usp=sharing',
  },
  {
    issuer: 'Dicoding',
    title: 'Basic Web Programming',
    date: 'Februari 2023',
    url: 'https://drive.google.com/file/d/1yYefiWsp5ZoEIAv4KCDVURaRx37noV-7/view?usp=sharing',
  },
  {
    issuer: 'Dicoding',
    title: 'Basic JavaScript Programming',
    date: 'Oktober 2022',
    url: 'https://drive.google.com/file/d/12WU2fZ-MGwt6VllAOGOzQsLptcghaknx/view?usp=sharing',
  },
];
