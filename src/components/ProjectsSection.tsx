'use client';

import { useMemo, useState, type KeyboardEvent } from 'react';
import { PROJECT_CATEGORIES, PROJECTS, type ProjectCategory, type ProjectItem } from '@/data/projects';
import ModalDialog from '@/components/ModalDialog';
import ProjectLinks from '@/components/ProjectLinks';
import ProjectPreview from '@/components/ProjectPreview';

type FilterKey = 'all' | ProjectCategory;
type DetailTabKey = 'ringkasan' | 'teknis' | 'teknologi';

const MODAL_TABS: { key: DetailTabKey; label: string }[] = [
  { key: 'ringkasan', label: 'Ringkasan' },
  { key: 'teknis', label: 'Sorotan Teknis' },
  { key: 'teknologi', label: 'Teknologi' },
];

const FILTER_OPTIONS: { key: FilterKey; label: string }[] = [
  { key: 'all', label: 'Semua Proyek' },
  ...PROJECT_CATEGORIES,
];

const PREVIEW_RADIUS = 2;

/**
 * Computes signed circular shortest-arc distance around the Rolodex drum
 * so items rotate seamlessly top <-> center <-> bottom in sequential order.
 */
function getRolodexDelta(index: number, activeIndex: number, total: number): number {
  if (total <= 1) return 0;
  let delta = index - activeIndex;
  const half = total / 2;
  if (delta > half) delta -= total;
  if (delta < -half) delta += total;
  // Tie-break exact antipode cleanly below the center stack for top-heavy balance
  if (total % 2 === 0 && delta === -half) delta = half;
  return delta;
}

export default function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<FilterKey>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedId, setSelectedId] = useState<string>(PROJECTS[0].id);
  const [modalProject, setModalProject] = useState<ProjectItem | null>(null);
  const [modalTab, setModalTab] = useState<DetailTabKey>('ringkasan');

  const openModal = (project: ProjectItem) => {
    setModalTab('ringkasan');
    setModalProject(project);
  };

  const handleModalTabKey = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex: number;
    switch (event.key) {
      case 'ArrowLeft':
        nextIndex = (index + MODAL_TABS.length - 1) % MODAL_TABS.length;
        break;
      case 'ArrowRight':
        nextIndex = (index + 1) % MODAL_TABS.length;
        break;
      case 'Home':
        nextIndex = 0;
        break;
      case 'End':
        nextIndex = MODAL_TABS.length - 1;
        break;
      default:
        return;
    }
    event.preventDefault();
    const nextTab = MODAL_TABS[nextIndex].key;
    setModalTab(nextTab);
    document.getElementById(`project-tab-${nextTab}`)?.focus();
  };

  const modalStackTags = useMemo(() => {
    if (!modalProject) return [];
    return Array.from(new Set([...modalProject.detailTags, ...modalProject.cardTags]));
  }, [modalProject]);

  const countFor = (key: FilterKey) =>
    key === 'all' ? PROJECTS.length : PROJECTS.filter((item) => item.category === key).length;

  const trimmedQuery = searchQuery.trim().toLowerCase();
  const isAllFilter = activeFilter === 'all';

  const visibleProjects = useMemo(() => {
    const byCategory = isAllFilter
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeFilter);

    if (!trimmedQuery) return byCategory;

    return byCategory.filter((project) =>
      [project.title, project.type, project.shortDescription, project.focus, ...project.cardTags, ...project.detailTags]
        .join(' ')
        .toLowerCase()
        .includes(trimmedQuery)
    );
  }, [isAllFilter, activeFilter, trimmedQuery]);

  const activeIndexRaw = visibleProjects.findIndex((p) => p.id === selectedId);
  const activeIndex = activeIndexRaw >= 0 ? activeIndexRaw : 0;
  const activeProject: ProjectItem = visibleProjects[activeIndex] ?? PROJECTS[0];
  const totalVisible = visibleProjects.length;

  const handleFilterChange = (key: FilterKey) => {
    setActiveFilter(key);
    const nextPool = key === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === key);
    if (nextPool[0]) {
      setSelectedId(nextPool[0].id);
    }
  };

  const handleStep = (direction: -1 | 1) => {
    if (totalVisible <= 1) return;
    const nextIndex = (activeIndex + direction + totalVisible) % totalVisible;
    setSelectedId(visibleProjects[nextIndex].id);
  };

  return (
    <div className="projects-showcase projects-wheel-showcase">
      {/* TOP FILTER & COMPACT SEARCH ROW */}
      <div className="project-controls-bar">
        <div className="project-filter-bar" role="group" aria-label="Filter proyek berdasarkan kategori">
          {FILTER_OPTIONS.map((option) => {
            const isActive = activeFilter === option.key;
            return (
              <button
                key={option.key}
                type="button"
                aria-pressed={isActive}
                className={`filter-pill${isActive ? ' is-active' : ''}`}
                onClick={() => handleFilterChange(option.key)}
              >
                <span>{option.label}</span>
                <span className="filter-pill-count">{String(countFor(option.key)).padStart(2, '0')}</span>
              </button>
            );
          })}
        </div>

        <div className="project-controls-right">
          <div className="folder-search-console project-stage-search">
            <span className="folder-search-icon material-symbols-outlined" aria-hidden="true">
              search
            </span>
            <input
              type="text"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Cari Python, ML, Fuzzy…"
              aria-label="Cari proyek portofolio"
              className="folder-search-input"
            />
            {searchQuery && (
              <button
                type="button"
                className="folder-search-clear"
                onClick={() => setSearchQuery('')}
                aria-label="Hapus pencarian"
              >
                <span className="material-symbols-outlined" aria-hidden="true">close</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {visibleProjects.length === 0 ? (
        <div className="folder-empty-state">
          <span className="material-symbols-outlined" aria-hidden="true">
            folder_off
          </span>
          <p role="status">Tidak ada proyek yang cocok dengan pencarian &ldquo;{searchQuery}&rdquo;.</p>
          <button type="button" className="btn-secondary" onClick={() => setSearchQuery('')}>
            Reset Pencarian
          </button>
        </div>
      ) : (
        <div className="wheel-showcase-grid">
          {/* LEFT: EDITORIAL SPECIMEN DOSSIER + ROLODEX DIAL CONTROLLER */}
          <div className="wheel-dossier-panel">
            <div className="wheel-dossier-content">
              <div className="wheel-numeral-row">
                <span className="wheel-big-num" aria-hidden="true">
                  {activeProject.number}
                </span>
                <div className="wheel-numeral-meta">
                  <span className="wheel-kicker-pill">{activeProject.type}</span>
                  <span className="wheel-sub-focus">
                    {activeProject.role} · {activeProject.status}
                  </span>
                </div>
              </div>

              <h3 className="wheel-dossier-title">{activeProject.title}</h3>
              <p className="wheel-dossier-desc">{activeProject.shortDescription}</p>

              <div className="wheel-focus-line">
                <span className="material-symbols-outlined" aria-hidden="true">
                  terminal
                </span>
                <span>{activeProject.focus}</span>
              </div>

              <div className="project-tags wheel-dossier-tags">
                {activeProject.cardTags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>

              <div className="wheel-dossier-actions">
                <button
                  type="button"
                  className="btn-project"
                  onClick={(event) => {
                    event.currentTarget.focus({ preventScroll: true });
                    openModal(activeProject);
                  }}
                >
                  <span>Lihat Detail</span>
                  <span className="material-symbols-outlined" aria-hidden="true">visibility</span>
                </button>
                <ProjectLinks project={activeProject} />
              </div>
            </div>

            {/* TACTILE ROLODEX DRUM NAVIGATOR */}
            <div className="wheel-dial-bar" role="group" aria-label="Navigasi proyek pilihan">
              <div className="wheel-dial-arrows">
                <button
                  type="button"
                  className="stage-nav-btn"
                  onClick={() => handleStep(-1)}
                  disabled={totalVisible <= 1}
                  aria-label="Proyek sebelumnya"
                >
                  <span className="material-symbols-outlined" aria-hidden="true">
                    arrow_upward
                  </span>
                </button>
                <button
                  type="button"
                  className="stage-nav-btn"
                  onClick={() => handleStep(1)}
                  disabled={totalVisible <= 1}
                  aria-label="Proyek berikutnya"
                >
                  <span className="material-symbols-outlined" aria-hidden="true">
                    arrow_downward
                  </span>
                </button>
              </div>

              {totalVisible > 6 ? (
                <select
                  className="wheel-dial-select"
                  aria-label="Pilih proyek"
                  value={activeProject.id}
                  onChange={(event) => setSelectedId(event.currentTarget.value)}
                >
                  {visibleProjects.map((project) => (
                    <option key={project.id} value={project.id}>
                      {project.number} · {project.title}
                    </option>
                  ))}
                </select>
              ) : (
                <div className="wheel-dial-dots" role="group" aria-label="Pilih nomor proyek">
                  {visibleProjects.map((project, index) => {
                    const isActive = index === activeIndex;
                    return (
                      <button
                        key={project.id}
                        type="button"
                        aria-pressed={isActive}
                        className={`wheel-dial-pill${isActive ? ' is-active' : ''}`}
                        onClick={() => setSelectedId(project.id)}
                        aria-label={`Pilih proyek ${project.number}: ${project.title}`}
                      >
                        {project.number}
                      </button>
                    );
                  })}
                </div>
              )}

              <span className="wheel-dial-counter">
                {String(activeIndex + 1).padStart(2, '0')} / {String(totalVisible).padStart(2, '0')}
              </span>
            </div>
          </div>

          {/* RIGHT: 3D CYLINDRICAL VERTICAL ROLODEX & PERSPECTIVE FILE STACK */}
          <div className="wheel-drum-column">
            <div
              className="wheel-drum-stage parallax-layer"
              data-parallax-mouse="-0.4"
              data-parallax-y="0.022"
              data-parallax-max="16"
            >
              <div className="wheel-drum-halo" aria-hidden="true" />
              <div className="wheel-drum-track" role="group" aria-label="Galeri proyek">
                {visibleProjects.map((project, index) => {
                  const delta = getRolodexDelta(index, activeIndex, totalVisible);
                  const absDelta = Math.abs(delta);
                  if (absDelta > PREVIEW_RADIUS) return null;

                  const isActive = delta === 0;
                  const positionState = delta < 0 ? 'is-above' : delta > 0 ? 'is-below' : 'is-front';
                  const zIndex = 30 - absDelta * 6;
                  const parallaxSpeedY = (delta * -0.022).toFixed(3);
                  const parallaxMouse = (delta * 0.45).toFixed(2);

                  return (
                    <div
                      key={project.id}
                      className={`wheel-card-slot parallax-layer ${positionState}`}
                      data-parallax-y={parallaxSpeedY}
                      data-parallax-mouse={parallaxMouse}
                      data-parallax-max="18"
                      style={
                        {
                          '--wheel-delta': delta,
                          '--wheel-abs': absDelta,
                          zIndex,
                        } as React.CSSProperties
                      }
                    >
                      <button
                        type="button"
                        aria-pressed={isActive}
                        className={`wheel-card ${positionState} variant-${index % 2 === 0 ? 'dark' : 'light'}`}
                        tabIndex={-1}
                        onClick={() => setSelectedId(project.id)}
                        aria-label={
                          isActive
                            ? `Proyek aktif ${project.number}: ${project.title}`
                            : `Pilih proyek ${project.number}: ${project.title}`
                        }
                      >
                        <span className="wheel-card-tab">
                          <span className="wheel-tab-num">{project.number}</span>
                          <span>{project.type}</span>
                        </span>

                        <div className="wheel-card-shell">
                          <div className="wheel-card-head">
                            <span className="wheel-card-icon" aria-hidden="true">
                              <span className="material-symbols-outlined">{project.icon}</span>
                            </span>
                            <div className="wheel-card-head-titles">
                              <strong>{project.title}</strong>
                              <span>{project.cardTags.join(' · ')}</span>
                            </div>
                            <span className="wheel-card-badge">{project.status}</span>
                          </div>

                          <div className="wheel-card-screen">
                            <ProjectPreview project={project} sizes="(max-width: 768px) 92vw, 560px" />
                          </div>

                          <div className="wheel-card-foot">
                            <span className="wheel-foot-left">
                              <b>{project.number}</b> · {project.title}
                            </span>
                            <span className="wheel-foot-right" aria-hidden="true">
                              {isActive ? 'PROYEK AKTIF' : 'PILIH PROYEK ↗'}
                            </span>
                          </div>
                        </div>
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {modalProject && (
        <ModalDialog labelledBy="project-modal-title" onClose={() => setModalProject(null)}>
          <div className="project-modal-dialog">
            <div className="project-modal-header">
              <div className="project-modal-heading">
                <span className="project-modal-eyebrow">
                  {modalProject.number} · {modalProject.type}
                </span>
                <h3 id="project-modal-title">{modalProject.title}</h3>
                <p className="project-modal-subtitle">{modalProject.role}</p>
              </div>
              <button
                type="button"
                className="project-modal-close"
                data-dialog-focus
                aria-label="Tutup detail proyek"
                onClick={() => setModalProject(null)}
              >
                <span className="material-symbols-outlined" aria-hidden="true">close</span>
              </button>
            </div>

            <div
              className="project-modal-tabs"
              role="tablist"
              aria-label="Bagian detail proyek"
            >
              {MODAL_TABS.map((tab, index) => {
                const isActive = modalTab === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    role="tab"
                    id={`project-tab-${tab.key}`}
                    aria-selected={isActive}
                    aria-controls={`project-panel-${tab.key}`}
                    tabIndex={isActive ? 0 : -1}
                    className={`project-modal-tab${isActive ? ' is-active' : ''}`}
                    onClick={() => setModalTab(tab.key)}
                    onKeyDown={(event) => handleModalTabKey(event, index)}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="project-modal-body">
              <div className="project-modal-grid">
                <div className="project-modal-copy">
                  <div
                    role="tabpanel"
                    id="project-panel-ringkasan"
                    aria-labelledby="project-tab-ringkasan"
                    hidden={modalTab !== 'ringkasan'}
                    tabIndex={0}
                  >
                    <div className="project-modal-section">
                      <p className="project-modal-lead">{modalProject.summary}</p>
                      <p className="project-modal-note"><strong>Hasil</strong> · {modalProject.outcome}</p>
                      <div className="project-modal-meta-row">
                        <span className="project-modal-status">
                          <span className="material-symbols-outlined" aria-hidden="true">verified</span>
                          {modalProject.status}
                        </span>
                        <ProjectLinks project={modalProject} className="project-modal-repo-link" />
                      </div>
                    </div>
                  </div>

                  <div
                    role="tabpanel"
                    id="project-panel-teknis"
                    aria-labelledby="project-tab-teknis"
                    hidden={modalTab !== 'teknis'}
                    tabIndex={0}
                  >
                    <div className="project-modal-section">
                      <div className="project-modal-specs">
                        <div className="project-modal-spec">
                          <span>Fokus</span>
                          <strong>{modalProject.focus}</strong>
                        </div>
                        <div className="project-modal-spec">
                          <span>Peran</span>
                          <strong>{modalProject.role}</strong>
                        </div>
                      </div>
                      <ul className="project-modal-points">
                        {modalProject.points.map((point) => (
                          <li key={point}>
                            <span className="material-symbols-outlined" aria-hidden="true">check_circle</span>
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div
                    role="tabpanel"
                    id="project-panel-teknologi"
                    aria-labelledby="project-tab-teknologi"
                    hidden={modalTab !== 'teknologi'}
                    tabIndex={0}
                  >
                    <div className="project-modal-section">
                      <div className="project-modal-stack-group">
                        <span className="project-modal-label">Stack &amp; Metode</span>
                        <div className="project-modal-tags">
                          {modalStackTags.map((tag) => (
                            <span key={tag} className="project-modal-tag">
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                      <p className="project-modal-note">
                        <strong>{modalProject.integration.status === 'implemented' ? 'Integrasi tersedia' : 'Rencana integrasi'}</strong>
                        {' · '}{modalProject.integration.description}
                      </p>
                      <div className="project-modal-meta-row">
                        <span className="project-modal-status">
                          <span className="material-symbols-outlined" aria-hidden="true">hub</span>
                          {modalProject.focus}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="project-modal-media">
                  <ProjectPreview
                    project={modalProject}
                    sizes="(max-width: 680px) 90vw, 440px"
                    className="project-modal-image"
                  />
                </div>
              </div>
            </div>
          </div>
        </ModalDialog>
      )}
    </div>
  );
}
