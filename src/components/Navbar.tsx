'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { getActiveHomeSectionId } from '@/lib/scroll-spy';

interface NavbarProps {
  variant?: 'home' | 'projects';
}

const HOME_NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'focus', label: 'Focus' },
  { id: 'projects', label: 'Projects' },
  { id: 'certificates', label: 'Certificates' },
  { id: 'contact', label: 'Contact' },
] as const;

export default function Navbar({ variant = 'home' }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('home');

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
      if (window.innerWidth > 1024) {
        setMenuOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };

    updateOnScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize);
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [variant]);

  const handleAnchorClick = (event: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    setMenuOpen(false);

    if (variant !== 'home') return;

    const target = document.getElementById(sectionId);
    if (!target) return;

    event.preventDefault();
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  };

  return (
    <nav className={`navbar${scrolled ? ' scrolled' : ''}`} id="navbar">
      <div className="navbar-inner">
        <Link
          href={variant === 'home' ? '#home' : '/#home'}
          className="nav-brand"
          aria-label="Rafli Maulana home"
          onClick={(event) => handleAnchorClick(event, 'home')}
        >
          <span className="brand-dots" aria-hidden="true">
            <span className="brand-dot-dark" />
            <span className="brand-dot-amber" />
          </span>
          <span className="brand-wordmark">RAFLI.M</span>
        </Link>

        <ul className={`nav-links${menuOpen ? ' open' : ''}`} id="nav-links">
          {variant === 'home' ? (
            <>
              {HOME_NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className={`nav-link${activeSection === item.id ? ' active' : ''}`}
                    data-section={item.id}
                    onClick={(event) => handleAnchorClick(event, item.id)}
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
                  onClick={(event) => handleAnchorClick(event, 'contact')}
                >
                  Hire Me
                </a>
              </li>
            </>
          ) : (
            <>
              <li>
                <Link href="/#home" className="nav-link" onClick={() => setMenuOpen(false)}>
                  Home
                </Link>
              </li>
              <li>
                <Link href="/#about" className="nav-link" onClick={() => setMenuOpen(false)}>
                  About
                </Link>
              </li>
              <li>
                <Link
                  href="/#projects"
                  className="nav-link active"
                  onClick={() => setMenuOpen(false)}
                >
                  Projects
                </Link>
              </li>
              <li>
                <Link href="/#certificates" className="nav-link" onClick={() => setMenuOpen(false)}>
                  Certificates
                </Link>
              </li>
              <li>
                <Link href="/#contact" className="nav-link" onClick={() => setMenuOpen(false)}>
                  Contact
                </Link>
              </li>
              <li className="nav-hire-item">
                <Link
                  href="/#contact"
                  className="btn-hire"
                  id="hire-btn"
                  onClick={() => setMenuOpen(false)}
                >
                  Hire Me
                </Link>
              </li>
            </>
          )}
        </ul>

        <button
          className={`hamburger${menuOpen ? ' is-open' : ''}`}
          id="hamburger"
          type="button"
          aria-label="Toggle menu"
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
