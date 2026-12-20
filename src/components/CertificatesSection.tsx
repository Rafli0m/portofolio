'use client';

import { useState } from 'react';
import Image from 'next/image';
import { CERTIFICATES, type CertificateCategory, type CertificateItem } from '@/data/portfolio';
import ModalDialog from '@/components/ModalDialog';

type CertFilterKey = 'all' | CertificateCategory;

const CERT_FILTERS: { key: CertFilterKey; label: string }[] = [
  { key: 'all', label: 'Semua Sertifikat' },
  { key: 'ml', label: 'ML & Data Science' },
  { key: 'data', label: 'Data & Python' },
  { key: 'engineering', label: 'Pengembangan Software' },
];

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
  const [activePreviewCert, setActivePreviewCert] = useState<CertificateItem>(CERTIFICATES[0]);
  const [modalCert, setModalCert] = useState<CertificateItem | null>(null);

  const countFor = (key: CertFilterKey) =>
    key === 'all' ? CERTIFICATES.length : CERTIFICATES.filter((c) => c.category === key).length;

  const isAll = activeFilter === 'all';
  const visibleSlides = isAll
    ? CERTIFICATES
    : CERTIFICATES.filter((item) => item.category === activeFilter);

  const handleFilterChange = (key: CertFilterKey) => {
    setActiveFilter(key);
    const nextPool = key === 'all' ? CERTIFICATES : CERTIFICATES.filter((c) => c.category === key);
    if (nextPool[0]) {
      setActivePreviewCert(nextPool[0]);
    }
  };

  return (
    <div className="certs-showcase">
      <div className="project-filter-bar" role="group" aria-label="Filter sertifikat berdasarkan kategori">
        {CERT_FILTERS.map((option) => {
          const active = activeFilter === option.key;
          return (
            <button
              key={option.key}
              type="button"
              aria-pressed={active}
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
        {/* LEFT STICKY INSPECTOR & QUICK CREDENTIAL DIRECTORY */}
        <aside className="certs-sidebar">
          <div className="certs-inspector-card">
            <div className="certs-inspector-top">
              <span className="cert-category-pill">{activePreviewCert.categoryLabel}</span>
              <span className="cert-id-chip">ID: {activePreviewCert.credentialId}</span>
            </div>

            <div className="certs-inspector-num">{activePreviewCert.number} / {CERTIFICATES.length}</div>
            <h3 className="certs-inspector-title">{activePreviewCert.title}</h3>
            <p className="certs-inspector-meta">
              {activePreviewCert.issuer} · {activePreviewCert.issuedDate} — {activePreviewCert.validUntil}
            </p>
            <p className="certs-inspector-summary">{activePreviewCert.summary}</p>

            <div className="cert-card-actions certs-inspector-actions">
              <button
                type="button"
                className="btn-project"
                onClick={(event) => {
                  event.currentTarget.focus({ preventScroll: true });
                  setModalCert(activePreviewCert);
                }}
              >
                <span>Lihat Sertifikat</span>
                <span className="material-symbols-outlined" aria-hidden="true">visibility</span>
              </button>
              <a
                href={activePreviewCert.verifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-code"
              >
                <span>Verifikasi</span>
                <span className="material-symbols-outlined" aria-hidden="true">verified</span>
              </a>
              <a
                href={activePreviewCert.pdfUrl}
                download
                className="cert-pdf-link"
                aria-label={`Unduh PDF ${activePreviewCert.title}`}
              >
                <span className="material-symbols-outlined" aria-hidden="true">download</span>
                <span>PDF</span>
              </a>
            </div>
          </div>

          <div className="certs-vault-panel">
            <div className="archive-deck-eyebrow">
              <span className="archive-deck-dot" />
              <span>{visibleSlides.length} Sertifikat</span>
            </div>

            <div className="certs-vault-chips">
              {visibleSlides.map((item) => {
                const chipSelected = item.id === activePreviewCert.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    className={`archive-teaser-chip is-clickable${chipSelected ? ' is-selected-chip' : ''}`}
                    aria-pressed={chipSelected}
                    onClick={() => setActivePreviewCert(item)}
                  >
                    <strong>{item.number}</strong>
                    <span>{item.title}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </aside>

        {/* RIGHT CASCADING 3D TILTED PARALLAX SLIDE DECK (ALL VISIBLE) */}
        <div className="certs-cascade-stage" role="group" aria-label="Galeri sertifikat">
          {visibleSlides.map((cert, index) => {
            const pose = CASCADE_POSES[index % CASCADE_POSES.length];
            const isDark = index % 2 === 0;
            const isSelected = cert.id === activePreviewCert.id;

            return (
              <div
                key={cert.id}
                className={`parallax-layer cert-cascade-slot ${pose.shiftClass}${isSelected ? ' is-selected' : ''}`}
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
                    onClick={(event) => {
                      if (isSelected) {
                        event.currentTarget.focus({ preventScroll: true });
                        setModalCert(cert);
                      } else {
                        setActivePreviewCert(cert);
                      }
                    }}
                    aria-label={
                      isSelected
                        ? `Buka pratinjau ${cert.title}`
                        : `Pilih sertifikat ${cert.title}`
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
                            <span>TERBIT</span>
                            <strong>{cert.issuedDate}</strong>
                          </div>
                          <div>
                            <span>BERLAKU HINGGA</span>
                            <strong>{cert.validUntil}</strong>
                          </div>
                        </div>
                        <span className="cert-slide-cta">
                          <span>{isSelected ? 'Buka Pratinjau' : 'Pilih Sertifikat'}</span>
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
                          decoding="async"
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
        <ModalDialog labelledBy="cert-modal-title" onClose={() => setModalCert(null)}>
          <div className="cert-modal-dialog">
            <div className="cert-modal-header">
              <div className="cert-meta-row">
                <span className="cert-category-pill">{modalCert.categoryLabel}</span>
                <span className="cert-id-chip">ID: {modalCert.credentialId}</span>
              </div>
              <button
                type="button"
                className="cert-modal-close"
                data-dialog-focus
                aria-label="Tutup pratinjau sertifikat"
                onClick={() => setModalCert(null)}
              >
                <span className="material-symbols-outlined" aria-hidden="true">close</span>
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
                {modalCert.issuer} · Terbit {modalCert.issuedDate} · Berlaku hingga{' '}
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
                  <span>Verifikasi di Dicoding</span>
                  <span className="material-symbols-outlined" aria-hidden="true">verified</span>
                </a>
                <a href={modalCert.pdfUrl} download className="btn-code">
                  <span>Unduh PDF Sertifikat</span>
                  <span className="material-symbols-outlined" aria-hidden="true">download</span>
                </a>
              </div>
            </div>
          </div>
        </ModalDialog>
      )}
    </div>
  );
}
