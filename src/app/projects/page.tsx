import type { Metadata } from 'next';
import Link from 'next/link';
import Footer from '@/components/Footer';
import Navbar from '@/components/Navbar';
import ProjectLinks from '@/components/ProjectLinks';
import ProjectPreview from '@/components/ProjectPreview';
import SectionStrip from '@/components/SectionStrip';
import { SITE_CONFIG } from '@/data/portfolio';
import { PROJECTS } from '@/data/projects';

const title = 'Studi Kasus Proyek — Rafli Maulana';
const description =
  'Studi kasus proyek Rafli Maulana di bidang aplikasi web dan mobile, analisis data, machine learning, dan otomasi.';

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: '/projects',
  },
  openGraph: {
    title,
    description,
    type: 'website',
    url: '/projects',
    locale: 'id_ID',
    images: [{ url: '/assets/projects/screenshots/aldera-tech.jpg', alt: 'Beranda Aldera Tech' }],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: ['/assets/projects/screenshots/aldera-tech.jpg'],
  },
};

export default function ProjectsPage() {
  return (
    <div className="editorial-page">
      <div className="page-ambient-grid" aria-hidden="true" />
      <Navbar variant="projects" />

      <main id="main-content" tabIndex={-1}>
        <section className="band">
          <span
            className="ghost-num parallax-layer"
            data-parallax-anchor="top"
            data-parallax-y="-0.2"
            data-parallax-x="-0.05"
            data-parallax-max="100"
            aria-hidden="true"
          >
            01
          </span>
          <span
            className="side-copyright parallax-layer"
            data-parallax-anchor="top"
            data-parallax-y="-0.12"
            aria-hidden="true"
          >
            {SITE_CONFIG.shortMark}
          </span>

          <div className="container">
            <div className="detail-hero-grid">
              <div className="hero-entry-stagger hero-entry-1">
                <Link href="/#projects" className="detail-back">
                  <span className="material-symbols-outlined" aria-hidden="true">arrow_back</span>
                  Kembali ke Proyek
                </Link>
                <h1 className="detail-title">
                  <span className="editorial-highlight-pill">Studi Kasus</span>{' '}
                  Proyek Pilihan
                </h1>
                <p className="detail-lead">
                  Telusuri hasil dan teknologi di balik aplikasi web, produk mobile,
                  otomasi, dan proyek machine learning pilihan.
                </p>
                <div className="detail-actions">
                  <Link href="/#contact" className="btn-primary">
                    <span>Diskusikan Proyek</span>
                    <span className="material-symbols-outlined" aria-hidden="true">arrow_forward</span>
                  </Link>
                  <Link href="/#focus" className="btn-secondary">
                    <span className="material-symbols-outlined" aria-hidden="true">developer_mode</span>
                    <span>Lihat Keahlian</span>
                  </Link>
                </div>
              </div>

              <aside className="detail-summary-panel" aria-label="Ringkasan proyek">
                {[
                  { value: String(PROJECTS.length).padStart(2, '0'), label: 'Proyek Pilihan', depth: '-0.05', mouse: '-0.9' },
                  { value: String(new Set(PROJECTS.map(({ category }) => category)).size).padStart(2, '0'), label: 'Kategori Proyek', depth: '0.05', mouse: '0.9' },
                  { value: 'Python', label: 'Analisis Data & ML', depth: '-0.03', mouse: '-0.6' },
                  { value: 'Web & Mobile', label: 'Pengembangan Aplikasi', depth: '0.06', mouse: '1.1' },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="parallax-layer"
                    data-parallax-anchor="top"
                    data-parallax-y={stat.depth}
                    data-parallax-mouse={stat.mouse}
                    data-parallax-max="28"
                  >
                    <div className="detail-summary-item">
                      <strong>{stat.value}</strong>
                      <span>{stat.label}</span>
                    </div>
                  </div>
                ))}
              </aside>
            </div>
          </div>
        </section>

        <section className="band" style={{ paddingTop: 12 }}>
          <span
            className="ghost-num parallax-layer"
            data-parallax-y="-0.16"
            data-parallax-x="-0.04"
            data-parallax-max="90"
            aria-hidden="true"
          >
            02
          </span>
          <span
            className="side-copyright parallax-layer"
            data-parallax-y="-0.1"
            aria-hidden="true"
          >
            {SITE_CONFIG.shortMark}
          </span>

          <SectionStrip
            label="Indeks & Studi Kasus"
            nextHref="/#contact"
            nextLabel="Ke Bagian Kontak"
          />

          <div className="container">
            <nav className="project-index" aria-label="Indeks proyek">
              {PROJECTS.map((project) => (
                <a key={project.id} href={`#${project.id}`}>
                  <span>{project.number}</span>
                  {project.title}
                </a>
              ))}
            </nav>

            <div className="project-detail-list">
              {PROJECTS.map((project, index) => (
                <div
                  key={project.id}
                  className="parallax-layer"
                  data-parallax-y={index % 2 === 0 ? '-0.025' : '0.025'}
                  data-parallax-max="22"
                >
                  <article
                    className={`project-detail-card${index % 2 === 1 ? ' is-reversed' : ''}`}
                    id={project.id}
                    tabIndex={-1}
                  >
                    <div className="project-detail-media">
                      <span className="project-detail-number">{project.number}</span>
                      <div
                        className="parallax-layer project-detail-img-parallax"
                        data-parallax-y={index % 2 === 0 ? '0.065' : '-0.065'}
                        data-parallax-max="24"
                      >
                        <ProjectPreview
                          project={project}
                          sizes="(max-width: 1024px) 100vw, 43vw"
                        />
                      </div>
                    </div>

                    <div className="project-detail-content">
                      <div className="project-detail-type">{project.type}</div>
                      <div className="project-tags">
                        {project.detailTags.map((tag) => (
                          <span key={tag}>{tag}</span>
                        ))}
                      </div>
                      <h2>{project.title}</h2>
                      <p>{project.summary}</p>
                      <p><strong>Hasil</strong> · {project.outcome}</p>
                      <p>
                        <strong>{project.integration.status === 'implemented' ? 'Integrasi tersedia' : 'Rencana integrasi'}</strong>
                        {' · '}{project.integration.description}
                      </p>

                      <dl className="project-meta">
                        <div>
                          <dt>Peran</dt>
                          <dd>{project.role}</dd>
                        </div>
                        <div>
                          <dt>Fokus</dt>
                          <dd>{project.focus}</dd>
                        </div>
                        <div>
                          <dt>Status</dt>
                          <dd>{project.status}</dd>
                        </div>
                      </dl>

                      <ul className="project-points">
                        {project.points.map((point) => (
                          <li key={point}>
                            <span className="material-symbols-outlined" aria-hidden="true">
                              check
                            </span>
                            {point}
                          </li>
                        ))}
                      </ul>

                      <div className="project-detail-actions">
                        <Link href="/#contact" className="btn-project">
                          Diskusikan Proyek
                          <span className="material-symbols-outlined" aria-hidden="true">arrow_forward</span>
                        </Link>
                        <ProjectLinks project={project} />
                      </div>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer variant="projects" />
    </div>
  );
}
