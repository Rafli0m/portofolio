import {
  CERTIFICATES,
  EDUCATION_ITEMS,
  EXPERIENCES,
  HARD_SKILLS,
  SITE_CONFIG,
  SOCIAL_LINKS,
  SOFT_SKILLS,
  SOFTWARE_TILES,
  type CertificateItem,
} from '@/data/portfolio';
import {
  PROJECTS,
  PROJECT_CATEGORIES,
  type ProjectCategory,
  type ProjectItem,
} from '@/data/projects';

export interface ChatActionLink {
  label: string;
  href: string;
  external?: boolean;
  download?: string;
}

export interface ChatSpecimenCard {
  eyebrow: string;
  title: string;
  description: string;
  tags?: string[];
  href?: string;
  external?: boolean;
}

export interface ChatContext {
  lastProjectId?: string;
  lastTopic?: string;
}

export interface AssistantReply {
  text: string;
  bullets?: string[];
  card?: ChatSpecimenCard;
  actions?: ChatActionLink[];
  suggestions: string[];
  nextContext: ChatContext;
}

export const INITIAL_SUGGESTIONS: string[] = [
  'Siapa Rafli Maulana?',
  'Proyek unggulan',
  'Skill & Tech Stack',
  'Unduh CV & Kontak',
];

export const INITIAL_ASSISTANT_REPLY: Omit<AssistantReply, 'nextContext'> = {
  text: `Halo! Saya asisten virtual portofolio ${SITE_CONFIG.name}. Anda bisa bertanya seputar profil, proyek Data Science & Web, pengalaman, sertifikat, CV, hingga cara berkolaborasi.`,
  suggestions: INITIAL_SUGGESTIONS,
};

const PROJECT_ALIASES: Record<string, string[]> = {
  'aldera-tech': ['aldera', 'aldera tech', 'studio digital', 'portal klien', 'faktur'],
  vector: [
    'vector',
    'radar hama',
    'hama tanaman',
    'webgis',
    'visi komputer',
    'computer vision',
    'kondisi daun',
    'convnext',
    'postgis',
    'onnx',
  ],
  'guardian-lab': [
    'guardian',
    'guardian lab',
    'anti phishing',
    'phishing',
    'keamanan siber',
    'cybersecurity',
    'izin apk',
    'pemeriksaan qr',
  ],
  bloodcare: ['bloodcare', 'blood care', 'donor darah', 'stok darah', 'pendonor', 'rhesus'],
  'assignment-grader': [
    'assignment grader',
    'student assignment',
    'smartgrader',
    'grader',
    'otomasi penilaian',
    'penilaian tugas',
    'tf idf',
    'tfidf',
    'kemiripan teks',
    'pymupdf',
  ],
  moneytrack: [
    'moneytrack',
    'money track',
    'keuangan pribadi',
    'anggaran mahasiswa',
    'target tabungan',
    'arus kas',
  ],
  'indodax-paper-bot': [
    'indodax',
    'paper trading',
    'trading bot',
    'paper bot',
    'order book',
    'simulasi pasar',
    'kripto',
    'crypto',
  ],
  promethee: ['promethee', 'multikriteria', 'perankingan', 'net flow'],
  fuzzy: ['fuzzy', 'mamdani', 'fuzzy stress', 'defuzzifikasi', 'fuzzifikasi', '81 aturan'],
  tht: ['tht', 'penyakit tht', 'certainty factor', 'expertcare', 'diagnosis tht'],
  mindmeter: [
    'mindmeter',
    'mind meter',
    'kesejahteraan mental',
    'kesehatan mental',
    'mental health',
    'gradient boosting',
    'hist gradient',
  ],
};

const CATEGORY_KEYWORDS: Record<ProjectCategory, string[]> = {
  ml: ['machine learning', 'ml', 'data science', 'prediksi', 'klasifikasi', 'clustering', 'visi komputer'],
  expert: ['sistem pakar', 'expert system', 'diagnosis', 'inferensi'],
  dss: ['decision support', 'spk', 'dss', 'pendukung keputusan', 'keputusan'],
  apps: ['aplikasi web', 'mobile', 'flutter', 'laravel', 'portal', 'fullstack', 'full stack'],
  tools: ['otomasi', 'automation', 'keamanan', 'security', 'bot', 'simulasi'],
};

const TECH_FILTER_KEYWORDS: { label: string; terms: string[]; matchTags: string[] }[] = [
  {
    label: 'Python & Data/ML',
    terms: ['python', 'flask', 'fastapi', 'scikit', 'pandas'],
    matchTags: ['Python', 'Flask', 'FastAPI', 'Data Science', 'ML', 'scikit-learn'],
  },
  {
    label: 'Next.js & TypeScript',
    terms: ['next js', 'nextjs', 'typescript', 'react'],
    matchTags: ['Next.js', 'TypeScript', 'React'],
  },
  {
    label: 'Laravel & Flutter',
    terms: ['laravel', 'flutter', 'dart'],
    matchTags: ['Laravel', 'Flutter', 'Dart'],
  },
  {
    label: 'SQL & Database',
    terms: ['sql', 'database', 'postgresql', 'postgis', 'mysql', 'sqlite', 'prisma'],
    matchTags: ['PostgreSQL', 'PostGIS', 'MySQL', 'SQL', 'SQLite', 'Prisma'],
  },
];

function normalizeText(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim();
}

function tokenize(normalized: string): string[] {
  return normalized ? normalized.split(/\s+/) : [];
}

function hasPhrase(paddedText: string, phrase: string): boolean {
  const clean = normalizeText(phrase);
  if (!clean) return false;
  return paddedText.includes(` ${clean} `);
}

function countMatches(paddedText: string, phrases: string[]): number {
  let score = 0;
  for (const phrase of phrases) {
    if (hasPhrase(paddedText, phrase)) {
      score += phrase.includes(' ') ? 3 : 2;
    }
  }
  return score;
}

function editDistance(a: string, b: string): number {
  if (a === b) return 0;
  if (Math.abs(a.length - b.length) > 2) return 3;
  const prev = Array.from({ length: b.length + 1 }, (_, idx) => idx);
  for (let i = 1; i <= a.length; i += 1) {
    let diag = prev[0];
    prev[0] = i;
    for (let j = 1; j <= b.length; j += 1) {
      const temp = prev[j];
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      prev[j] = Math.min(prev[j] + 1, prev[j - 1] + 1, diag + cost);
      diag = temp;
    }
  }
  return prev[b.length];
}

function hasFuzzyToken(tokens: string[], target: string): boolean {
  const cleanTarget = normalizeText(target);
  if (cleanTarget.length < 5 || cleanTarget.includes(' ')) return false;
  return tokens.some(
    (token) => token.length >= 5 && editDistance(token, cleanTarget) <= 1
  );
}

function findMatchingProject(paddedText: string, tokens: string[]): ProjectItem | null {
  let bestProject: ProjectItem | null = null;
  let bestScore = 0;

  for (const project of PROJECTS) {
    let score = 0;
    const normalizedTitle = normalizeText(project.title);
    const normalizedId = normalizeText(project.id);

    if (hasPhrase(paddedText, normalizedTitle)) score += 8;
    if (hasPhrase(paddedText, normalizedId)) score += 7;

    const aliases = PROJECT_ALIASES[project.id] ?? [];
    for (const alias of aliases) {
      if (hasPhrase(paddedText, alias)) {
        score += alias.includes(' ') ? 6 : 5;
      } else if (hasFuzzyToken(tokens, alias)) {
        score += 4;
      }
    }

    if (score > bestScore) {
      bestScore = score;
      bestProject = project;
    }
  }

  return bestScore >= 4 ? bestProject : null;
}

function findMatchingCertificate(paddedText: string): CertificateItem | null {
  const certSpecificPhrases: Record<string, string[]> = {
    'fundamental-analisis-data': ['fundamental analisis data', 'eyx4qnrgjpdl'],
    'machine-learning-pemula': ['machine learning untuk pemula', 'machine learning pemula', '1op8rnr2lzqk'],
    'matematika-data-science': ['matematika untuk data science', 'matematika data science', 'qlz99e3mmz5d'],
    'dasar-data-science': ['dasar data science', 'n9zoned5rxg5'],
    'pemrograman-python': ['memulai pemrograman dengan python', 'sertifikat python', 'jmzvowmeoxn9'],
    'dasar-visualisasi-data': ['dasar visualisasi data', 'visualisasi data', 'l4pq9kme7po1'],
    'dasar-pengembang-software': ['pengembang software', 'mrzmw3g6lpyq'],
    'git-dengan-github': ['dasar git', 'git dengan github', 'mepjo5w1wz3v'],
    'logika-pemrograman-101': ['logika pemrograman', 'programming logic', 'jlx1vq15gz72'],
    'financial-literacy': ['financial literacy', 'literasi finansial', 'dbs foundation', '6rpngnod8z2m'],
  };

  for (const cert of CERTIFICATES) {
    const phrases = certSpecificPhrases[cert.id] ?? [];
    if (phrases.some((phrase) => hasPhrase(paddedText, phrase))) {
      return cert;
    }
  }

  return null;
}

function buildProjectActions(project: ProjectItem): ChatActionLink[] {
  const actions: ChatActionLink[] = [
    {
      label: 'Studi Kasus Lengkap',
      href: `/projects#${project.id}`,
    },
  ];

  if (project.site) {
    actions.push({
      label: 'Buka Situs Live',
      href: project.site,
      external: true,
    });
  }

  if (project.repository) {
    actions.push({
      label: project.repositoryLabel || 'Repositori GitHub',
      href: project.repository,
      external: true,
    });
  }

  return actions;
}

function buildProjectReply(project: ProjectItem): AssistantReply {
  const allTags = Array.from(new Set([...project.cardTags, ...project.detailTags]));
  const otherProjects = PROJECTS.filter((item) => item.id !== project.id);
  const sibling =
    otherProjects.find((item) => item.category === project.category) ?? otherProjects[0];

  return {
    text: `${project.title} adalah proyek ${project.type.toLowerCase()} karya Rafli. ${project.summary}\n\nHasil utama: ${project.outcome}`,
    bullets: project.points,
    card: {
      eyebrow: `PROYEK ${project.number} · ${project.type.toUpperCase()}`,
      title: project.title,
      description: project.integration.description,
      tags: allTags,
      href: `/projects#${project.id}`,
    },
    actions: buildProjectActions(project),
    suggestions: [
      `Teknologi di ${project.title}`,
      sibling ? `Ceritakan ${sibling.title}` : 'Proyek unggulan',
      'Daftar semua proyek',
      'Hubungi Rafli',
    ],
    nextContext: {
      lastProjectId: project.id,
      lastTopic: 'project-detail',
    },
  };
}

function tryProjectFollowUp(
  paddedText: string,
  context: ChatContext
): AssistantReply | null {
  if (!context.lastProjectId) return null;
  if (
    countMatches(paddedText, [
      'proyek',
      'project',
      'projects',
      'lain',
      'lainnya',
      'semua',
      'daftar',
      'sertifikat',
      'pengalaman',
      'pendidikan',
      'kuliah',
      'cv',
      'kontak',
      'rafli',
      'kuasai',
    ]) > 0
  ) {
    return null;
  }

  const project = PROJECTS.find((item) => item.id === context.lastProjectId);
  if (!project) return null;

  const isTechFollowUp =
    countMatches(paddedText, [
      'teknologi',
      'tech',
      'stack',
      'bahasa',
      'framework',
      'tools',
      'pakai apa',
      'arsitektur',
      'integrasi',
    ]) > 0;

  if (isTechFollowUp) {
    const allTags = Array.from(new Set([...project.cardTags, ...project.detailTags]));
    return {
      text: `Pada proyek ${project.title}, Rafli memanfaatkan kombinasi ${allTags.join(', ')}.\n\nDetail integrasi: ${project.integration.description}`,
      actions: buildProjectActions(project),
      suggestions: [
        `Hasil dari ${project.title}`,
        'Proyek unggulan lainnya',
        'Skill & Tech Stack',
      ],
      nextContext: {
        lastProjectId: project.id,
        lastTopic: 'project-tech',
      },
    };
  }

  const isOutcomeFollowUp =
    countMatches(paddedText, [
      'hasil',
      'hasilnya',
      'akurasi',
      'akurasinya',
      'outcome',
      'performa',
      'evaluasi',
      'fitur',
      'fiturnya',
      'peran',
    ]) > 0;

  if (isOutcomeFollowUp) {
    return {
      text: `Pada ${project.title} (peran: ${project.role}), fokus utamanya adalah ${project.focus.toLowerCase()}.\n\nCapaian proyek: ${project.outcome}`,
      bullets: project.points,
      actions: buildProjectActions(project),
      suggestions: [
        'Proyek unggulan lainnya',
        'Pengalaman Rafli',
        'Kolaborasi dengan Rafli',
      ],
      nextContext: {
        lastProjectId: project.id,
        lastTopic: 'project-outcome',
      },
    };
  }

  const isRepoFollowUp =
    countMatches(paddedText, [
      'repo',
      'repositori',
      'source code',
      'kode',
      'demo',
      'linknya',
      'situsnya',
    ]) > 0;

  if (isRepoFollowUp) {
    const repoNote = project.repository
      ? `Tautan ${project.repositoryLabel ? project.repositoryLabel.toLowerCase() : 'repositori'} tersedia langsung di bawah ini.`
      : project.privateSource
        ? 'Kode sumber utama proyek ini bersifat privat, namun Anda dapat membaca rincian arsitektur dan studi kasusnya di halaman proyek.'
        : 'Detail proyek dapat ditinjau pada halaman studi kasus.';

    return {
      text: `Untuk ${project.title} (status: ${project.status}): ${repoNote}`,
      actions: buildProjectActions(project),
      suggestions: ['Daftar semua proyek', 'GitHub Rafli', 'Hubungi Rafli'],
      nextContext: {
        lastProjectId: project.id,
        lastTopic: 'project-links',
      },
    };
  }

  return null;
}

export function getAssistantReply(
  rawInput: string,
  context: ChatContext = {}
): AssistantReply {
  const normalized = normalizeText(rawInput);
  const padded = ` ${normalized} `;
  const tokens = tokenize(normalized);

  if (!normalized) {
    return {
      text: 'Silakan tulis pertanyaan Anda atau pilih salah satu topik cepat di bawah agar saya bisa membantu.',
      suggestions: INITIAL_SUGGESTIONS,
      nextContext: context,
    };
  }

  // 1. Direct match for a specific project
  const matchedProject = findMatchingProject(padded, tokens);
  if (matchedProject) {
    const asksSpecificallyForTech =
      countMatches(padded, ['teknologi di', 'stack di', 'bahasa di']) > 0;
    if (asksSpecificallyForTech) {
      const follow = tryProjectFollowUp(' teknologi ', { lastProjectId: matchedProject.id });
      if (follow) return follow;
    }

    const asksSpecificallyForOutcome =
      countMatches(padded, ['hasil dari', 'akurasi dari', 'fitur dari']) > 0;
    if (asksSpecificallyForOutcome) {
      const follow = tryProjectFollowUp(' hasil ', { lastProjectId: matchedProject.id });
      if (follow) return follow;
    }

    return buildProjectReply(matchedProject);
  }

  // 2. Direct match for a specific certificate
  const matchedCert = findMatchingCertificate(padded);
  if (matchedCert) {
    return {
      text: `Rafli memiliki sertifikat "${matchedCert.title}" yang diterbitkan oleh ${matchedCert.issuer} (${matchedCert.issuedDate}, berlaku hingga ${matchedCert.validUntil}).`,
      card: {
        eyebrow: `SERTIFIKAT ${matchedCert.number} · ID ${matchedCert.credentialId}`,
        title: matchedCert.title,
        description: matchedCert.summary,
        tags: [matchedCert.categoryLabel, matchedCert.issuer],
        href: matchedCert.verifyUrl,
        external: true,
      },
      actions: [
        {
          label: 'Verifikasi Dicoding',
          href: matchedCert.verifyUrl,
          external: true,
        },
        {
          label: 'Lihat PDF Sertifikat',
          href: matchedCert.pdfUrl,
          external: true,
        },
        {
          label: 'Semua Sertifikat',
          href: '/#certificates',
        },
      ],
      suggestions: ['Daftar semua sertifikat', 'Skill & Tech Stack', 'Proyek Data & ML'],
      nextContext: { lastTopic: 'certificate-detail' },
    };
  }

  // 3. Conversational follow-up on the active project
  const followUp = tryProjectFollowUp(padded, context);
  if (followUp) {
    return followUp;
  }

  // 4. Filtered project queries by technology or category when user asks about projects
  const mentionsProjectWord =
    countMatches(padded, ['proyek', 'project', 'projects', 'karya', 'studi kasus', 'aplikasi', 'sistem']) > 0;

  if (mentionsProjectWord) {
    for (const techGroup of TECH_FILTER_KEYWORDS) {
      if (techGroup.terms.some((term) => hasPhrase(padded, term))) {
        const filtered = PROJECTS.filter((project) =>
          [...project.cardTags, ...project.detailTags].some((tag) =>
            techGroup.matchTags.some((target) => tag.toLowerCase() === target.toLowerCase())
          )
        );

        if (filtered.length > 0) {
          return {
            text: `Ada ${filtered.length} proyek pilihan Rafli yang berkaitan dengan ${techGroup.label}:`,
            bullets: filtered.slice(0, 5).map(
              (project) => `${project.title} (${project.cardTags.join(', ')}) — ${project.shortDescription}`
            ),
            actions: [
              { label: 'Jelajahi Semua Proyek', href: '/projects' },
            ],
            suggestions: [
              ...filtered.slice(0, 3).map((project) => `Ceritakan ${project.title}`),
              'Daftar semua proyek',
            ],
            nextContext: { lastProjectId: filtered[0].id, lastTopic: 'projects-filtered' },
          };
        }
      }
    }

    for (const categoryMeta of PROJECT_CATEGORIES) {
      const catTerms = CATEGORY_KEYWORDS[categoryMeta.key];
      if (catTerms.some((term) => hasPhrase(padded, term))) {
        const filtered = PROJECTS.filter((project) => project.category === categoryMeta.key);
        if (filtered.length > 0) {
          return {
            text: `Untuk kategori ${categoryMeta.label}, Rafli memiliki ${filtered.length} proyek pilihan:`,
            bullets: filtered.map(
              (project) => `${project.title} — ${project.shortDescription}`
            ),
            actions: [
              { label: `Lihat Studi Kasus ${categoryMeta.label}`, href: `/projects#${filtered[0].id}` },
            ],
            suggestions: [
              ...filtered.slice(0, 3).map((project) => `Ceritakan ${project.title}`),
              'Skill & Tech Stack',
            ],
            nextContext: { lastProjectId: filtered[0].id, lastTopic: 'projects-category' },
          };
        }
      }
    }
  }

  // 5. Score general portfolio intents
  const intentScores = {
    cv: countMatches(padded, [
      'cv',
      'resume',
      'curriculum vitae',
      'unduh cv',
      'download cv',
      'portofolio pdf',
      'berkas cv',
    ]),
    contact: countMatches(padded, [
      'kontak',
      'contact',
      'hubungi',
      'hubungin',
      'email',
      'alamat email',
      'linkedin',
      'github',
      'instagram',
      'ig',
      'sosmed',
      'sosial media',
      'wa',
      'whatsapp',
      'kirim pesan',
    ]),
    hire: countMatches(padded, [
      'kolaborasi',
      'kerja sama',
      'kerjasama',
      'hire',
      'hiring',
      'rekrut',
      'freelance',
      'magang',
      'intern',
      'internship',
      'jasa',
      'tersedia',
      'availability',
      'open to work',
      'bikin website',
      'buat proyek',
    ]),
    certificates: countMatches(padded, [
      'sertifikat',
      'sertifikasi',
      'certificate',
      'certificates',
      'dicoding',
      'kredensial',
      'credential',
      'lisensi',
      'kursus',
    ]),
    experience: countMatches(padded, [
      'pengalaman',
      'experience',
      'kerja',
      'organisasi',
      'asisten dosen',
      'asdos',
      'mengajar',
      'praktikum',
      'himpunan',
      'bumh',
      'capstone',
      'remote work',
      'trainee',
    ]),
    education: countMatches(padded, [
      'pendidikan',
      'education',
      'kuliah',
      'kampus',
      'universitas',
      'uty',
      'universitas teknologi yogyakarta',
      'jurusan',
      'prodi',
      'informatika',
      'mahasiswa',
      'coding camp',
    ]),
    skills: countMatches(padded, [
      'skill',
      'skills',
      'keahlian',
      'kemampuan',
      'tech stack',
      'stack',
      'teknologi',
      'tools',
      'software',
      'bahasa pemrograman',
      'kuasai',
      'fokus',
      'spesialisasi',
      'bisa apa',
    ]),
    projects: countMatches(padded, [
      'proyek',
      'project',
      'projects',
      'karya',
      'unggulan',
      'studi kasus',
      'pernah buat',
      'daftar proyek',
      'semua proyek',
    ]),
    about: countMatches(padded, [
      'siapa rafli',
      'tentang rafli',
      'profil',
      'profile',
      'perkenalan',
      'tentang',
      'about',
      'siapa',
      'bio',
      'latar belakang',
      'lokasi',
      'domisili',
      'yogyakarta',
      'jogja',
      'rafli maulana',
    ]),
    help: countMatches(padded, [
      'bantuan',
      'help',
      'menu',
      'topik',
      'bisa tanya apa',
      'kamu siapa',
      'asisten',
      'bot',
      'apakah ini ai',
      'cara pakai',
    ]),
    thanks: countMatches(padded, [
      'terima kasih',
      'terimakasih',
      'makasih',
      'thanks',
      'thank you',
      'mantap',
      'keren',
      'bagus',
      'oke siap',
    ]),
    greeting: countMatches(padded, [
      'halo',
      'hai',
      'hi',
      'hello',
      'hey',
      'pagi',
      'siang',
      'sore',
      'malam',
      'assalamualaikum',
      'permisi',
      'tes',
      'p',
    ]),
  };

  // Fuzzy boost for common Indonesian portfolio nouns
  if (hasFuzzyToken(tokens, 'sertifikat')) intentScores.certificates += 2;
  if (hasFuzzyToken(tokens, 'pengalaman')) intentScores.experience += 2;
  if (hasFuzzyToken(tokens, 'pendidikan')) intentScores.education += 2;
  if (hasFuzzyToken(tokens, 'kolaborasi')) intentScores.hire += 2;

  const ranked = (Object.entries(intentScores) as [keyof typeof intentScores, number][])
    .sort((a, b) => b[1] - a[1]);

  const [topIntent, topScore] = ranked[0];

  if (topScore > 0) {
    switch (topIntent) {
      case 'cv': {
        const hasContactToo = intentScores.contact > 0;
        return {
          text: hasContactToo
            ? `CV terbaru ${SITE_CONFIG.name} dapat langsung diunduh dalam format PDF. Untuk komunikasi langsung, Anda juga bisa menghubungi lewat email ${SITE_CONFIG.email} atau formulir kontak di halaman utama.`
            : `Anda dapat mengunduh CV terbaru ${SITE_CONFIG.name} langsung melalui tombol di bawah ini. Di dalamnya terangkum profil akademik, pengalaman Asisten Dosen, keahlian teknis, serta daftar proyek Data Science & Web.`,
          actions: [
            {
              label: 'Unduh CV (PDF)',
              href: SITE_CONFIG.cvUrl,
              download: SITE_CONFIG.cvDownloadName,
            },
            {
              label: 'Formulir Kontak',
              href: '/#contact',
            },
          ],
          suggestions: ['Pengalaman Rafli', 'Proyek unggulan', 'Kontak & Sosial Media'],
          nextContext: { lastTopic: 'cv' },
        };
      }

      case 'contact': {
        const github = SOCIAL_LINKS.find((item) => item.name === 'GitHub');
        const linkedin = SOCIAL_LINKS.find((item) => item.name === 'LinkedIn');
        return {
          text: `Anda bisa menghubungi ${SITE_CONFIG.name} (berdomisili di ${SITE_CONFIG.location}) melalui saluran berikut:`,
          bullets: [
            `Email: ${SITE_CONFIG.email}`,
            ...SOCIAL_LINKS.map((item) => `${item.name}: ${item.handle}`),
          ],
          actions: [
            { label: 'Isi Formulir Kontak', href: '/#contact' },
            { label: 'Kirim Email', href: `mailto:${SITE_CONFIG.email}`, external: true },
            ...(linkedin
              ? [{ label: 'LinkedIn', href: linkedin.href, external: true }]
              : []),
            ...(github
              ? [{ label: 'GitHub', href: github.href, external: true }]
              : []),
          ],
          suggestions: ['Status kolaborasi / freelance', 'Unduh CV Rafli', 'Proyek unggulan'],
          nextContext: { lastTopic: 'contact' },
        };
      }

      case 'hire': {
        return {
          text: `Saat ini status Rafli adalah "${SITE_CONFIG.availability}" — terbuka untuk kolaborasi proyek freelance, riset/pengembangan prototipe, maupun kesempatan magang (internship).`,
          bullets: [
            'Analisis Data, EDA & Visualisasi Dashboard',
            'Pemodelan Machine Learning (Klasifikasi, Clustering, Visi Komputer)',
            'Sistem Pakar (Fuzzy Logic, Certainty Factor) & SPK (PROMETHEE)',
            'Pengembangan Aplikasi Web Modern (Python/Flask/FastAPI & Next.js)',
          ],
          actions: [
            { label: 'Diskusikan Proyek', href: '/#contact' },
            {
              label: 'Unduh CV (PDF)',
              href: SITE_CONFIG.cvUrl,
              download: SITE_CONFIG.cvDownloadName,
            },
          ],
          suggestions: ['Kontak & Sosial Media', 'Proyek unggulan', 'Pengalaman Rafli'],
          nextContext: { lastTopic: 'hire' },
        };
      }

      case 'certificates': {
        return {
          text: `Rafli telah mengantongi ${CERTIFICATES.length} sertifikat kompetensi terverifikasi dari Dicoding Indonesia dan program Coding Camp powered by DBS Foundation, mencakup bidang Machine Learning, Analisis Data Python, dan Rekayasa Perangkat Lunak:`,
          bullets: CERTIFICATES.slice(0, 6).map(
            (cert) => `${cert.title} (${cert.categoryLabel} · ID ${cert.credentialId})`
          ),
          actions: [
            { label: 'Lihat Galeri Sertifikat', href: '/#certificates' },
          ],
          suggestions: [
            'Belajar Fundamental Analisis Data',
            'Belajar Machine Learning untuk Pemula',
            'Matematika untuk Data Science',
            'Skill & Tech Stack',
          ],
          nextContext: { lastTopic: 'certificates' },
        };
      }

      case 'experience': {
        return {
          text: 'Berikut rekam jejak pengalaman akademik, pelatihan intensif, dan organisasi Rafli Maulana:',
          bullets: EXPERIENCES.map(
            (exp) => `${exp.title} — ${exp.organization} (${exp.date}): ${exp.description}`
          ),
          actions: [
            { label: 'Lihat Profil Lengkap', href: '/#about' },
            {
              label: 'Unduh CV (PDF)',
              href: SITE_CONFIG.cvUrl,
              download: SITE_CONFIG.cvDownloadName,
            },
          ],
          suggestions: ['Pendidikan Rafli', 'Sertifikat kompetensi', 'Proyek unggulan'],
          nextContext: { lastTopic: 'experience' },
        };
      }

      case 'education': {
        return {
          text: `${SITE_CONFIG.name} adalah mahasiswa aktif Informatika di Universitas Teknologi Yogyakarta dengan fokus pada Data Science, Machine Learning, dan Sistem Cerdas.`,
          bullets: EDUCATION_ITEMS.map(
            (edu) => `${edu.title} — ${edu.institution} (${edu.period})`
          ),
          actions: [
            { label: 'Bagian Tentang Saya', href: '/#about' },
          ],
          suggestions: ['Pengalaman Asisten Dosen', 'Sertifikat kompetensi', 'Proyek unggulan'],
          nextContext: { lastTopic: 'education' },
        };
      }

      case 'skills': {
        const coreTools = SOFTWARE_TILES.map((tile) => `${tile.name} (${tile.subtitle})`).join(', ');
        return {
          text: `Keahlian utama Rafli berfokus pada pengolahan data, pemodelan Machine Learning, sistem cerdas, dan pengembangan aplikasi web.`,
          bullets: [
            `Keahlian Teknis: ${HARD_SKILLS.map((item) => item.label).join(', ')}`,
            `Perangkat & Stack: ${coreTools}`,
            `Soft Skills: ${SOFT_SKILLS.map((item) => item.label).join(', ')}`,
          ],
          actions: [
            { label: 'Lihat Fokus & Keahlian', href: '/#focus' },
            { label: 'Lihat Proyek Terkait', href: '/#projects' },
          ],
          suggestions: [
            'Proyek dengan Python',
            'Proyek dengan Next.js',
            'Sertifikat kompetensi',
            'Unduh CV Rafli',
          ],
          nextContext: { lastTopic: 'skills' },
        };
      }

      case 'projects': {
        const featured = ['vector', 'mindmeter', 'aldera-tech', 'fuzzy', 'promethee']
          .map((id) => PROJECTS.find((item) => item.id === id))
          .filter((item): item is ProjectItem => Boolean(item));

        return {
          text: `Portofolio ini memuat ${PROJECTS.length} proyek pilihan di ${PROJECT_CATEGORIES.length} bidang (${PROJECT_CATEGORIES.map((c) => c.label).join(', ')}). Berikut beberapa sorotan utamanya:`,
          bullets: featured.map(
            (project) => `${project.title} (${project.type}) — ${project.shortDescription}`
          ),
          actions: [
            { label: 'Halaman Studi Kasus', href: '/projects' },
            { label: 'Galeri Proyek Beranda', href: '/#projects' },
          ],
          suggestions: [
            'Ceritakan Vector',
            'Ceritakan MindMeter',
            'Ceritakan Aldera Tech',
            'Proyek Sistem Pakar',
          ],
          nextContext: { lastTopic: 'projects' },
        };
      }

      case 'about': {
        return {
          text: `${SITE_CONFIG.helloParagraphs[0]}\n\n${SITE_CONFIG.helloParagraphs[1]}`,
          bullets: [
            `Domisili: ${SITE_CONFIG.location}`,
            `Status: ${SITE_CONFIG.availability} (Freelance & Internship)`,
            `Rekam Karya: ${PROJECTS.length} proyek pilihan & ${CERTIFICATES.length} sertifikat terverifikasi`,
          ],
          actions: [
            { label: 'Kenali Lebih Lanjut', href: '/#about' },
            {
              label: 'Unduh CV (PDF)',
              href: SITE_CONFIG.cvUrl,
              download: SITE_CONFIG.cvDownloadName,
            },
          ],
          suggestions: ['Proyek unggulan', 'Pengalaman Rafli', 'Skill & Tech Stack', 'Hubungi Rafli'],
          nextContext: { lastTopic: 'about' },
        };
      }

      case 'help': {
        return {
          text: 'Saya adalah asisten AI portofolio Rafli Maulana yang siap membantu Anda menjelajahi karya, keahlian, dan profil Rafli secara instan. Anda dapat menanyakan:',
          bullets: [
            'Profil, pendidikan di UTY, & pengalaman (termasuk Asisten Dosen)',
            'Detail 11 proyek spesifik (misal: Vector, MindMeter, Aldera Tech, Fuzzy, PROMETHEE)',
            'Keahlian teknis, bahasa pemrograman, & 10 sertifikat Dicoding',
            'Tautan unduh CV, ketersediaan freelance/magang, & kontak langsung',
          ],
          suggestions: INITIAL_SUGGESTIONS,
          nextContext: { lastTopic: 'help' },
        };
      }

      case 'thanks': {
        return {
          text: 'Sama-sama! Senang bisa membantu Anda menjelajahi portofolio Rafli Maulana. Jika ingin berdiskusi langsung mengenai proyek atau peluang kolaborasi, jangan ragu menghubungi Rafli.',
          actions: [
            { label: 'Hubungi Rafli', href: '/#contact' },
          ],
          suggestions: ['Proyek unggulan', 'Unduh CV Rafli', 'Kontak & Sosial Media'],
          nextContext: context,
        };
      }

      case 'greeting': {
        return {
          text: `Halo! Selamat datang di portofolio ${SITE_CONFIG.name}. Ada topik yang ingin Anda telusuri terlebih dahulu — seperti proyek Data Science & Web, pengalaman, keahlian, atau informasi kontak?`,
          suggestions: INITIAL_SUGGESTIONS,
          nextContext: context,
        };
      }
    }
  }

  // 6. Smart out-of-scope fallback
  return {
    text: `Maaf, saya belum menemukan jawaban spesifik untuk "${rawInput.trim()}" di data portofolio. Saya paling andal menjawab seputar profil Rafli Maulana, proyek (seperti Vector, MindMeter, Aldera Tech, Fuzzy, PROMETHEE), keahlian, sertifikat, CV, serta kontak kolaborasi.`,
    actions: [
      { label: 'Tanya Langsung via Kontak', href: '/#contact' },
      { label: 'Lihat Semua Proyek', href: '/projects' },
    ],
    suggestions: INITIAL_SUGGESTIONS,
    nextContext: context,
  };
}
