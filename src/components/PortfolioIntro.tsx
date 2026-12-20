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

  return <LoadingScreen pending={mode === 'pending'} onClose={close} />;
}
