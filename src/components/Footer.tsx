import Link from 'next/link';
import { SITE_CONFIG, SOCIAL_LINKS } from '@/data/portfolio';

interface FooterProps {
  variant?: 'home' | 'projects';
}

export default function Footer({ variant = 'home' }: FooterProps) {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <span className="brand-dots" aria-hidden="true">
            <span className="brand-dot-dark" />
            <span className="brand-dot-amber" />
          </span>
          <span className="brand-wordmark">RAFLI.M</span>
        </div>
        <div className="footer-copy">{SITE_CONFIG.footerCopy}</div>
        <ul className="footer-links">
          {variant === 'home' ? (
            <>
              {SOCIAL_LINKS.map((item) => (
                <li key={item.name}>
                  <a href={item.href} target="_blank" rel="noopener noreferrer">
                    {item.name}
                  </a>
                </li>
              ))}
              <li>
                <a href="#home" className="footer-top-link">
                  Ke Atas ↑
                </a>
              </li>
            </>
          ) : (
            <>
              <li>
                <Link href="/#projects">Proyek</Link>
              </li>
              <li>
                <Link href="/#contact">Kontak</Link>
              </li>
            </>
          )}
        </ul>
      </div>
    </footer>
  );
}
