'use client';

import { useEffect, useState } from 'react';
import { SECTION_CHAPTERS } from '@/data/portfolio';
import { getActiveHomeSectionId } from '@/lib/scroll-spy';

/**
 * Floating editorial chapter rail visible on wide desktop screens on the homepage.
 * Syncs active band state on scroll and supports smooth jumping between chapters.
 */
export default function SectionRail() {
  const [activeId, setActiveId] = useState<string>('home');

  useEffect(() => {
    let ticking = false;

    const updateActive = () => {
      setActiveId(getActiveHomeSectionId());
    };

    const handleScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        updateActive();
        ticking = false;
      });
    };

    updateActive();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className="section-rail" aria-label="Navigasi bagian portofolio">
      <div className="section-rail-line" aria-hidden="true">
        <div className="section-rail-progress" />
      </div>
      {SECTION_CHAPTERS.map((chapter) => {
        const isActive = activeId === chapter.id;
        return (
          <a
            key={chapter.id}
            href={`#${chapter.id}`}
            className={`section-rail-item${isActive ? ' is-active' : ''}`}
            aria-label={`Ke bagian ${chapter.label}`}
            aria-current={isActive ? 'location' : undefined}
          >
            <span className="section-rail-dot" />
            <span className="section-rail-label">
              {chapter.code} · {chapter.label}
            </span>
          </a>
        );
      })}
    </nav>
  );
}
