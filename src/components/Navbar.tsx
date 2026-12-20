'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { SECTION_CHAPTERS } from '@/data/portfolio';
import { getActiveHomeSectionId } from '@/lib/scroll-spy';

interface NavbarProps {
  variant?: 'home' | 'projects';
}

export default function Navbar({ variant = 'home' }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('home');
  const menuToggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let ticking = false;

    const updateOnScroll = () => {
      setScrolled(window.scrollY > 24);

      if (variant === 'home') {
        setActiveSection(getActiveHomeSectionId());
      }
    };

    const handleScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        updateOnScroll();
        ticking = false;
      });
    };

    const handleResize = () => {
      if (window.innerWidth > 720) {
        setMenuOpen(false);
      }
    };

    updateOnScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
    };
  }, [variant]);

  return (
    <nav
      className={`navbar${scrolled ? ' scrolled' : ''}`}
      id="navbar"
      aria-label="Navigasi utama"
      onKeyDown={(event) => {
        if (event.key === 'Escape' && menuOpen) {
          setMenuOpen(false);
          menuToggleRef.current?.focus();
        }
      }}
    >
      <div className="navbar-inner">
        <ul className={`nav-links${menuOpen ? ' open' : ''}`} id="nav-links">
          {variant === 'home' ? (
            <>
              {SECTION_CHAPTERS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className={`nav-link${activeSection === item.id ? ' active' : ''}`}
                    data-section={item.id}
                    aria-current={activeSection === item.id ? 'location' : undefined}
                    onClick={() => setMenuOpen(false)}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li className="nav-hire-item">
                <a
                  href="#contact"
                  className="btn-hire"
                  id="hire-btn"
                  onClick={() => setMenuOpen(false)}
                >
                  Ajak Kerja Sama
                </a>
              </li>
            </>
          ) : (
            <>
              <li>
                <Link href="/#home" className="nav-link" onClick={() => setMenuOpen(false)}>
                  Beranda
                </Link>
              </li>
              <li>
                <Link href="/#about" className="nav-link" onClick={() => setMenuOpen(false)}>
                  Tentang
                </Link>
              </li>
              <li>
                <Link
                  href="/#projects"
                  className="nav-link active"
                  onClick={() => setMenuOpen(false)}
                >
                  Proyek
                </Link>
              </li>
              <li>
                <Link href="/#certificates" className="nav-link" onClick={() => setMenuOpen(false)}>
                  Sertifikat
                </Link>
              </li>
              <li>
                <Link href="/#contact" className="nav-link" onClick={() => setMenuOpen(false)}>
                  Kontak
                </Link>
              </li>
              <li className="nav-hire-item">
                <Link
                  href="/#contact"
                  className="btn-hire"
                  id="hire-btn"
                  onClick={() => setMenuOpen(false)}
                >
                  Ajak Kerja Sama
                </Link>
              </li>
            </>
          )}
        </ul>

        <button
          ref={menuToggleRef}
          className={`hamburger${menuOpen ? ' is-open' : ''}`}
          id="hamburger"
          type="button"
          aria-label={menuOpen ? 'Tutup menu' : 'Buka menu'}
          aria-controls="nav-links"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
      <div className="nav-progress-track" aria-hidden="true">
        <div className="nav-progress-fill" />
      </div>
    </nav>
  );
}
