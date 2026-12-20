'use client';

import { useCallback, useEffect, useState } from 'react';
import LoadingScreen from '@/components/LoadingScreen';

let hasPlayedIntro = false;

export default function PortfolioIntro() {
  const [mode, setMode] = useState<'automatic' | 'manual' | null>(null);
  const close = useCallback(() => setMode(null), []);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      const { hash } = window.location;
      if (hasPlayedIntro || (hash && hash !== '#home')) return;

      hasPlayedIntro = true;
      setMode((current) => current ?? 'automatic');
    });

    return () => window.cancelAnimationFrame(frame);
  }, []);

  return (
    <>
      <button
        className="hero-scroll-hint intro-trigger"
        type="button"
        aria-haspopup="dialog"
        onClick={(event) => {
          event.currentTarget.focus({ preventScroll: true });
          hasPlayedIntro = true;
          setMode('manual');
        }}
      >
        <span className="material-symbols-outlined" aria-hidden="true">play_arrow</span>
        <span>Putar Intro</span>
      </button>
      {mode && <LoadingScreen automatic={mode === 'automatic'} onClose={close} />}
    </>
  );
}
