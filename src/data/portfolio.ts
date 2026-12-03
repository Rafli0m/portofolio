export interface SkillItem {
  icon: string;
  label: string;
}

export interface SoftwareTile {
  code: string;
  name: string;
  subtitle: string;
  bg: string;
  fg: string;
  border?: string;
}

export interface FocusCard {
  id: string;
  title: string;
  subtitle: string;
  href: string;
  iconKey: 'analysis' | 'ml' | 'expert' | 'dss';
}

export interface StatItem {
  target: number;
  label: string;
}

export interface EducationItem {
  period: string;
  title: string;
  institution: string;
}

export type ProjectCategory = 'ml' | 'expert' | 'dss';

export interface ProjectItem {
  id: string;
  number: string;
  category: ProjectCategory;
  type: string;
  title: string;
  image: string;
  alt: string;
  cardTags: string[];
  detailTags: string[];
  shortDescription: string;
  summary: string;
  integration: string;
  role: string;
  focus: string;
  status: string;
  github: string;
  points: string[];
}

export interface ProfileSpecItem {
  label: string;
  value: string;
}

export interface SectionChapter {
  id: string;
  code: string;
  label: string;
}

export type CertificateCategory = 'ml' | 'data' | 'engineering';

export interface CertificateItem {
  id: string;
  number: string;
  credentialId: string;
  category: CertificateCategory;
  categoryLabel: string;
  title: string;
  issuer: string;
  issuedDate: string;
  validUntil: string;
  summary: string;
  previewImage: string;
  pdfUrl: string;
  verifyUrl: string;
}

export interface ExperienceItem {
  date: string;
  title: string;
  organization: string;
  description: string;
}

export interface SocialLink {
  name: 'LinkedIn' | 'GitHub' | 'Instagram';
  handle: string;
  href: string;
}

export const SITE_CONFIG = {
  name: 'Rafli Maulana',
  shortMark: 'RAFLI © 2026',
  roleBadge: 'Data Science',
  roleSubtitle:
    'Mahasiswa Informatika yang berfokus pada Data Analytics, Machine Learning, Sistem Pakar, dan Decision Support System berbasis Python.',
  title: 'Rafli Maulana — Data Science & Intelligent Systems Portfolio',
  description:
    'Portfolio Rafli Maulana, mahasiswa Informatika Universitas Teknologi Yogyakarta yang berfokus pada data science, machine learning, sistem pakar, dan analitik data dengan Python.',
  ogDescription:
    'Portfolio Rafli Maulana: project data science, machine learning, sistem pakar, dan analitik data dengan Python.',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://raflimaulana.dev',
  email: 'raflimaulana13158@gmail.com',
  location: 'Yogyakarta, Indonesia',
  availability: 'Available for Work · 2026',
  cvUrl: '/assets/rafli-maulana-cv.pdf?v=2',
  cvDownloadName: 'rafli_maulana_cv.pdf',
  heroCaption: 'Selected Data & ML Works · Until 2026',
  helloParagraphs: [
    'Saya Rafli Maulana, mahasiswa aktif Program Studi Informatika Universitas Teknologi Yogyakarta yang berfokus pada Data Analytics, Data Science, dan Machine Learning.',
    'Saya berpengalaman mengolah, menganalisis, serta memvisualisasikan data melalui berbagai proyek mulai dari clustering K-Means, dashboard interaktif, sistem pendukung keputusan PROMETHEE, hingga sistem pakar berbasis Fuzzy Logic & Certainty Factor.',
  ],
  contactSubtitle:
    'Punya proyek analisis data, machine learning, atau sistem cerdas yang ingin dibangun? Mari berkolaborasi dan wujudkan solusinya.',
  footerCopy: '© 2026 RAFLI MAULANA · DATA SCIENCE & INTELLIGENT SYSTEMS',
} as const;

export const STATS: StatItem[] = [
  { target: 10, label: 'Projects' },
  { target: 10, label: 'Verified Certs' },
  { target: 3, label: 'Years Learning' },
  { target: 12, label: 'Tech Skills' },
];

export const EDUCATION_ITEMS: EducationItem[] = [
  {
    period: '2023 — Now',
    title: 'Informatics Engineering',
    institution: 'Universitas Teknologi Yogyakarta',
  },
  {
    period: '2026',
    title: 'Coding Camp — Data Scientist',
    institution: 'Data Analysis, Python & ML Intensive',
  },
  {
    period: 'Certified',
    title: 'Microsoft Office Specialist',
    institution: 'Data Processing & Documentation',
  },
];

export const SOFTWARE_TILES: SoftwareTile[] = [
  {
    code: 'Py',
    name: 'Python',
    subtitle: 'Core Data & ML',
    bg: '#FFFFFF',
    fg: '#0C0C0C',
  },
  {
    code: 'SQL',
    name: 'SQL Database',
    subtitle: 'Query & Modeling',
    bg: '#161616',
    fg: '#FFFFFF',
  },
  {
    code: 'ML',
    name: 'Scikit-Learn',
    subtitle: 'Clustering & Model',
    bg: '#FFFFFF',
    fg: '#0C0C0C',
  },
  {
    code: 'Pd',
    name: 'Pandas & Viz',
    subtitle: 'EDA & Charts',
    bg: '#161616',
    fg: '#FFFFFF',
  },
  {
    code: 'Fl',
    name: 'Flask',
    subtitle: 'Python Web API',
    bg: '#161616',
    fg: '#FFFFFF',
  },
  {
    code: 'Xl',
    name: 'MS Excel',
    subtitle: 'Spreadsheet Analytics',
    bg: '#FFFFFF',
    fg: '#0C0C0C',
  },
  {
    code: 'Git',
    name: 'Git & GitHub',
    subtitle: 'Version Control',
    bg: '#161616',
    fg: '#FFFFFF',
  },
  {
    code: 'Nx',
    name: 'Next.js',
    subtitle: 'Modern Web UI',
    bg: '#FFFFFF',
    fg: '#0C0C0C',
  },
];

export const FOCUS_CARDS: FocusCard[] = [
  {
    id: 'analysis',
    title: 'Data Analysis',
    subtitle: 'EDA, Statistik & Visualisasi',
    href: '/projects#lifestyle',
    iconKey: 'analysis',
  },
  {
    id: 'ml',
    title: 'Machine Learning',
    subtitle: 'Klasifikasi & K-Means Clustering',
    href: '/projects#mindmeter',
    iconKey: 'ml',
  },
  {
    id: 'expert',
    title: 'Expert System',
    subtitle: 'Fuzzy Logic & Certainty Factor',
    href: '/projects#fuzzy',
    iconKey: 'expert',
  },
  {
    id: 'dss',
    title: 'Decision Support',
    subtitle: 'PROMETHEE & Dashboard',
    href: '/projects#promethee',
    iconKey: 'dss',
  },
];

export const HARD_SKILLS: SkillItem[] = [
  { icon: 'bar_chart', label: 'Data Analysis' },
  { icon: 'pie_chart', label: 'Data Visualization' },
  { icon: 'query_stats', label: 'Statistical Analysis' },
  { icon: 'psychology', label: 'Machine Learning Fundamentals' },
  { icon: 'bubble_chart', label: 'K-Means Clustering' },
  { icon: 'account_tree', label: 'Decision Support System (PROMETHEE)' },
  { icon: 'device_hub', label: 'Fuzzy Logic & Expert System' },
  { icon: 'data_object', label: 'Python' },
  { icon: 'database', label: 'SQL' },
  { icon: 'table_view', label: 'Microsoft Excel' },
  { icon: 'source', label: 'Git & GitHub' },
  { icon: 'developer_mode', label: 'Software Development Fundamentals' },
];

export const SOFT_SKILLS: SkillItem[] = [
  { icon: 'insights', label: 'Analytical Thinking' },
  { icon: 'extension', label: 'Problem Solving' },
  { icon: 'task_alt', label: 'Personal Productivity' },
  { icon: 'schedule', label: 'Time Management' },
  { icon: 'self_improvement', label: 'Stress Management & Adaptability' },
  { icon: 'trending_up', label: 'Growth Mindset' },
  { icon: 'forum', label: 'Communication Skills' },
  { icon: 'group', label: 'Collaboration & Teamwork' },
  { icon: 'fact_check', label: 'Attention to Detail' },
  { icon: 'school', label: 'Continuous Learning' },
];

export const MARQUEE_ITEMS: string[] = [
  'Data Analysis',
  'K-Means Clustering',
  'Python',
  'Fuzzy Logic',
  'PROMETHEE DSS',
  'Analytical Thinking',
  'Machine Learning',
  'SQL & Visualization',
];

export const PROFILE_SPECS: ProfileSpecItem[] = [
  { label: 'Campus', value: 'UT Yogyakarta · Informatics' },
  { label: 'Core Craft', value: 'Data Science & ML Systems' },
  { label: 'Main Stack', value: 'Python · SQL · Next.js' },
  { label: 'Status', value: 'Open to Freelance & Intern' },
];

export const SECTION_CHAPTERS: SectionChapter[] = [
  { id: 'home', code: '01', label: 'Hero' },
  { id: 'about', code: '02', label: 'About' },
  { id: 'focus', code: '03', label: 'Focus' },
  { id: 'projects', code: '04', label: 'Projects' },
  { id: 'certificates', code: '05', label: 'Certificates' },
  { id: 'contact', code: '06', label: 'Contact' },
];

export const CERTIFICATES: CertificateItem[] = [
  {
    id: 'fundamental-analisis-data',
    number: '01',
    credentialId: 'EYX4QNRGJPDL',
    category: 'data',
    categoryLabel: 'Data & Python',
    title: 'Belajar Fundamental Analisis Data',
    issuer: 'Dicoding Indonesia',
    issuedDate: '27 April 2026',
    validUntil: '27 April 2029',
    summary:
      'Menjalankan seluruh tahapan analisis data menggunakan Python mulai dari data wrangling, exploratory data analysis, hingga penyajian dashboard interaktif untuk menjawab tantangan bisnis.',
    previewImage: '/assets/certificates/fundamental-analisis-data.webp',
    pdfUrl: '/certificates/fundamental-analisis-data.pdf',
    verifyUrl: 'https://www.dicoding.com/certificates/EYX4QNRGJPDL',
  },
  {
    id: 'machine-learning-pemula',
    number: '02',
    credentialId: '1OP8RNR2LZQK',
    category: 'ml',
    categoryLabel: 'ML & Data Science',
    title: 'Belajar Machine Learning untuk Pemula',
    issuer: 'Dicoding Indonesia',
    issuedDate: '04 April 2026',
    validUntil: '04 April 2029',
    summary:
      'Mengembangkan model machine learning berstandar industri untuk tugas klasifikasi, regresi, dan clustering pada data tabular.',
    previewImage: '/assets/certificates/machine-learning-pemula.webp',
    pdfUrl: '/certificates/machine-learning-pemula.pdf',
    verifyUrl: 'https://www.dicoding.com/certificates/1OP8RNR2LZQK',
  },
  {
    id: 'matematika-data-science',
    number: '03',
    credentialId: 'QLZ99E3MMZ5D',
    category: 'ml',
    categoryLabel: 'ML & Data Science',
    title: 'Belajar Matematika untuk Data Science',
    issuer: 'Dicoding Indonesia',
    issuedDate: '29 Mei 2026',
    validUntil: '29 Mei 2029',
    summary:
      'Membangun fondasi matematika untuk data science dan AI/ML meliputi analisis univariat, multivariat, aljabar linear, probabilitas, dan implementasinya dengan Python.',
    previewImage: '/assets/certificates/matematika-data-science.webp',
    pdfUrl: '/certificates/matematika-data-science.pdf',
    verifyUrl: 'https://www.dicoding.com/certificates/QLZ99E3MMZ5D',
  },
  {
    id: 'dasar-data-science',
    number: '04',
    credentialId: 'N9ZONED5RXG5',
    category: 'ml',
    categoryLabel: 'ML & Data Science',
    title: 'Belajar Dasar Data Science',
    issuer: 'Dicoding Indonesia',
    issuedDate: '18 Februari 2026',
    validUntil: '18 Februari 2029',
    summary:
      'Memahami fondasi ekosistem Data Science, metodologi pengolahan data terstruktur, serta praktik analitik data modern.',
    previewImage: '/assets/certificates/dasar-data-science.webp',
    pdfUrl: '/certificates/dasar-data-science.pdf',
    verifyUrl: 'https://www.dicoding.com/certificates/N9ZONED5RXG5',
  },
  {
    id: 'pemrograman-python',
    number: '05',
    credentialId: 'JMZVOWMEOXN9',
    category: 'data',
    categoryLabel: 'Data & Python',
    title: 'Memulai Pemrograman dengan Python',
    issuer: 'Dicoding Indonesia',
    issuedDate: '05 Maret 2026',
    validUntil: '05 Maret 2029',
    summary:
      'Menguasai sintaks, struktur data, control flow, modularisasi, dan tooling Python di VS Code, Jupyter Notebook, serta Google Colaboratory.',
    previewImage: '/assets/certificates/pemrograman-python.webp',
    pdfUrl: '/certificates/pemrograman-python.pdf',
    verifyUrl: 'https://www.dicoding.com/certificates/JMZVOWMEOXN9',
  },
  {
    id: 'dasar-visualisasi-data',
    number: '06',
    credentialId: 'L4PQ9KME7PO1',
    category: 'data',
    categoryLabel: 'Data & Python',
    title: 'Belajar Dasar Visualisasi Data',
    issuer: 'Dicoding Indonesia',
    issuedDate: '20 Februari 2026',
    validUntil: '20 Februari 2029',
    summary:
      'Merancang visualisasi data yang efektif dan informatif sesuai praktik terbaik industri untuk mengomunikasikan insight data.',
    previewImage: '/assets/certificates/dasar-visualisasi-data.webp',
    pdfUrl: '/certificates/dasar-visualisasi-data.pdf',
    verifyUrl: 'https://www.dicoding.com/certificates/L4PQ9KME7PO1',
  },
  {
    id: 'dasar-pengembang-software',
    number: '07',
    credentialId: 'MRZMW3G6LPYQ',
    category: 'engineering',
    categoryLabel: 'Software & Core',
    title: 'Memulai Dasar Pemrograman untuk Menjadi Pengembang Software',
    issuer: 'Dicoding Indonesia',
    issuedDate: '16 Februari 2026',
    validUntil: '16 Februari 2029',
    summary:
      'Standar okupasi Pengembang Software meliputi perancangan diagram alur dan implementasi dasar menggunakan HTML, CSS, dan JavaScript.',
    previewImage: '/assets/certificates/dasar-pengembang-software.webp',
    pdfUrl: '/certificates/dasar-pengembang-software.pdf',
    verifyUrl: 'https://www.dicoding.com/certificates/MRZMW3G6LPYQ',
  },
  {
    id: 'git-dengan-github',
    number: '08',
    credentialId: 'MEPJO5W1WZ3V',
    category: 'engineering',
    categoryLabel: 'Software & Core',
    title: 'Belajar Dasar Git dengan GitHub',
    issuer: 'Dicoding Indonesia',
    issuedDate: '16 Februari 2026',
    validUntil: '16 Februari 2029',
    summary:
      'Mengelola repositori kode maupun dataset menggunakan Git dan berkolaborasi sesuai alur kerja pengembangan industri di GitHub.',
    previewImage: '/assets/certificates/git-dengan-github.webp',
    pdfUrl: '/certificates/git-dengan-github.pdf',
    verifyUrl: 'https://www.dicoding.com/certificates/MEPJO5W1WZ3V',
  },
  {
    id: 'logika-pemrograman-101',
    number: '09',
    credentialId: 'JLX1VQ15GZ72',
    category: 'engineering',
    categoryLabel: 'Software & Core',
    title: 'Pengenalan ke Logika Pemrograman (Programming Logic 101)',
    issuer: 'Dicoding Indonesia',
    issuedDate: '16 Februari 2026',
    validUntil: '16 Februari 2029',
    summary:
      'Menerapkan algoritma, gerbang logika, dan logika pemrograman dasar untuk pemecahan masalah terstruktur.',
    previewImage: '/assets/certificates/logika-pemrograman-101.webp',
    pdfUrl: '/certificates/logika-pemrograman-101.pdf',
    verifyUrl: 'https://www.dicoding.com/certificates/JLX1VQ15GZ72',
  },
  {
    id: 'financial-literacy',
    number: '10',
    credentialId: '6RPNGNOD8Z2M',
    category: 'engineering',
    categoryLabel: 'Software & Core',
    title: 'Introduction to Financial Literacy',
    issuer: 'Dicoding · Coding Camp by DBS Foundation',
    issuedDate: '10 Desember 2025',
    validUntil: '10 Desember 2028',
    summary:
      'Program Coding Camp powered by DBS Foundation 2026 terkait prinsip dasar literasi finansial dan strategi pengambilan keputusan keuangan.',
    previewImage: '/assets/certificates/financial-literacy.webp',
    pdfUrl: '/certificates/financial-literacy.pdf',
    verifyUrl: 'https://www.dicoding.com/certificates/6RPNGNOD8Z2M',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'promethee',
    number: '01',
    category: 'dss',
    type: 'Decision Support System',
    title: 'Decision Support System (PROMETHEE)',
    image: '/assets/promethee.png',
    alt: 'Project Promethee',
    cardTags: ['Python', 'PROMETHEE', 'DSS'],
    detailTags: ['Python', 'PROMETHEE', 'Data Analysis'],
    shortDescription:
      'Sistem Pendukung Keputusan menggunakan metode PROMETHEE untuk perankingan dan analisis multikriteria berbasis Python.',
    summary:
      'Sistem Pendukung Keputusan menggunakan metode PROMETHEE untuk perankingan dan analisis multikriteria berbasis Python.',
    integration:
      'Dapat diintegrasikan dengan aplikasi web Next.js sebagai UI dashboard yang menampilkan hasil analisis keputusan.',
    role: 'Data Modeling & Logic',
    focus: 'Multicriteria Decision Analysis',
    status: 'Algorithm Ready',
    github: 'https://github.com/Rafli0m/Project-Promethee',
    points: [
      'Implementasi algoritma PROMETHEE',
      'Analisis kriteria pembobotan',
      'Pemeringkatan alternatif yang efisien',
    ],
  },
  {
    id: 'fuzzy',
    number: '02',
    category: 'expert',
    type: 'Expert System',
    title: 'Fuzzy Stress Level Detection',
    image: '/assets/project-fuzzy.png',
    alt: 'Fuzzy Stress Level',
    cardTags: ['Python', 'Fuzzy Logic', 'Expert System'],
    detailTags: ['Python', 'Fuzzy Logic', 'Inference System'],
    shortDescription:
      'Sistem pakar berbasis logika Fuzzy untuk menganalisis tingkat stres mahasiswa berdasarkan metrik psikologis.',
    summary:
      'Sistem pakar berbasis logika Fuzzy untuk menganalisis dan mendeteksi tingkat stres mahasiswa berdasarkan data gaya hidup.',
    integration:
      'Dapat digabungkan dengan platform survei mahasiswa berbasis Next.js untuk diagnosis stres otomatis.',
    role: 'Fuzzy Rules & Engine',
    focus: 'Fuzzy inference, stress detection',
    status: 'Core Logic Completed',
    github: 'https://github.com/Rafli0m/fuzzy_stres-level',
    points: [
      'Desain aturan logika fuzzy (fuzzy rules)',
      'Fuzzifikasi dan defuzzifikasi',
      'Penerapan pada metrik kesehatan mental',
    ],
  },
  {
    id: 'tht',
    number: '03',
    category: 'expert',
    type: 'Diagnostic System',
    title: 'THT Expert System',
    image: '/assets/tht.png',
    alt: 'THT Expert System',
    cardTags: ['Python', 'Certainty Factor', 'Flask'],
    detailTags: ['Python', 'Certainty Factor', 'Flask'],
    shortDescription:
      'Sistem pakar diagnosis penyakit THT yang menerapkan algoritma Certainty Factor untuk menangani ketidakpastian.',
    summary:
      'Sistem pakar diagnosis penyakit THT yang menerapkan algoritma Certainty Factor untuk menangani tingkat ketidakpastian gejala.',
    integration:
      'Dilengkapi dengan web backend berbasis Flask yang siap dikonsumsi oleh aplikasi frontend terpisah.',
    role: 'Backend & Knowledge Base',
    focus: 'Medical diagnostic flow',
    status: 'Flask API Ready',
    github: 'https://github.com/Rafli0m/tht-expert-system',
    points: [
      'Basis pengetahuan penyakit THT',
      'Kalkulasi Certainty Factor',
      'Antarmuka berbasis web dengan Flask',
    ],
  },
  {
    id: 'lifestyle',
    number: '04',
    category: 'dss',
    type: 'Data Dashboard',
    title: 'Student Lifestyle Dashboard',
    image: '/assets/lifestyle.png',
    alt: 'Student Lifestyle Dashboard',
    cardTags: ['Data Analysis', 'Dashboard', 'Visualization'],
    detailTags: ['Data Analysis', 'Dashboard', 'Visualization'],
    shortDescription:
      'Dashboard interaktif untuk visualisasi dan eksplorasi data yang berkaitan dengan pola hidup dan kebiasaan belajar.',
    summary:
      'Dashboard interaktif untuk visualisasi dan eksplorasi data yang berkaitan dengan pola hidup, kebiasaan belajar, dan kesejahteraan.',
    integration:
      'Memberikan wawasan analitik yang bisa disajikan ulang melalui dashboard web modern berbasis Next.js.',
    role: 'Data Visualization',
    focus: 'Exploratory Data Analysis',
    status: 'Dashboard Ready',
    github: 'https://github.com/Rafli0m/student-lifestyle-dashboard',
    points: [
      'Pembersihan dan manipulasi data',
      'Pembuatan chart dan grafik interaktif',
      'Identifikasi korelasi kebiasaan belajar',
    ],
  },
  {
    id: 'mindmeter',
    number: '05',
    category: 'ml',
    type: 'Machine Learning',
    title: 'Mindmeter',
    image: '/assets/project-ml.png',
    alt: 'Mindmeter',
    cardTags: ['Data Science', 'Python', 'ML'],
    detailTags: ['Data Science', 'Python', 'ML'],
    shortDescription:
      'Platform untuk mengevaluasi parameter kesejahteraan mental menggunakan analisis data dan machine learning.',
    summary:
      'Platform analisis untuk mengevaluasi parameter kesejahteraan mental menggunakan pendekatan berbasis data dan machine learning.',
    integration: 'Sebagai model backend (data layer) untuk sistem pemantauan psikologi.',
    role: 'Predictive Modeling',
    focus: 'Mental health analytics',
    status: 'Model Evaluation',
    github: 'https://github.com/Rafli0m/Mindmeter',
    points: [
      'Analisis kumpulan data psikologis',
      'Pengembangan model machine learning',
      'Evaluasi performa klasifikasi',
    ],
  },
  {
    id: 'clustering',
    number: '06',
    category: 'ml',
    type: 'Data Clustering',
    title: 'Student Interest Clustering',
    image: '/assets/clustering.png',
    alt: 'Student Interest Clustering',
    cardTags: ['Python', 'K-Means', 'Clustering'],
    detailTags: ['Python', 'K-Means', 'Clustering'],
    shortDescription:
      'Penerapan K-Means clustering untuk mengelompokkan minat mahasiswa berdasarkan data survei guna memahami pola peminatan.',
    summary:
      'Penerapan K-Means clustering untuk mengelompokkan minat mahasiswa berdasarkan data survei guna memahami pola peminatan.',
    integration:
      'Mampu menyuplai data segmentasi pengguna untuk personalisasi konten di web aplikasi.',
    role: 'Unsupervised Learning',
    focus: 'K-Means algorithm, segmentation',
    status: 'Analysis Complete',
    github: 'https://github.com/Rafli0m/student-interest-clustering',
    points: [
      'Eksplorasi data minat mahasiswa',
      'Penentuan nilai K optimal (Elbow method)',
      'Visualisasi hasil klaster',
    ],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    date: '2023 — Present',
    title: 'Ketua Divisi BUMH',
    organization: 'Himpunan Mahasiswa Informatika',
    description:
      'Memimpin dan mengelola kegiatan bisnis serta usaha mahasiswa untuk mendukung program kerja himpunan.',
  },
  {
    date: '2024 — 2025',
    title: 'Remote Work Participant',
    organization: 'Remote Internship Program',
    description:
      'Mengembangkan keterampilan kolaborasi tim virtual dan manajemen proyek digital jarak jauh.',
  },
  {
    date: '2026',
    title: 'Data Scientist Trainee',
    organization: 'Coding Camp 2026 — Data Scientist',
    description:
      'Pelatihan intensif Data Analysis, Data Visualization, Python, dan pemodelan Machine Learning berbasis studi kasus.',
  },
  {
    date: '2026',
    title: 'Project Capstone Developer',
    organization: 'Universitas — Final Year Project',
    description:
      'Mengembangkan solusi perangkat lunak komprehensif dengan integrasi analitik data dan metodologi modern.',
  },
];

export const SOCIAL_LINKS: SocialLink[] = [
  {
    name: 'LinkedIn',
    handle: 'linkedin.com/in/rafli-maulana',
    href: 'https://www.linkedin.com/in/rafli-maulana/',
  },
  {
    name: 'GitHub',
    handle: 'github.com/Rafli0m',
    href: 'https://github.com/Rafli0m',
  },
  {
    name: 'Instagram',
    handle: '@rflii_mlana',
    href: 'https://www.instagram.com/rflii_mlana/',
  },
];
