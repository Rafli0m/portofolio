import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Footer from '@/components/Footer';
import Navbar from '@/components/Navbar';
import SectionStrip from '@/components/SectionStrip';
import { PROJECTS, SITE_CONFIG } from '@/data/portfolio';

export const metadata: Metadata = {
  title: 'Project Details — Rafli Maulana',
  description:
    'Detail teknis project Rafli Maulana di bidang Data Science, Machine Learning, Sistem Pakar, Decision Support System, Python, dan Next.js.',
  alternates: {
    canonical: '/projects',
  },
};

export default function ProjectsPage() {
  return (
    <div className="editorial-page">
      <div className="page-ambient-grid" aria-hidden="true" />
      <Navbar variant="projects" />

      <main>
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
              <div
                className="parallax-layer hero-entry-stagger hero-entry-1"
                data-parallax-anchor="top"
                data-parallax-y="0.04"
                data-parallax-max="32"
              >
                <Link href="/#projects" className="detail-back">
                  <span className="material-symbols-outlined">arrow_back</span>
                  Back to Projects
                </Link>
                <h1 className="detail-title">
                  Selected Work,{' '}
                  <span className="editorial-highlight-pill">Built for Real Use.</span>
                </h1>
                <p className="detail-lead">
                  Ringkasan teknis project pilihan yang menonjolkan Python, analisis data, sistem
                  pakar, machine learning, dan integrasi web modern berbasis Next.js.
                </p>
                <div className="detail-actions">
                  <Link href="/#contact" className="btn-primary">
                    <span>Start a Project</span>
                    <span className="material-symbols-outlined">arrow_forward</span>
                  </Link>
                  <Link href="/#focus" className="btn-secondary">
                    <span className="material-symbols-outlined">developer_mode</span>
                    <span>View Skills</span>
                  </Link>
                </div>
              </div>

              <aside className="detail-summary-panel" aria-label="Project summary">
                {[
                  { value: '06', label: 'Selected Projects', depth: '-0.05', mouse: '-0.9' },
                  { value: '02', label: 'Primary Stacks', depth: '0.05', mouse: '0.9' },
                  { value: 'Python', label: 'Data & ML Layer', depth: '-0.03', mouse: '-0.6' },
                  { value: 'Next.js', label: 'Web App & API', depth: '0.06', mouse: '1.1' },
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
            label="Project Index & Case Studies"
            nextHref="/#contact"
            nextLabel="Go to Contact"
          />

          <div className="container">
            <nav className="project-index" aria-label="Project navigation">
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
                  >
                    <div className="project-detail-media">
                      <span className="project-detail-number">{project.number}</span>
                      <div
                        className="parallax-layer project-detail-img-parallax"
                        data-parallax-y={index % 2 === 0 ? '0.065' : '-0.065'}
                        data-parallax-max="24"
                      >
                        <Image
                          src={project.image}
                          alt={project.alt}
                          width={1024}
                          height={1024}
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
                      <p>{project.integration}</p>

                      <dl className="project-meta">
                        <div>
                          <dt>Role</dt>
                          <dd>{project.role}</dd>
                        </div>
                        <div>
                          <dt>Focus</dt>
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
                          Discuss Project
                          <span className="material-symbols-outlined">arrow_forward</span>
                        </Link>
                        {project.github && (
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-code"
                          >
                            View Code
                            <span className="material-symbols-outlined">open_in_new</span>
                          </a>
                        )}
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
