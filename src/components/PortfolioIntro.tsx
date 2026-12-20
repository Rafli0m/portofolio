'use client';

import { useCallback, useLayoutEffect, useRef, useState } from 'react';
import LoadingScreen from '@/components/LoadingScreen';

let hasPlayedIntro = false;

export function EntryIntro() {
  const [mode, setMode] = useState<'pending' | 'automatic' | null>('pending');
  const hasDecided = useRef(false);
  const close = useCallback(() => setMode(null), []);

  useLayoutEffect(() => {
    if (hasDecided.current) return;
    hasDecided.current = true;

    const { hash } = window.location;
    const root = document.documentElement;
    const expired = root.dataset.introEntry === 'expired';
    delete root.dataset.introEntry;

    const shouldPlay = !hasPlayedIntro && !expired && (!hash || hash === '#home');
    if (shouldPlay) hasPlayedIntro = true;

    // Resolve the browser fragment before paint so a deep link never opens the intro.
    setMode(shouldPlay ? 'automatic' : null);
  }, []);

  if (!mode) return null;

  return <LoadingScreen automatic pending={mode === 'pending'} onClose={close} />;
}

export default function PortfolioIntro() {
  const [isOpen, setIsOpen] = useState(false);
  const close = useCallback(() => setIsOpen(false), []);

  return (
    <>
      <button
        className="hero-scroll-hint intro-trigger"
        type="button"
        aria-haspopup="dialog"
        onClick={(event) => {
          event.currentTarget.focus({ preventScroll: true });
          hasPlayedIntro = true;
          setIsOpen(true);
        }}
      >
        <span className="material-symbols-outlined" aria-hidden="true">play_arrow</span>
        <span>Putar Intro</span>
      </button>
      {isOpen && <LoadingScreen automatic={false} onClose={close} />}
    </>
  );
}
