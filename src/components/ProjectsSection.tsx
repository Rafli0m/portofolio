'use client';

import { useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { PROJECTS, type ProjectCategory, type ProjectItem } from '@/data/portfolio';

type FilterKey = 'all' | ProjectCategory;

const FILTER_OPTIONS: { key: FilterKey; label: string }[] = [
  { key: 'all', label: 'All Works' },
  { key: 'ml', label: 'Data & ML' },
  { key: 'expert', label: 'Expert System' },
  { key: 'dss', label: 'Decision & BI' },
];

const CURATED_FOLDER_LIMIT = 4;

const FOLDER_ICONS: Record<string, string> = {
  promethee: 'account_tree',
  fuzzy: 'psychology',
  tht: 'medical_services',
  lifestyle: 'analytics',
  mindmeter: 'monitoring',
  clustering: 'bubble_chart',
};

export default function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<FilterKey>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAll, setShowAll] = useState(false);
  const [selectedId, setSelectedId] = useState<string>(PROJECTS[0].id);

  const countFor = (key: FilterKey) =>
    key === 'all' ? PROJECTS.length : PROJECTS.filter((item) => item.category === key).length;

  const trimmedQuery = searchQuery.trim().toLowerCase();
  const isAllFilter = activeFilter === 'all';

  const matchingProjects = useMemo(() => {
    const byCategory = isAllFilter
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeFilter);

    if (!trimmedQuery) return byCategory;

    return byCategory.filter((project) =>
      [project.title, project.type, project.shortDescription, project.focus, ...project.cardTags]
        .join(' ')
        .toLowerCase()
        .includes(trimmedQuery)
    );
  }, [isAllFilter, activeFilter, trimmedQuery]);

  const shouldSliceCurated = isAllFilter && !trimmedQuery && !showAll;
  const visibleFolders = shouldSliceCurated
    ? matchingProjects.slice(0, CURATED_FOLDER_LIMIT)
    : matchingProjects;
  const hiddenFolders = shouldSliceCurated ? matchingProjects.slice(CURATED_FOLDER_LIMIT) : [];

  // Reverse stack visually so backmost sits at top and lowest index sits in front
  const backToFrontFolders = [...visibleFolders].reverse();

  const activeProject: ProjectItem =
    visibleFolders.find((p) => p.id === selectedId) ??
    matchingProjects.find((p) => p.id === selectedId) ??
    visibleFolders[0] ??
    PROJECTS[0];

  const handleFilterChange = (key: FilterKey) => {
    setActiveFilter(key);
    if (key !== 'all') {
      setShowAll(false);
    }
    const nextPool = key === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === key);
    if (nextPool[0]) {
      setSelectedId(nextPool[0].id);
    }
  };

  const handleToggleAll = () => {
    if (showAll) {
      setShowAll(false);
      const section = document.getElementById('projects');
      if (section) {
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        section.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
      }
      return;
    }
    setShowAll(true);
  };

  return (
    <div className="projects-showcase">
      <div className="project-filter-bar" role="tablist" aria-label="Filter projects by category">
        {FILTER_OPTIONS.map((option) => {
          const isActive = activeFilter === option.key;
          return (
            <button
              key={option.key}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`filter-pill${isActive ? ' is-active' : ''}`}
              onClick={() => handleFilterChange(option.key)}
            >
              <span>{option.label}</span>
              <span className="filter-pill-count">{String(countFor(option.key)).padStart(2, '0')}</span>
            </button>
          );
        })}
      </div>

      <div className="projects-folder-layout">
        {/* LEFT: SEARCH CONSOLE + ACTIVE SELECTED FOLDER DOSSIER */}
        <div className="projects-dossier-col">
          <div className="folder-search-console">
            <span className="folder-search-icon material-symbols-outlined" aria-hidden="true">
              search
            </span>
            <input
              type="text"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search projects (e.g. Python, K-Means, Fuzzy)..."
              aria-label="Search portfolio projects"
              className="folder-search-input"
            />
            {searchQuery && (
              <button
                type="button"
                className="folder-search-clear"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search query"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            )}
            <span className="folder-search-count">
              {String(visibleFolders.length).padStart(2, '0')}/0{PROJECTS.length}
            </span>
          </div>

          <article className="project-dossier-card" id={`project-${activeProject.id}`}>
            <div className="project-card-top">
              <span className="project-number">{activeProject.number}</span>
              <span className="project-type-badge">{activeProject.type}</span>
            </div>

            <div className="project-img-wrap">
              <Image
                src={activeProject.image}
                alt={activeProject.alt}
                className="project-img"
                width={1024}
                height={1024}
                sizes="(max-width: 1024px) 100vw, 440px"
              />
              <span className="project-img-corner" aria-hidden="true">
                {activeProject.status}
              </span>
            </div>

            <div className="project-tags">
              {activeProject.cardTags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>

            <h3 className="project-title">{activeProject.title}</h3>
            <p className="project-desc">{activeProject.shortDescription}</p>

            <div className="project-footer">
              <Link href={`/projects#${activeProject.id}`} className="btn-project">
                <span>View Detail</span>
                <span className="material-symbols-outlined">open_in_new</span>
              </Link>
              <a
                href={activeProject.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-code"
              >
                <span>GitHub</span>
                <span className="material-symbols-outlined">code</span>
              </a>
            </div>
          </article>

          {isAllFilter && !trimmedQuery && (
            <div className="projects-folder-toggle-panel">
              <div className="archive-deck-eyebrow">
                <span className="archive-deck-dot" />
                <span>
                  {showAll
                    ? `All 0${PROJECTS.length} Project Folders Active`
                    : `+0${hiddenFolders.length} Archived Folders Ready`}
                </span>
              </div>
              {!showAll && (
                <div className="certs-vault-chips">
                  {hiddenFolders.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      className="archive-teaser-chip is-clickable"
                      onClick={() => {
                        setShowAll(true);
                        setSelectedId(item.id);
                      }}
                    >
                      <strong>{item.number}</strong>
                      <span>{item.title}</span>
                    </button>
                  ))}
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
                    ? 'Show Curated Stack (04)'
                    : `Open All 0${PROJECTS.length} Folders (+0${hiddenFolders.length})`}
                </span>
                <span className="material-symbols-outlined" aria-hidden="true">
                  {showAll ? 'unfold_less' : 'folder_open'}
                </span>
              </button>
            </div>
          )}
        </div>

        {/* RIGHT: 3D PERSPECTIVE PARALLAX FOLDER STACK + DISPLAY BEZEL */}
        <div className="projects-folder-stage">
          {visibleFolders.length === 0 ? (
            <div className="folder-empty-state">
              <span className="material-symbols-outlined" aria-hidden="true">
                folder_off
              </span>
              <p>Tidak ada proyek yang cocok dengan pencarian &ldquo;{searchQuery}&rdquo;.</p>
              <button type="button" className="btn-secondary" onClick={() => setSearchQuery('')}>
                Reset Search
              </button>
            </div>
          ) : (
            <div
              className="folder-display-rig parallax-layer"
              data-parallax-y="0.03"
              data-parallax-mouse="-0.45"
              data-parallax-max="24"
            >
              <div className="folder-perspective-stack" role="listbox" aria-label="3D Project Folders">
                {backToFrontFolders.map((project, visualIndex) => {
                  const total = backToFrontFolders.length;
                  const depthRatio = total > 1 ? visualIndex / (total - 1) : 1; // 0 = farthest back, 1 = frontmost
                  const parallaxY = ((depthRatio - 0.5) * 0.065).toFixed(3);
                  const parallaxX = ((0.5 - depthRatio) * 0.038).toFixed(3);
                  const mouseDepth = ((0.5 - depthRatio) * 2.0).toFixed(2);
                  const isActive = project.id === activeProject.id;
                  const shadeClass = `shade-${(total - 1 - visualIndex) % 6}`;
                  const iconName = FOLDER_ICONS[project.id] ?? 'folder';

                  return (
                    <div
                      key={project.id}
                      className={`parallax-layer folder-layer-slot${isActive ? ' is-selected' : ''}`}
                      data-parallax-y={parallaxY}
                      data-parallax-x={parallaxX}
                      data-parallax-mouse={mouseDepth}
                      data-parallax-max="18"
                      style={
                        {
                          '--folder-step': visualIndex,
                          '--folder-back-step': total - 1 - visualIndex,
                          zIndex: visualIndex + 2,
                        } as React.CSSProperties
                      }
                    >
                      <button
                        type="button"
                        role="option"
                        aria-selected={isActive}
                        className={`folder-tab-btn ${shadeClass}${isActive ? ' is-active' : ''}`}
                        onClick={() => setSelectedId(project.id)}
                      >
                        {/* Tab Ear */}
                        <span className="folder-tab-ear">
                          <span className="folder-tab-num">{project.number}</span>
                          <span className="folder-tab-status">{project.type}</span>
                        </span>

                        {/* Folder Body */}
                        <div className="folder-shell-body">
                          <div className="folder-shell-head">
                            <span className="folder-shell-icon-box" aria-hidden="true">
                              <span className="material-symbols-outlined">{iconName}</span>
                            </span>
                            <div className="folder-shell-titles">
                              <span className="folder-shell-kicker">
                                {project.cardTags.join(' · ')}
                              </span>
                              <span className="folder-shell-name">{project.title}</span>
                            </div>
                            <span className="folder-shell-arrow material-symbols-outlined" aria-hidden="true">
                              {isActive ? 'radio_button_checked' : 'north_east'}
                            </span>
                          </div>

                          <div className="folder-shell-prompt">
                            <span className="folder-prompt-chip">
                              <span className="material-symbols-outlined" aria-hidden="true">
                                terminal
                              </span>
                              <span>{project.focus}</span>
                            </span>
                            <span className="folder-prompt-status">{project.status}</span>
                          </div>
                        </div>
                      </button>
                    </div>
                  );
                })}
              </div>

              {/* Minimalist Monochrome Display Monitor Frame & Pedestal */}
              <div className="folder-bezel-frame" aria-hidden="true">
                <div className="folder-bezel-screen-glare" />
                <div className="folder-bezel-bottom-bar">
                  <span>{activeProject.number} · {activeProject.title}</span>
                  <span>{activeProject.cardTags[0]} · READY</span>
                </div>
              </div>
              <div className="folder-bezel-stand" aria-hidden="true">
                <span className="folder-stand-neck" />
                <span className="folder-stand-foot" />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
