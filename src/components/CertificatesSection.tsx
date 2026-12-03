'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { CERTIFICATES, type CertificateCategory, type CertificateItem } from '@/data/portfolio';

type CertFilterKey = 'all' | CertificateCategory;

const CERT_FILTERS: { key: CertFilterKey; label: string }[] = [
  { key: 'all', label: 'All Credentials' },
  { key: 'ml', label: 'ML & Data Science' },
  { key: 'data', label: 'Data & Python' },
  { key: 'engineering', label: 'Software & Core' },
];

const CURATED_SLIDE_LIMIT = 4;

interface CascadePose {
  baseRot: number;
  rotParallax: number;
  speedX: number;
  speedY: number;
  mouse: number;
  shiftClass: string;
}

const CASCADE_POSES: CascadePose[] = [
  { baseRot: -10, rotParallax: 9, speedX: 0.085, speedY: -0.05, mouse: 1.1, shiftClass: 'shift-right' },
  { baseRot: 8.5, rotParallax: -10, speedX: -0.095, speedY: 0.035, mouse: -1.2, shiftClass: 'shift-left' },
  { baseRot: -2.5, rotParallax: 7, speedX: 0.075, speedY: -0.035, mouse: 0.9, shiftClass: 'shift-right-sm' },
  { baseRot: 11, rotParallax: -11, speedX: -0.09, speedY: 0.045, mouse: -1.3, shiftClass: 'shift-left-sm' },
  { baseRot: -9, rotParallax: 9, speedX: 0.08, speedY: -0.04, mouse: 1.0, shiftClass: 'shift-right' },
  { baseRot: 7.5, rotParallax: -8, speedX: -0.085, speedY: 0.04, mouse: -1.1, shiftClass: 'shift-left' },
];

export default function CertificatesSection() {
  const [activeFilter, setActiveFilter] = useState<CertFilterKey>('all');
  const [showAll, setShowAll] = useState(false);
  const [activePreviewCert, setActivePreviewCert] = useState<CertificateItem>(CERTIFICATES[0]);
  const [modalCert, setModalCert] = useState<CertificateItem | null>(null);

  useEffect(() => {
    if (!modalCert) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setModalCert(null);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [modalCert]);

  const countFor = (key: CertFilterKey) =>
    key === 'all' ? CERTIFICATES.length : CERTIFICATES.filter((c) => c.category === key).length;

  const isAll = activeFilter === 'all';
  const filteredPool = isAll
    ? CERTIFICATES
    : CERTIFICATES.filter((item) => item.category === activeFilter);

  const visibleSlides =
    isAll && !showAll ? filteredPool.slice(0, CURATED_SLIDE_LIMIT) : filteredPool;
  const hiddenSlides = isAll && !showAll ? filteredPool.slice(CURATED_SLIDE_LIMIT) : [];

  const handleFilterChange = (key: CertFilterKey) => {
    setActiveFilter(key);
    if (key !== 'all') {
      setShowAll(false);
    }
    const nextPool = key === 'all' ? CERTIFICATES : CERTIFICATES.filter((c) => c.category === key);
    if (nextPool[0]) {
      setActivePreviewCert(nextPool[0]);
    }
  };

  const handleToggleAll = () => {
    if (showAll) {
      setShowAll(false);
      const section = document.getElementById('certificates');
      if (section) {
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        section.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
      }
      return;
    }
    setShowAll(true);
  };

  return (
    <div className="certs-showcase">
      <div className="project-filter-bar" role="tablist" aria-label="Filter certificates by focus">
        {CERT_FILTERS.map((option) => {
          const active = activeFilter === option.key;
          return (
            <button
              key={option.key}
              type="button"
              role="tab"
              aria-selected={active}
              className={`filter-pill${active ? ' is-active' : ''}`}
              onClick={() => handleFilterChange(option.key)}
            >
              <span>{option.label}</span>
              <span className="filter-pill-count">{String(countFor(option.key)).padStart(2, '0')}</span>
            </button>
          );
        })}
      </div>

      <div className="certs-cascade-layout">
        {/* LEFT STICKY INSPECTOR & ARCHIVE VAULT CONTROLLER */}
        <aside className="certs-sidebar">
          <div className="certs-inspector-card">
            <div className="certs-inspector-top">
              <span className="cert-category-pill">{activePreviewCert.categoryLabel}</span>
              <span className="cert-id-chip">ID: {activePreviewCert.credentialId}</span>
            </div>

            <div className="certs-inspector-num">{activePreviewCert.number} / 10</div>
            <h3 className="certs-inspector-title">{activePreviewCert.title}</h3>
            <p className="certs-inspector-meta">
              {activePreviewCert.issuer} · {activePreviewCert.issuedDate} — {activePreviewCert.validUntil}
            </p>
            <p className="certs-inspector-summary">{activePreviewCert.summary}</p>

            <div className="cert-card-actions certs-inspector-actions">
              <button
                type="button"
                className="btn-project"
                onClick={() => setModalCert(activePreviewCert)}
              >
                <span>Inspect</span>
                <span className="material-symbols-outlined">visibility</span>
              </button>
              <a
                href={activePreviewCert.verifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-code"
              >
                <span>Verify</span>
                <span className="material-symbols-outlined">verified</span>
              </a>
              <a
                href={activePreviewCert.pdfUrl}
                download
                className="cert-pdf-link"
                aria-label={`Download PDF ${activePreviewCert.title}`}
              >
                <span className="material-symbols-outlined">download</span>
                <span>PDF</span>
              </a>
            </div>
          </div>

          {isAll && (
            <div className="certs-vault-panel">
              <div className="archive-deck-eyebrow">
                <span className="archive-deck-dot" />
                <span>
                  {showAll
                    ? `All ${CERTIFICATES.length} Credentials Expanded`
                    : `+0${hiddenSlides.length} More Credentials in Deck`}
                </span>
              </div>

              {!showAll && (
                <div className="certs-vault-chips">
                  {hiddenSlides.map((item) => {
                    const chipSelected = item.id === activePreviewCert.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        className={`archive-teaser-chip is-clickable${chipSelected ? ' is-selected-chip' : ''}`}
                        onClick={() => setActivePreviewCert(item)}
                      >
                        <strong>{item.number}</strong>
                        <span>{item.title}</span>
                      </button>
                    );
                  })}
                </div>
              )}

              <button
                type="button"
                className="btn-archive-toggle certs-vault-toggle"
                aria-expanded={showAll}
                onClick={handleToggleAll}
              >
                <span>
                  {showAll
                    ? 'Show Curated Deck (Top 04)'
                    : `View All ${CERTIFICATES.length} Certificates (+0${hiddenSlides.length})`}
                </span>
                <span className="material-symbols-outlined" aria-hidden="true">
                  {showAll ? 'expand_less' : 'layers'}
                </span>
              </button>
            </div>
          )}
        </aside>

        {/* RIGHT CASCADING 3D TILTED PARALLAX SLIDE DECK */}
        <div className="certs-cascade-stage" aria-label="Parallax credential slide deck">
          {visibleSlides.map((cert, index) => {
            const pose = CASCADE_POSES[index % CASCADE_POSES.length];
            const isDark = index % 2 === 0;
            const isSelected = cert.id === activePreviewCert.id;
            const isExtraItem = isAll && showAll && index >= CURATED_SLIDE_LIMIT;

            return (
              <div
                key={cert.id}
                className={`parallax-layer cert-cascade-slot ${pose.shiftClass}${isSelected ? ' is-selected' : ''}${isExtraItem ? ' is-cascade-in' : ''}`}
                data-parallax-x={pose.speedX}
                data-parallax-y={pose.speedY}
                data-parallax-rot={pose.rotParallax}
                data-base-rotate={pose.baseRot}
                data-parallax-mouse={pose.mouse}
                data-parallax-max="42"
                style={{ zIndex: index + 2 }}
              >
                <article
                  className={`cert-slide-card ${isDark ? 'is-dark' : 'is-light'}${isSelected ? ' is-selected' : ''}`}
                >
                  <button
                    type="button"
                    className="cert-slide-trigger"
                    aria-pressed={isSelected}
                    onClick={() => {
                      if (isSelected) {
                        setModalCert(cert);
                      } else {
                        setActivePreviewCert(cert);
                      }
                    }}
                    aria-label={
                      isSelected
                        ? `Open full preview of ${cert.title}`
                        : `Select certificate ${cert.title}`
                    }
                  >
                    <div className="cert-slide-topbar">
                      <span className="cert-slide-kicker">
                        {cert.number} {'//'} {cert.credentialId}
                      </span>
                      <span className="cert-slide-dots" aria-hidden="true">
                        <span />
                        <span />
                      </span>
                    </div>

                    <div className="cert-slide-inner">
                      <div className="cert-slide-copy">
                        <span className="cert-slide-cat">{cert.categoryLabel}</span>
                        <h3 className="cert-slide-title">{cert.title}</h3>
                        <div className="cert-slide-metrics">
                          <div>
                            <span>ISSUED</span>
                            <strong>{cert.issuedDate}</strong>
                          </div>
                          <div>
                            <span>VALID</span>
                            <strong>{cert.validUntil}</strong>
                          </div>
                        </div>
                        <span className="cert-slide-cta">
                          <span>{isSelected ? 'Selected · Click to Zoom' : 'Select Credential'}</span>
                          <span className="material-symbols-outlined" aria-hidden="true">
                            {isSelected ? 'zoom_in' : 'north_east'}
                          </span>
                        </span>
                      </div>

                      <div className="cert-slide-preview-box">
                        <Image
                          src={cert.previewImage}
                          alt={cert.title}
                          width={1280}
                          height={905}
                          sizes="(max-width: 720px) 88vw, 320px"
                        />
                      </div>
                    </div>
                  </button>
                </article>
              </div>
            );
          })}
        </div>
      </div>

      {modalCert && (
        <div
          className="cert-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-modal-title"
          onClick={() => setModalCert(null)}
        >
          <div className="cert-modal-dialog" onClick={(event) => event.stopPropagation()}>
            <div className="cert-modal-header">
              <div className="cert-meta-row">
                <span className="cert-category-pill">{modalCert.categoryLabel}</span>
                <span className="cert-id-chip">ID: {modalCert.credentialId}</span>
              </div>
              <button
                type="button"
                className="cert-modal-close"
                aria-label="Close certificate preview"
                onClick={() => setModalCert(null)}
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            <div className="cert-modal-preview">
              <Image
                src={modalCert.previewImage}
                alt={modalCert.title}
                width={1280}
                height={905}
                sizes="(max-width: 900px) 95vw, 820px"
              />
            </div>

            <div className="cert-modal-info">
              <h3 id="cert-modal-title">{modalCert.title}</h3>
              <p className="cert-issuer-line">
                {modalCert.issuer} · Issued {modalCert.issuedDate} · Valid until{' '}
                {modalCert.validUntil}
              </p>
              <p className="cert-spotlight-summary">{modalCert.summary}</p>
              <div className="cert-card-actions">
                <a
                  href={modalCert.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-project"
                >
                  <span>Verify at Dicoding</span>
                  <span className="material-symbols-outlined">verified</span>
                </a>
                <a href={modalCert.pdfUrl} download className="btn-code">
                  <span>Download Certificate PDF</span>
                  <span className="material-symbols-outlined">download</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
