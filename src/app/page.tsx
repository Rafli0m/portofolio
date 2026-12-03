import Image from 'next/image';
import Link from 'next/link';
import CertificatesSection from '@/components/CertificatesSection';
import ContactForm from '@/components/ContactForm';
import { ContactQrSvg, FocusCardIcon, HeroDoodles } from '@/components/EditorialIcons';
import Footer from '@/components/Footer';
import Navbar from '@/components/Navbar';
import ProjectsSection from '@/components/ProjectsSection';
import SectionRail from '@/components/SectionRail';
import SectionStrip from '@/components/SectionStrip';
import { SocialIcon } from '@/components/SocialIcon';
import StatCounter from '@/components/StatCounter';
import {
  EDUCATION_ITEMS,
  EXPERIENCES,
  FOCUS_CARDS,
  HARD_SKILLS,
  MARQUEE_ITEMS,
  PROFILE_SPECS,
  SITE_CONFIG,
  SOCIAL_LINKS,
  SOFT_SKILLS,
  SOFTWARE_TILES,
  STATS,
} from '@/data/portfolio';

export default function HomePage() {
  return (
    <div className="editorial-page">
      <div className="page-ambient-grid" aria-hidden="true" />
      <Navbar variant="home" />
      <SectionRail />

      {/* SCREEN 1: FULL-VIEWPORT HERO + KINETIC HORIZON RIBBON */}
      <div className="hero-screen">
        {/* BAND 01: HERO WITH MULTI-LAYER DEPTH PARALLAX */}
        <header className="band hero-band" id="home">
        <div className="hero-bg-name" aria-hidden="true">
          <span
            className="hero-bg-word hero-bg-word-top parallax-layer"
            data-parallax-anchor="top"
            data-parallax-x="-0.14"
            data-parallax-y="-0.08"
            data-parallax-mouse="0.55"
            data-parallax-max="84"
          >
            RAFLI
          </span>
          <span
            className="hero-bg-word hero-bg-word-bottom parallax-layer"
            data-parallax-anchor="top"
            data-parallax-x="0.14"
            data-parallax-y="0.06"
            data-parallax-mouse="-0.55"
            data-parallax-max="84"
          >
            MAULANA
          </span>
        </div>
        <span
          className="ghost-num parallax-layer"
          data-parallax-anchor="top"
          data-parallax-y="-0.22"
          data-parallax-x="-0.06"
          data-parallax-max="120"
          aria-hidden="true"
        >
          01
        </span>
        <span
          className="side-copyright parallax-layer"
          data-parallax-anchor="top"
          data-parallax-y="-0.14"
          aria-hidden="true"
        >
          {SITE_CONFIG.shortMark}
        </span>

        {/* Architectural subtle ambient crosshair markers */}
        <span
          className="ambient-crosshair ambient-crosshair-a parallax-layer"
          data-parallax-anchor="top"
          data-parallax-y="-0.18"
          data-parallax-rot="45"
          aria-hidden="true"
        >
          +
        </span>
        <span
          className="ambient-crosshair ambient-crosshair-b parallax-layer"
          data-parallax-anchor="top"
          data-parallax-y="0.16"
          data-parallax-rot="-35"
          aria-hidden="true"
        >
          +
        </span>

        <div className="container">
          <div className="hero-grid">
            <div className="hero-left">
              <div
                className="parallax-layer hero-entry-stagger hero-entry-1"
                data-parallax-anchor="top"
                data-parallax-y="0.04"
                data-parallax-mouse="-0.3"
                data-parallax-max="32"
              >
                <div className="hero-badge-row">
                  <span className="badge-dot" />
                  <span>{SITE_CONFIG.availability}</span>
                </div>
              </div>

              <div className="hero-doodles hero-entry-stagger hero-entry-2">
                <HeroDoodles />
                <h1 className="hero-poster-lockup" aria-label="Portfolio Rafli Maulana">
                  <span
                    className="poster-quote parallax-layer"
                    data-parallax-anchor="top"
                    data-parallax-y="-0.1"
                    data-parallax-mouse="0.8"
                    aria-hidden="true"
                  >
                    &ldquo;
                  </span>
                  <span
                    className="poster-line-top parallax-layer"
                    data-parallax-anchor="top"
                    data-parallax-y="0.02"
                    data-parallax-mouse="-0.45"
                  >
                    <span className="poster-word">PORTO</span>
                  </span>
                  <span
                    className="poster-pill-badge parallax-layer"
                    data-parallax-anchor="top"
                    data-parallax-y="-0.06"
                    data-parallax-rot="-4"
                    data-parallax-mouse="-1.1"
                    data-base-rotate="-3"
                  >
                    {SITE_CONFIG.roleBadge}
                  </span>
                  <span
                    className="poster-word poster-line-bottom parallax-layer"
                    data-parallax-anchor="top"
                    data-parallax-y="0.05"
                    data-parallax-mouse="-0.3"
                  >
                    FOLIO<span className="poster-dot">.</span>
                  </span>
                </h1>
              </div>

              <div
                className="parallax-layer hero-entry-stagger hero-entry-3"
                data-parallax-anchor="top"
                data-parallax-y="0.06"
                data-parallax-max="36"
              >
                <p className="hero-subtitle">{SITE_CONFIG.roleSubtitle}</p>

                <div className="hero-tags">
                  {['Python', 'Machine Learning', 'Data Analysis', 'Expert System'].map((tag) => (
                    <span key={tag} className="tag-chip">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="hero-cta">
                  <a href="#projects" className="btn-primary">
                    <span>View Projects</span>
                    <span className="material-symbols-outlined">arrow_forward</span>
                  </a>
                  <a
                    href={SITE_CONFIG.cvUrl}
                    className="btn-secondary"
                    id="cv-btn"
                    download={SITE_CONFIG.cvDownloadName}
                  >
                    <span className="material-symbols-outlined">download</span>
                    <span>Download CV</span>
                  </a>
                </div>

                <div className="hero-bottom-meta">
                  <a href="#about" className="hero-name-anchor">
                    <span className="circle-arrow-btn" aria-hidden="true">
                      <span className="material-symbols-outlined">chevron_right</span>
                    </span>
                    <span>{SITE_CONFIG.name}</span>
                  </a>
                  <a href="#about" className="hero-scroll-hint">
                    <span className="scroll-hint-line" aria-hidden="true" />
                    <span>Scroll Parallax</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="hero-right hero-entry-stagger hero-entry-2">
              <div className="hero-portrait-stage">
                <div
                  className="hero-ring parallax-layer"
                  data-parallax-anchor="top"
                  data-parallax-y="-0.14"
                  data-parallax-rot="26"
                  data-parallax-mouse="1.5"
                  data-parallax-max="70"
                  aria-hidden="true"
                />
                <div
                  className="hero-ring-dashed parallax-layer"
                  data-parallax-anchor="top"
                  data-parallax-y="-0.09"
                  data-parallax-rot="-32"
                  data-parallax-mouse="2.0"
                  data-parallax-max="70"
                  aria-hidden="true"
                />
                <div
                  className="hero-amber-block parallax-layer"
                  data-parallax-anchor="top"
                  data-parallax-y="-0.06"
                  data-parallax-mouse="0.7"
                  data-parallax-max="46"
                  aria-hidden="true"
                />
                <div
                  className="hero-portrait-frame parallax-layer"
                  data-parallax-anchor="top"
                  data-parallax-y="0.08"
                  data-parallax-scale="0.045"
                  data-parallax-mouse="-1.1"
                  data-parallax-max="52"
                >
                  <Image
                    src="/assets/profile-hero-final-v2.webp"
                    alt={SITE_CONFIG.name}
                    className="hero-img"
                    id="hero-img"
                    width={900}
                    height={1359}
                    priority
                    sizes="(max-width: 1024px) 320px, 410px"
                  />
                </div>
                <div
                  className="hero-float-card parallax-layer"
                  data-parallax-anchor="top"
                  data-parallax-y="0.15"
                  data-parallax-mouse="-1.8"
                  data-parallax-max="64"
                >
                  <span className="hero-float-num">06+</span>
                  <div className="hero-float-text">
                    <strong>ML &amp; DSS Works</strong>
                    <span>Python · Next.js</span>
                  </div>
                </div>
              </div>
              <p
                className="hero-caption-note parallax-layer"
                data-parallax-anchor="top"
                data-parallax-y="0.06"
              >
                {SITE_CONFIG.heroCaption}
              </p>
            </div>
          </div>
        </div>
      </header>

        {/* EDITORIAL KINETIC RIBBON ANCHORED AT BASE OF HERO SCREEN */}
        <div className="hero-ribbon" aria-hidden="true">
          <div
            className="hero-ribbon-track parallax-layer"
            data-parallax-x="-0.08"
            data-parallax-max="100"
          >
            <div className="marquee-track">
              {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map(
                (item, index) => (
                  <div key={`top-ribbon-${item}-${index}`} style={{ display: 'contents' }}>
                    <span>{item}</span>
                    <span>✦</span>
                  </div>
                )
              )}
            </div>
          </div>
        </div>
      </div>

      <main>
        {/* BAND 02: ABOUT, EDUCATION, SOFTWARE SKILL & EXPERIENCE */}
        <section className="band" id="about">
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

          <SectionStrip label="About" nextHref="#focus" nextLabel="Jump to Core Focus" />

          <div className="container">
            <div className="about-grid">
              <div className="about-left">
                <div className="about-portrait-wrap">
                  <div
                    className="about-portrait-ring parallax-layer"
                    data-parallax-mouse="1.0"
                    aria-hidden="true"
                  />
                  <div
                    className="about-portrait-banner parallax-layer"
                    data-parallax-mouse="0.55"
                    aria-hidden="true"
                  />
                  <div
                    className="about-portrait-card parallax-layer"
                    data-parallax-mouse="-0.85"
                  >
                    <Image
                      src="/assets/profile-about-final-v2.webp"
                      alt={`${SITE_CONFIG.name} portrait`}
                      className="about-portrait-img"
                      width={900}
                      height={1279}
                      sizes="(max-width: 1024px) 320px, 340px"
                    />
                  </div>
                  <span
                    className="about-stamp-badge parallax-layer"
                    data-parallax-mouse="-1.1"
                  >
                    02 · PROFILE
                  </span>
                </div>

                <div className="work-together-box">
                  <a href="#contact" className="qr-amber-holder" aria-label="Jump to Contact Form">
                    <div className="qr-white-box">
                      <ContactQrSvg />
                    </div>
                    <span className="qr-caption">Contact Me</span>
                  </a>

                  <div className="work-together-info">
                    <h3>Let&apos;s Work Together :</h3>
                    <ul className="mini-contact-list">
                      <li>
                        <span className="mini-contact-icon">
                          <span className="material-symbols-outlined">mail</span>
                        </span>
                        <a href={`mailto:${SITE_CONFIG.email}`}>{SITE_CONFIG.email}</a>
                      </li>
                      <li>
                        <span className="mini-contact-icon">
                          <span className="material-symbols-outlined">location_on</span>
                        </span>
                        <span>{SITE_CONFIG.location}</span>
                      </li>
                      {SOCIAL_LINKS.map((social) => (
                        <li key={social.name}>
                          <span className="mini-contact-icon">
                            <span className="material-symbols-outlined">north_east</span>
                          </span>
                          <a href={social.href} target="_blank" rel="noopener noreferrer">
                            {social.handle}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="profile-spec-card">
                  <div className="profile-spec-head">
                    <span className="profile-spec-dot" />
                    <span>DOSSIER SNAPSHOT</span>
                  </div>
                  <dl className="profile-spec-list">
                    {PROFILE_SPECS.map((spec) => (
                      <div key={spec.label} className="profile-spec-row">
                        <dt>{spec.label}</dt>
                        <dd>{spec.value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>

              <div className="about-right">
                <div className="hello-lockup">
                  <span className="hello-quote" aria-hidden="true">
                    &ldquo;
                  </span>
                  <h2 className="hello-title">
                    HELLO<span className="hello-dot">.</span>
                  </h2>
                </div>

                <div className="hello-copy">
                  {SITE_CONFIG.helloParagraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>

                <div className="about-subgrid">
                  <div>
                    <h3 className="editorial-subheading">Education</h3>
                    <div className="education-list">
                      {EDUCATION_ITEMS.map((edu) => (
                        <div key={edu.title} className="education-item">
                          <span className="education-period">{edu.period}</span>
                          <div>
                            <div className="education-title">{edu.title}</div>
                            <div className="education-org">{edu.institution}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="editorial-subheading">Software Skill</h3>
                    <div className="software-grid">
                      {SOFTWARE_TILES.map((tool) => (
                        <div key={tool.name} className="software-tile" title={tool.subtitle}>
                          <div
                            className="software-badge"
                            style={{ backgroundColor: tool.bg, color: tool.fg }}
                          >
                            {tool.code}
                          </div>
                          <span className="software-name">{tool.name}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="editorial-subheading">Working &amp; Org Experience</h3>
                  <div className="exp-grid">
                    {EXPERIENCES.map((exp, index) => (
                      <div key={`${exp.date}-${exp.title}`} className="exp-card">
                        <div className="exp-card-head">
                          <span className="exp-date">{exp.date}</span>
                          <span className="exp-index">0{index + 1}</span>
                        </div>
                        <div className="exp-role">{exp.title}</div>
                        <div className="exp-org">{exp.organization}</div>
                        <p className="exp-desc">{exp.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* BAND 03: TABLE OF CONTENT / CORE FOCUS & SKILLS */}
        <section className="band" id="focus">
          <span
            className="ghost-num parallax-layer"
            data-parallax-y="-0.16"
            data-parallax-x="-0.05"
            data-parallax-max="90"
            aria-hidden="true"
          >
            03
          </span>
          <span
            className="side-copyright parallax-layer"
            data-parallax-y="-0.1"
            aria-hidden="true"
          >
            {SITE_CONFIG.shortMark}
          </span>

          <SectionStrip
            label="Table Of Content"
            nextHref="#projects"
            nextLabel="Jump to Selected Projects"
          />

          <div className="container">
            <div className="toc-header">
              <div
                className="toc-ghost parallax-layer"
                data-parallax-x="-0.18"
                data-parallax-max="90"
                aria-hidden="true"
              >
                &ldquo; TABLE OF CONTENT.
              </div>
              <h2 className="toc-title">
                <span className="toc-quote" aria-hidden="true">
                  &ldquo;
                </span>
                <span>TABLE</span>
                <span
                  className="toc-of-badge parallax-layer"
                  data-parallax-rot="6"
                  data-base-rotate="-4"
                >
                  OF
                </span>
                <span>
                  CONTENT<span className="poster-dot">.</span>
                </span>
              </h2>
            </div>

            <div className="focus-grid">
              {FOCUS_CARDS.map((card, index) => (
                <div
                  key={card.id}
                  className="parallax-layer focus-card-wrap"
                  data-parallax-y={index % 2 === 0 ? '-0.022' : '0.022'}
                  data-parallax-max="12"
                >
                  <Link href={card.href} className="focus-card">
                    <div className="focus-amber-square">
                      <span className="focus-card-index">0{index + 1}</span>
                      <FocusCardIcon iconKey={card.iconKey} />
                      <span className="focus-card-action">
                        <span>Explore</span>
                        <span className="material-symbols-outlined">north_east</span>
                      </span>
                    </div>
                    <div className="focus-card-title">{card.title}</div>
                    <div className="focus-card-sub">{card.subtitle}</div>
                  </Link>
                </div>
              ))}
            </div>

            <StatCounter stats={STATS} />

            <div className="skills-wrapper" id="skills">
              <div className="skill-category">
                <div className="skill-category-head">
                  <h3>Hard Skills</h3>
                  <span className="skill-count-badge">{HARD_SKILLS.length} Core</span>
                </div>
                <div className="skill-list">
                  {HARD_SKILLS.map((skill) => (
                    <span key={skill.label} className="skill-pill">
                      <span className="material-symbols-outlined" aria-hidden="true">
                        {skill.icon}
                      </span>
                      {skill.label}
                    </span>
                  ))}
                </div>
              </div>

              <div className="skill-category">
                <div className="skill-category-head">
                  <h3>Soft Skills</h3>
                  <span className="skill-count-badge">{SOFT_SKILLS.length} Traits</span>
                </div>
                <div className="skill-list">
                  {SOFT_SKILLS.map((skill) => (
                    <span key={skill.label} className="skill-pill">
                      <span className="material-symbols-outlined" aria-hidden="true">
                        {skill.icon}
                      </span>
                      {skill.label}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="marquee-stack">
              <div className="marquee-wrap">
                <div className="marquee-track">
                  {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, index) => (
                    <div key={`${item}-${index}`} style={{ display: 'contents' }}>
                      <span>{item}</span>
                      <span>•</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="marquee-wrap marquee-wrap-outline">
                <div className="marquee-track marquee-track-reverse">
                  {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, index) => (
                    <div key={`rev-${item}-${index}`} style={{ display: 'contents' }}>
                      <span>{item}</span>
                      <span>{'//'}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* BAND 04: SELECTED PROJECTS */}
        <section className="band" id="projects">
          <span
            className="ghost-num parallax-layer"
            data-parallax-y="-0.16"
            data-parallax-x="-0.05"
            data-parallax-max="90"
            aria-hidden="true"
          >
            04
          </span>
          <span
            className="side-copyright parallax-layer"
            data-parallax-y="-0.1"
            aria-hidden="true"
          >
            {SITE_CONFIG.shortMark}
          </span>

          <SectionStrip
            label="Selected Projects"
            nextHref="#certificates"
            nextLabel="Jump to Certifications"
          />

          <div className="container">
            <div className="section-headline-row">
              <h2 className="editorial-section-title">
                SELECTED <span className="editorial-highlight-pill">PROJECTS.</span>
              </h2>
              <Link href="/projects" className="btn-secondary">
                <span>All Technical Details</span>
                <span className="material-symbols-outlined">arrow_forward</span>
              </Link>
            </div>

            <ProjectsSection />
          </div>
        </section>

        {/* BAND 05: VERIFIED CERTIFICATIONS */}
        <section className="band" id="certificates">
          <span
            className="ghost-num parallax-layer"
            data-parallax-y="-0.16"
            data-parallax-x="-0.05"
            data-parallax-max="90"
            aria-hidden="true"
          >
            05
          </span>
          <span
            className="side-copyright parallax-layer"
            data-parallax-y="-0.1"
            aria-hidden="true"
          >
            {SITE_CONFIG.shortMark}
          </span>

          <SectionStrip
            label="Certifications & Credentials"
            nextHref="#contact"
            nextLabel="Jump to Contact"
          />

          <div className="container">
            <div className="section-headline-row">
              <div>
                <h2 className="editorial-section-title">
                  VERIFIED <span className="editorial-highlight-pill">CERTIFICATES.</span>
                </h2>
                <p className="certs-sublead">
                  10 sertifikat kompetensi resmi bidang Data Science, Machine Learning, Python, dan
                  Software Engineering dari Dicoding Indonesia &amp; Coding Camp by DBS Foundation.
                </p>
              </div>
              <div className="certs-badge-summary">
                <span className="material-symbols-outlined" aria-hidden="true">
                  workspace_premium
                </span>
                <span>10 Verified PDFs</span>
              </div>
            </div>

            <CertificatesSection />
          </div>
        </section>

        {/* BAND 06: CONTACT */}
        <section className="band" id="contact">
          <span
            className="ghost-num parallax-layer"
            data-parallax-y="-0.16"
            data-parallax-x="-0.05"
            data-parallax-max="90"
            aria-hidden="true"
          >
            06
          </span>
          <span
            className="side-copyright parallax-layer"
            data-parallax-y="-0.1"
            aria-hidden="true"
          >
            {SITE_CONFIG.shortMark}
          </span>

          <SectionStrip label="Contact" nextHref="#home" nextLabel="Back to Top" />

          <div className="container">
            <div className="contact-inner">
              <div>
                <h2 className="editorial-section-title">
                  LET&apos;S WORK <br />
                  <span className="editorial-highlight-pill">TOGETHER.</span>
                </h2>
                <p className="contact-sub">{SITE_CONFIG.contactSubtitle}</p>

                <div className="contact-info">
                  <div className="info-item">
                    <span className="info-icon-pill">
                      <span className="material-symbols-outlined">mail</span>
                    </span>
                    <a className="contact-email" href={`mailto:${SITE_CONFIG.email}`}>
                      {SITE_CONFIG.email}
                    </a>
                  </div>
                  <div className="info-item">
                    <span className="info-icon-pill">
                      <span className="material-symbols-outlined">location_on</span>
                    </span>
                    <span>{SITE_CONFIG.location}</span>
                  </div>
                </div>

                <div className="social-links">
                  {SOCIAL_LINKS.map((social) => (
                    <a
                      key={social.name}
                      href={social.href}
                      className="social-link"
                      aria-label={social.name}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <SocialIcon name={social.name} />
                    </a>
                  ))}
                </div>
              </div>

              <div className="contact-card">
                <ContactForm />
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer variant="home" />
    </div>
  );
}
