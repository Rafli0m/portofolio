import { SECTION_CHAPTERS } from '@/data/portfolio';

/**
 * Shared scroll-spy helper so top Navbar and floating SectionRail always agree
 * on which chapter is currently active, including near the bottom of the page.
 */
export function getActiveHomeSectionId(): string {
  if (typeof window === 'undefined') return 'home';

  const doc = document.documentElement;
  const nearBottom = window.scrollY + window.innerHeight >= doc.scrollHeight - 48;
  if (nearBottom) {
    return SECTION_CHAPTERS[SECTION_CHAPTERS.length - 1].id;
  }

  const marker = window.scrollY + Math.min(window.innerHeight * 0.32, 260);
  let active: string = SECTION_CHAPTERS[0].id;

  for (const chapter of SECTION_CHAPTERS) {
    const el = document.getElementById(chapter.id);
    if (el && el.offsetTop <= marker) {
      active = chapter.id;
    }
  }

  return active;
}
