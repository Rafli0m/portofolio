import type { FocusCard } from '@/data/portfolio';

export function FocusCardIcon({ iconKey }: { iconKey: FocusCard['iconKey'] }) {
  switch (iconKey) {
    case 'analysis':
      return (
        <svg viewBox="0 0 80 80" width="76" height="76" fill="none" aria-hidden="true">
          <rect x="10" y="14" width="60" height="42" rx="6" fill="#FFFFFF" />
          <rect x="16" y="20" width="48" height="30" rx="3" fill="#0C0C0C" />
          <rect x="22" y="34" width="7" height="12" rx="2" fill="#FFFFFF" />
          <rect x="33" y="27" width="7" height="19" rx="2" fill="#FFFFFF" />
          <rect x="44" y="23" width="7" height="23" rx="2" fill="#FFFFFF" />
          <path
            d="M55 24l4 4-4 4"
            stroke="#FFFFFF"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M32 62h16M40 56v6" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );
    case 'ml':
      return (
        <svg viewBox="0 0 80 80" width="76" height="76" fill="none" aria-hidden="true">
          <circle cx="20" cy="24" r="7" fill="#FFFFFF" />
          <circle cx="20" cy="56" r="7" fill="#FFFFFF" />
          <circle cx="44" cy="40" r="9" fill="#FFFFFF" />
          <circle cx="64" cy="24" r="6" fill="#FFFFFF" />
          <circle cx="64" cy="56" r="6" fill="#FFFFFF" />
          <path
            d="M26 27l12 9M26 53l12-9M51 35l8-8M51 45l8 8"
            stroke="#FFFFFF"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <circle cx="44" cy="40" r="3.5" fill="#0C0C0C" />
        </svg>
      );
    case 'expert':
      return (
        <svg viewBox="0 0 80 80" width="76" height="76" fill="none" aria-hidden="true">
          <rect x="28" y="12" width="24" height="14" rx="4" fill="#FFFFFF" />
          <rect x="10" y="52" width="24" height="14" rx="4" fill="#FFFFFF" />
          <rect x="46" y="52" width="24" height="14" rx="4" fill="#FFFFFF" />
          <path
            d="M40 26v12M40 38H22v14M40 38h18v14"
            stroke="#FFFFFF"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="40" cy="38" r="5" fill="#0C0C0C" stroke="#FFFFFF" strokeWidth="2.5" />
        </svg>
      );
    case 'dss':
      return (
        <svg viewBox="0 0 80 80" width="76" height="76" fill="none" aria-hidden="true">
          <rect x="12" y="14" width="56" height="52" rx="10" fill="#FFFFFF" />
          <rect x="20" y="23" width="24" height="6" rx="3" fill="#0C0C0C" />
          <rect x="20" y="37" width="38" height="6" rx="3" fill="#0C0C0C" opacity="0.55" />
          <rect x="20" y="51" width="30" height="6" rx="3" fill="#0C0C0C" />
          <circle cx="56" cy="26" r="4" fill="#0C0C0C" />
        </svg>
      );
  }
}

export function HeroDoodles() {
  return (
    <>
      <svg
        className="doodle doodle-top-left parallax-layer"
        data-parallax-anchor="top"
        data-parallax-y="-0.14"
        data-parallax-x="-0.06"
        data-parallax-rot="-16"
        data-parallax-mouse="1.4"
        data-base-rotate="-8"
        width="44"
        height="44"
        viewBox="0 0 48 48"
        fill="none"
        aria-hidden="true"
      >
        <rect x="6" y="8" width="36" height="25" rx="4" stroke="currentColor" strokeWidth="1.7" />
        <path d="M18 39h12M24 33v6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        <path
          d="M14 26l6-6 5 4 9-9"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      <svg
        className="doodle doodle-top-right parallax-layer"
        data-parallax-anchor="top"
        data-parallax-y="-0.2"
        data-parallax-x="0.08"
        data-parallax-rot="22"
        data-parallax-mouse="-1.6"
        data-base-rotate="12"
        width="48"
        height="48"
        viewBox="0 0 48 48"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="12" cy="14" r="4" stroke="currentColor" strokeWidth="1.7" />
        <circle cx="36" cy="14" r="4" stroke="currentColor" strokeWidth="1.7" />
        <circle cx="24" cy="34" r="5" stroke="currentColor" strokeWidth="1.7" />
        <path d="M15 17l6 13M33 17l-6 13M16 14h16" stroke="currentColor" strokeWidth="1.5" />
      </svg>

      <svg
        className="doodle doodle-mid-right parallax-layer"
        data-parallax-anchor="top"
        data-parallax-y="0.12"
        data-parallax-x="0.06"
        data-parallax-rot="-18"
        data-parallax-mouse="1.8"
        data-base-rotate="-8"
        width="40"
        height="40"
        viewBox="0 0 44 44"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M14 15l-7 7 7 7M30 15l7 7-7 7M24 11l-4 22"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      <svg
        className="doodle doodle-bottom-left parallax-layer"
        data-parallax-anchor="top"
        data-parallax-y="0.16"
        data-parallax-x="-0.08"
        data-parallax-rot="14"
        data-parallax-mouse="-1.3"
        data-base-rotate="-10"
        width="42"
        height="42"
        viewBox="0 0 44 44"
        fill="none"
        aria-hidden="true"
      >
        <ellipse cx="22" cy="12" rx="12" ry="4.5" stroke="currentColor" strokeWidth="1.7" />
        <path
          d="M10 12v20c0 2.5 5.4 4.5 12 4.5s12-2 12-4.5V12"
          stroke="currentColor"
          strokeWidth="1.7"
        />
        <path d="M10 22c0 2.5 5.4 4.5 12 4.5s12-2 12-4.5" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    </>
  );
}

export function ContactQrSvg() {
  return (
    <svg viewBox="0 0 25 25" width="64" height="64" fill="#0C0C0C" aria-label="Quick Contact Badge">
      <rect x="1" y="1" width="7" height="7" rx="1" />
      <rect x="2.5" y="2.5" width="4" height="4" fill="#FFFFFF" />
      <rect x="3.5" y="3.5" width="2" height="2" />

      <rect x="17" y="1" width="7" height="7" rx="1" />
      <rect x="18.5" y="2.5" width="4" height="4" fill="#FFFFFF" />
      <rect x="19.5" y="3.5" width="2" height="2" />

      <rect x="1" y="17" width="7" height="7" rx="1" />
      <rect x="2.5" y="18.5" width="4" height="4" fill="#FFFFFF" />
      <rect x="3.5" y="19.5" width="2" height="2" />

      <rect x="10" y="2" width="2" height="2" />
      <rect x="13" y="2" width="2" height="4" />
      <rect x="10" y="6" width="2" height="3" />
      <rect x="2" y="10" width="3" height="2" />
      <rect x="7" y="10" width="4" height="2" />
      <rect x="13" y="10" width="3" height="3" />
      <rect x="18" y="10" width="4" height="2" />
      <rect x="2" y="13" width="4" height="2" />
      <rect x="9" y="14" width="3" height="2" />
      <rect x="14" y="14" width="2" height="3" />
      <rect x="18" y="14" width="5" height="2" />
      <rect x="10" y="18" width="3" height="2" />
      <rect x="15" y="18" width="2" height="4" />
      <rect x="19" y="18" width="4" height="2" />
      <rect x="10" y="22" width="4" height="2" />
      <rect x="19" y="21" width="2" height="3" />
      <rect x="22" y="21" width="2" height="3" />
    </svg>
  );
}
