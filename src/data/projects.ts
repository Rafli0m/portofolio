export const PROJECT_CATEGORIES = [
  { key: 'apps', label: 'Web & Mobile' },
  { key: 'ml', label: 'Data & ML' },
  { key: 'tools', label: 'Otomasi & Keamanan' },
  { key: 'expert', label: 'Sistem Pakar' },
  { key: 'dss', label: 'Keputusan & BI' },
] as const;

export type ProjectCategory = (typeof PROJECT_CATEGORIES)[number]['key'];

export interface ProjectItem {
  id: string;
  number: string;
  icon: string;
  category: ProjectCategory;
  type: string;
  title: string;
  image?: string;
  alt?: string;
  imageContain?: true;
  cardTags: string[];
  detailTags: string[];
  shortDescription: string;
  summary: string;
  outcome: string;
  integration: { status: 'implemented' | 'proposed'; description: string };
  role: string;
  focus: string;
  status: string;
  repository?: string;
  repositoryLabel?: string;
  privateSource?: true;
  site?: string;
  points: string[];
}

const projects: Omit<ProjectItem, 'number'>[] = [
  {
    id: 'aldera-tech',
    icon: 'developer_mode',
    category: 'apps',
    type: 'Platform Studio Digital',
    title: 'Aldera Tech',
    image: '/assets/projects/screenshots/aldera-tech.jpg',
    alt: 'Beranda situs publik Aldera Tech',
    imageContain: true,
    cardTags: ['Next.js', 'TypeScript', 'PostgreSQL'],
    detailTags: ['React', 'Prisma', 'NextAuth'],
    shortDescription: 'Situs studio digital dengan ruang kerja klien, pengelolaan proyek, blog, dan faktur.',
    summary: 'Aldera Tech menghubungkan situs pemasaran studio dengan portal tempat klien mengikuti progres dan mengakses informasi proyek.',
    outcome: 'Situs publik menampilkan layanan dan studi kasus. Portal terautentikasi menggabungkan pengelolaan proyek dan faktur.',
    integration: {
      status: 'implemented',
      description: 'Aplikasi Next.js memakai Prisma dan PostgreSQL untuk portal, konten, dan administrasi.',
    },
    role: 'Pengembangan tim',
    focus: 'Portal klien dan pengelolaan proyek',
    status: 'Situs tersedia',
    repository: 'https://github.com/AlderaTech/aldera-tech',
    site: 'https://aldera.tech/',
    points: [
      'Situs pemasaran, portofolio studio, dan blog',
      'Dashboard untuk memantau progres proyek',
      'Pengelolaan faktur dan akses berdasarkan peran',
    ],
  },
  {
    id: 'vector',
    icon: 'location_on',
    category: 'ml',
    type: 'WebGIS & Visi Komputer',
    title: 'Vector — Radar Hama Tanaman',
    image: '/assets/projects/screenshots/vector.jpg',
    alt: 'Beranda Vector dengan latar sawah dan akses ke radar Karawang',
    imageContain: true,
    cardTags: ['Next.js', 'PostGIS', 'ONNX'],
    detailTags: ['MapLibre GL', 'ConvNeXt-Tiny', 'PWA'],
    shortDescription: 'WebGIS untuk pelaporan kondisi tanaman, pemantauan wilayah, dan pengenalan kondisi daun dari foto.',
    summary: 'Vector menghubungkan laporan petani, peninjauan petugas penyuluh, dan pemantauan wilayah melalui peta interaktif.',
    outcome: 'Model Vector AI mencatat akurasi gabungan jenis tanaman dan kondisi sebesar 88,41% pada 6.693 gambar uji proyek.',
    integration: {
      status: 'implemented',
      description: 'PWA menyimpan antrean laporan di perangkat dan menjalankan inferensi citra melalui layanan ONNX.',
    },
    role: 'Pengembangan tim',
    focus: 'Pelaporan lapangan dan klasifikasi citra',
    status: 'Model dievaluasi',
    privateSource: true,
    repository: 'https://github.com/Rafli0m/vector-AI',
    repositoryLabel: 'Model Publik',
    points: [
      'Pemetaan laporan dan klaster temuan',
      'Antrean laporan untuk koneksi terbatas',
      'Pengenalan kondisi tanaman berbasis citra',
    ],
  },
  {
    id: 'guardian-lab',
    icon: 'verified',
    category: 'tools',
    type: 'Keamanan Siber Defensif',
    title: 'Guardian Lab',
    image: '/assets/projects/screenshots/guardian-lab.jpg',
    alt: 'Beranda Guardian Lab dengan formulir pemeriksaan tautan dan QR',
    imageContain: true,
    cardTags: ['Next.js', 'TypeScript', 'Python'],
    detailTags: ['Prisma', 'MySQL', 'Logistic Regression'],
    shortDescription: 'Platform anti-phishing yang membantu pengguna memahami hasil pemeriksaan dan belajar mengenali risiko digital.',
    summary: 'Guardian Lab menggabungkan pemeriksaan tautan dan QR, ringkasan temuan APK, serta materi pembelajaran keamanan digital.',
    outcome: 'Pengguna dapat membaca temuan dalam bahasa sederhana, meninjau riwayat pemeriksaan, dan membagikan ringkasan hasil.',
    integration: {
      status: 'implemented',
      description: 'Antarmuka Next.js terhubung dengan layanan klasifikasi Python untuk memperkaya hasil pemeriksaan.',
    },
    role: 'Pengembangan tim',
    focus: 'Pemeriksaan defensif dan edukasi keamanan',
    status: 'Proyek tim',
    privateSource: true,
    points: [
      'Ringkasan risiko tautan dan QR',
      'Tinjauan metadata dan izin APK',
      'Materi latihan, riwayat, dan kartu hasil',
    ],
  },
  {
    id: 'bloodcare',
    icon: 'medical_services',
    category: 'apps',
    type: 'Manajemen Donor & Stok',
    title: 'BloodCare',
    image: '/assets/projects/screenshots/bloodcare-portal.jpg',
    alt: 'Portal BloodCare dengan ringkasan stok darah dan permintaan aktif dari data demo',
    imageContain: true,
    cardTags: ['Laravel', 'React', 'SQL'],
    detailTags: ['REST API', 'Kontrol Akses', 'Dashboard'],
    shortDescription: 'Sistem pengelolaan pendonor, persediaan darah, dan permintaan antar fasilitas kesehatan.',
    summary: 'BloodCare menyatukan pencarian stok, alur permintaan, dan koordinasi donor dalam satu aplikasi dengan akses sesuai peran.',
    outcome: 'Dashboard membantu petugas memantau persediaan dan permintaan aktif, sementara pencarian publik menyediakan akses terbatas ke informasi stok.',
    integration: {
      status: 'implemented',
      description: 'Dashboard React menggunakan API Laravel untuk mengelola pendonor, permintaan, dan ketersediaan stok.',
    },
    role: 'Pengembangan aplikasi web',
    focus: 'Alur permintaan dan pengelolaan persediaan',
    status: 'Aplikasi web',
    repository: 'https://github.com/Rafli0m/BloodCare',
    points: [
      'Pencarian stok berdasarkan golongan dan rhesus',
      'Pemantauan status permintaan darah',
      'Notifikasi untuk pendonor yang cocok',
    ],
  },
  {
    id: 'assignment-grader',
    icon: 'fact_check',
    category: 'tools',
    type: 'Otomasi Penilaian',
    title: 'Student Assignment Grader',
    image: '/assets/projects/screenshots/assignment-grader-workspace.jpg',
    alt: 'Workspace SmartGrader ZIP yang membandingkan dua tugas demo dan menampilkan hasil analisis kemiripan',
    imageContain: true,
    cardTags: ['Next.js', 'FastAPI', 'TF-IDF'],
    detailTags: ['PyMuPDF', 'scikit-learn', 'Excel'],
    shortDescription: 'Ruang kerja penilaian untuk meninjau PDF dan Word dalam arsip ZIP serta mencocokkan pengumpulan dengan daftar kelas.',
    summary: 'Aplikasi mengelompokkan dokumen dari arsip, mencocokkan identitas dengan daftar kelas, dan menampilkan dokumen secara berdampingan untuk diperiksa.',
    outcome: 'Penilai dapat memeriksa indikator kemiripan teks dan mengekspor rekap nilai, pengumpulan bermasalah, serta verifikasi roster ke Excel.',
    integration: {
      status: 'implemented',
      description: 'Frontend Next.js menggunakan API FastAPI untuk pemrosesan dokumen, penyimpanan nilai, dan ekspor.',
    },
    role: 'Pengembangan full-stack',
    focus: 'Pemrosesan dokumen dan kemiripan teks',
    status: 'Aplikasi tersedia',
    repository: 'https://github.com/Rafli0m/student-assignment-grader',
    points: [
      'Pemrosesan dokumen PDF, DOCX, dan DOC dalam ZIP',
      'Pencocokan roster serta koreksi identitas',
      'Perbandingan TF-IDF dan ekspor Excel',
    ],
  },
  {
    id: 'moneytrack',
    icon: 'bar_chart',
    category: 'apps',
    type: 'Keuangan Pribadi',
    title: 'MoneyTrack Student',
    image: '/assets/projects/screenshots/moneytrack-dashboard.jpg',
    alt: 'Dasbor MoneyTrack Student bergaya retro dengan anggaran demo, tren arus kas, dan distribusi pengeluaran',
    imageContain: true,
    cardTags: ['Flutter', 'React', 'Laravel'],
    detailTags: ['Dart', 'Recharts', 'MySQL'],
    shortDescription: 'Aplikasi web dan mobile untuk mencatat transaksi, memantau anggaran, dan mengelola target tabungan mahasiswa.',
    summary: 'MoneyTrack menyatukan transaksi, visualisasi arus kas, batas pengeluaran bulanan, dan target tabungan dalam satu akun.',
    outcome: 'Dasbor menyajikan tren dan komposisi pengeluaran. Aplikasi Flutter dapat mengekspor laporan PDF untuk dibagikan.',
    integration: {
      status: 'implemented',
      description: 'Antarmuka React dan aplikasi Flutter berbagi API Laravel untuk transaksi, kategori, dan target tabungan.',
    },
    role: 'Pengembangan web dan mobile',
    focus: 'Pencatatan anggaran dan pelaporan',
    status: 'Web & mobile',
    repository: 'https://github.com/Rafli0m/MoneyTrack-Student',
    points: [
      'Filter dan visualisasi transaksi',
      'Target tabungan dan riwayat setoran',
      'Laporan PDF dari aplikasi mobile',
    ],
  },
  {
    id: 'indodax-paper-bot',
    icon: 'query_stats',
    category: 'tools',
    type: 'Simulasi Pasar',
    title: 'Indodax Paper Trading Bot',
    image: '/assets/projects/screenshots/indodax-paper-positions.jpg',
    alt: 'Dasbor simulasi Indodax dengan pergerakan saldo, dua posisi demo, serta daftar sinyal',
    imageContain: true,
    cardTags: ['Python', 'FastAPI', 'SQLite'],
    detailTags: ['Order Book', 'Paper Trading', 'Risk Controls'],
    shortDescription: 'Simulator perdagangan pasangan IDR yang memodelkan pengisian order, posisi, dan perubahan saldo.',
    summary: 'Bot memakai data pasar untuk menyimulasikan keputusan dan pengisian order. Posisi, transaksi, dan saldo disimpan sebagai catatan simulasi.',
    outcome: 'Dasbor FastAPI merangkum posisi, transaksi, perubahan saldo, dan metrik risiko dari sesi simulasi.',
    integration: {
      status: 'implemented',
      description: 'Data pasar menjadi masukan simulator. SQLite menyimpan transaksi simulasi, lalu FastAPI menyajikan ringkasannya.',
    },
    role: 'Pengembangan simulator dan dasbor',
    focus: 'Simulasi eksekusi dan pemantauan risiko',
    status: 'Simulasi',
    repository: 'https://github.com/Rafli0m/indodax-paper-trading-bot',
    points: [
      'Simulasi pengisian order berdasarkan order book',
      'Pencatatan saldo, posisi, dan transaksi',
      'Dasbor aktivitas dan batas risiko simulasi',
    ],
  },
  {
    id: 'promethee',
    icon: 'account_tree',
    category: 'dss',
    type: 'Decision Support System',
    title: 'Decision Support System (PROMETHEE)',
    image: '/assets/projects/screenshots/promethee-ranking.jpg',
    alt: 'Hasil PROMETHEE I dengan kandidat demo terbaik dan peringkat lima alternatif berdasarkan Net Flow',
    imageContain: true,
    cardTags: ['Python', 'PROMETHEE', 'DSS'],
    detailTags: ['Python', 'PROMETHEE', 'Data Analysis'],
    shortDescription:
      'Sistem Pendukung Keputusan menggunakan metode PROMETHEE untuk perankingan dan analisis multikriteria berbasis Python.',
    summary:
      'Sistem Pendukung Keputusan menggunakan metode PROMETHEE untuk perankingan dan analisis multikriteria berbasis Python.',
    outcome: 'Logika Python menghasilkan peringkat alternatif berdasarkan kriteria dan bobot keputusan.',
    integration: {
      status: 'implemented',
      description: 'Aplikasi Flask menyediakan formulir kriteria dan alternatif serta halaman hasil peringkat parsial.',
    },
    role: 'Data Modeling & Logic',
    focus: 'Multicriteria Decision Analysis',
    status: 'Algoritma siap',
    repository: 'https://github.com/Rafli0m/Project-Promethee',
    points: [
      'Implementasi algoritma PROMETHEE',
      'Analisis kriteria pembobotan',
      'Pemeringkatan alternatif yang efisien',
    ],
  },
  {
    id: 'fuzzy',
    icon: 'psychology',
    category: 'expert',
    type: 'Expert System',
    title: 'Fuzzy Stress Level Detection',
    image: '/assets/projects/screenshots/fuzzy.jpg',
    alt: 'Beranda MindMeter varian Fuzzy Mamdani',
    imageContain: true,
    cardTags: ['Python', 'Fuzzy Logic', 'Expert System'],
    detailTags: ['Python', 'Fuzzy Logic', 'Inference System'],
    shortDescription:
      'Sistem pakar berbasis logika Fuzzy untuk menganalisis tingkat stres mahasiswa berdasarkan metrik psikologis.',
    summary:
      'Sistem pakar berbasis logika Fuzzy untuk menganalisis dan mendeteksi tingkat stres mahasiswa berdasarkan data gaya hidup.',
    outcome: 'Mesin inferensi Mamdani memakai 81 aturan pada empat domain dan mencatat akurasi 88,64% pada set uji proyek.',
    integration: {
      status: 'implemented',
      description: 'Aplikasi Flask menyediakan halaman edukasi dan menggunakan mesin inferensi Mamdani pada formulir prediksi.',
    },
    role: 'Fuzzy Rules & Engine',
    focus: 'Fuzzy inference, stress detection',
    status: 'Prototipe dievaluasi',
    repository: 'https://github.com/Rafli0m/fuzzy_stres-level',
    points: [
      'Desain aturan logika fuzzy (fuzzy rules)',
      'Fuzzifikasi dan defuzzifikasi',
      'Penerapan pada metrik kesehatan mental',
    ],
  },
  {
    id: 'tht',
    icon: 'medical_services',
    category: 'expert',
    type: 'Diagnostic System',
    title: 'THT Expert System',
    image: '/assets/projects/screenshots/tht.jpg',
    alt: 'Beranda THT ExpertCare yang memperkenalkan metode Certainty Factor',
    imageContain: true,
    cardTags: ['Python', 'Certainty Factor', 'Flask'],
    detailTags: ['Python', 'Certainty Factor', 'Flask'],
    shortDescription:
      'Sistem pakar diagnosis penyakit THT yang menerapkan algoritma Certainty Factor untuk menangani ketidakpastian.',
    summary:
      'Sistem pakar diagnosis penyakit THT yang menerapkan algoritma Certainty Factor untuk menangani tingkat ketidakpastian gejala.',
    outcome: 'Prototipe Flask menggabungkan basis pengetahuan THT dengan perhitungan Certainty Factor untuk tiap kombinasi gejala.',
    integration: {
      status: 'implemented',
      description: 'Aplikasi Flask menangani antarmuka prototipe dan perhitungan Certainty Factor.',
    },
    role: 'Backend & Knowledge Base',
    focus: 'Medical diagnostic flow',
    status: 'Prototipe Flask',
    repository: 'https://github.com/Rafli0m/tht-expert-system',
    points: [
      'Basis pengetahuan penyakit THT',
      'Kalkulasi Certainty Factor',
      'Antarmuka berbasis web dengan Flask',
    ],
  },
  {
    id: 'mindmeter',
    icon: 'monitoring',
    category: 'ml',
    type: 'Machine Learning',
    title: 'MindMeter',
    image: '/assets/projects/screenshots/mindmeter-prediction.jpg',
    alt: 'Hasil prediksi MindMeter untuk input demo dengan grafik probabilitas tiga kelas stres',
    imageContain: true,
    cardTags: ['Data Science', 'Python', 'ML'],
    detailTags: ['Data Science', 'Python', 'ML'],
    shortDescription:
      'Platform untuk mengevaluasi parameter kesejahteraan mental menggunakan analisis data dan machine learning.',
    summary:
      'Platform analisis untuk mengevaluasi parameter kesejahteraan mental menggunakan pendekatan berbasis data dan machine learning.',
    outcome: 'Hist Gradient Boosting mencapai akurasi 87,73% dan F1 makro 87,68% pada set uji terstratifikasi sebesar 20% dari dataset.',
    integration: {
      status: 'implemented',
      description: 'Aplikasi Flask menjalankan model untuk prediksi tingkat stres dan menampilkan rekomendasi edukatif.',
    },
    role: 'Predictive Modeling',
    focus: 'Mental health analytics',
    status: 'Prototipe dievaluasi',
    repository: 'https://github.com/Rafli0m/Mindmeter',
    points: [
      'Analisis kumpulan data psikologis',
      'Pengembangan model machine learning',
      'Validasi silang terstratifikasi 5 fold pada data latih menggunakan F1 makro',
    ],
  },
];

export const PROJECTS: ProjectItem[] = projects.map((project, index) => ({
  ...project,
  number: String(index + 1).padStart(2, '0'),
}));
