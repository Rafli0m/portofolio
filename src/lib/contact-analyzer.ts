export interface ContactPayload {
  name: string;
  email: string;
  subject?: string;
  message: string;
}

export interface ContactAnalysis {
  category: string;
  priority: number;
  technologies: string[];
  summary: string;
}

const TECH_KEYWORDS: Record<string, string[]> = {
  nextjs: ['next.js', 'nextjs', 'react', 'typescript'],
  python: ['python', 'flask', 'pandas', 'scikit', 'machine learning', 'ml', 'arima'],
  database: ['mysql', 'sql', 'database', 'sqlite', 'postgres'],
  frontend: ['html', 'css', 'javascript', 'ui', 'frontend'],
  dashboard: ['dashboard', 'admin', 'report', 'laporan'],
};

const PROJECT_KEYWORDS: Record<string, string[]> = {
  web_app: ['website', 'web', 'aplikasi', 'sistem', 'backend', 'frontend'],
  data_science: ['data', 'analisis', 'prediksi', 'forecast', 'forecasting', 'model', 'machine learning'],
  collaboration: ['kerja sama', 'kolaborasi', 'freelance', 'project', 'hire'],
};

const URGENT_WORDS = ['urgent', 'cepat', 'segera', 'deadline', 'minggu ini', 'hari ini'];

function normalize(text: string): string {
  return text.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
}

function hasKeyword(text: string, keyword: string): boolean {
  return text.includes(` ${normalize(keyword)} `);
}

function findMatches(text: string, dictionary: Record<string, string[]>): string[] {
  const matches: string[] = [];

  for (const [label, keywords] of Object.entries(dictionary)) {
    if (keywords.some((keyword) => hasKeyword(text, keyword))) {
      matches.push(label);
    }
  }

  return matches;
}

function buildSummary(category: string, technologies: string[], priority: number): string {
  const techText = technologies.length > 0 ? technologies.join(', ') : 'general web/data';
  return `${category} inquiry with ${techText} context. Priority ${priority}/5.`;
}

/**
 * Classifies an incoming contact submission by project category, priority score,
 * and detected technical keywords without requiring an external Python runtime.
 */
export function analyzeContactPayload(payload: Pick<ContactPayload, 'subject' | 'message'>): ContactAnalysis {
  const subject = normalize(payload.subject || '');
  const message = normalize(payload.message || '');
  const combined = ` ${subject} ${message} `;

  const technologies = findMatches(combined, TECH_KEYWORDS);
  const categories = findMatches(combined, PROJECT_KEYWORDS);

  let priority = 1;
  if (URGENT_WORDS.some((word) => hasKeyword(combined, word))) {
    priority += 2;
  }
  if (message.length > 280) {
    priority += 1;
  }
  if (['budget', 'harga', 'biaya'].some((word) => hasKeyword(combined, word))) {
    priority += 1;
  }

  priority = Math.min(priority, 5);
  const category = categories[0] ?? 'general';

  return {
    category,
    priority,
    technologies,
    summary: buildSummary(category, technologies, priority),
  };
}
