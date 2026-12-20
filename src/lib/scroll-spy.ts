import { SECTION_CHAPTERS } from '@/data/portfolio';

interface SectionSnapshot {
  anchorEl: HTMLElement | null;
  scrollHeight: number;
  entries: { id: string; top: number }[];
}

let cachedSnapshot: SectionSnapshot | null = null;
let observersAttached = false;

function measureSnapshot(): SectionSnapshot {
  const scrollHeight = document.documentElement.scrollHeight;
  const entries: { id: string; top: number }[] = [];
  let anchorEl: HTMLElement | null = null;

  for (const chapter of SECTION_CHAPTERS) {
    const el = document.getElementById(chapter.id);
    if (el) {
      if (!anchorEl) anchorEl = el;
      entries.push({ id: chapter.id, top: el.offsetTop });
    }
  }

  cachedSnapshot = { anchorEl, scrollHeight, entries };
  return cachedSnapshot;
}

function scheduleRefresh() {
  if (typeof window === 'undefined') return;
  window.requestAnimationFrame(() => {
    measureSnapshot();
  });
}

function ensureSnapshot(): SectionSnapshot {
  if (!observersAttached && typeof window !== 'undefined') {
    observersAttached = true;
    window.addEventListener('resize', scheduleRefresh, { passive: true });
    if ('ResizeObserver' in window) {
      const ro = new ResizeObserver(scheduleRefresh);
      ro.observe(document.body);
    }
  }

  if (!cachedSnapshot || !cachedSnapshot.anchorEl || !cachedSnapshot.anchorEl.isConnected) {
    return measureSnapshot();
  }

  return cachedSnapshot;
}

/**
 * Shared scroll-spy helper with passive ResizeObserver-maintained band offsets
 * so Navbar and SectionRail read zero layout metrics during scroll frames.
 */
export function getActiveHomeSectionId(): string {
  if (typeof window === 'undefined') return 'home';

  const snapshot = ensureSnapshot();
  const nearBottom = window.scrollY + window.innerHeight >= snapshot.scrollHeight - 48;
  if (nearBottom) {
    return SECTION_CHAPTERS[SECTION_CHAPTERS.length - 1].id;
  }

  const marker = window.scrollY + Math.min(window.innerHeight * 0.32, 260);
  let active: string = SECTION_CHAPTERS[0].id;

  for (let i = 0; i < snapshot.entries.length; i += 1) {
    if (snapshot.entries[i].top <= marker) {
      active = snapshot.entries[i].id;
    }
  }

  return active;
}
