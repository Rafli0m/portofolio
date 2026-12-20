'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

const REVEAL_SELECTOR = [
  '.section-strip',
  '.hello-lockup',
  '.hello-copy',
  '.about-portrait-wrap',
  '.work-together-box',
  '.profile-spec-card',
  '.editorial-subheading',
  '.education-item',
  '.software-grid',
  '.exp-card',
  '.toc-header',
  '.focus-card',
  '.stats-bar',
  '.skill-category',
  '.marquee-stack',
  '.section-headline-row',
  '.wheel-dossier-panel',
  '.wheel-drum-stage',
  '.certs-sidebar',
  '.certs-cascade-stage',
  '.contact-intro',
  '.contact-card',
  '.project-detail-card',
  '.detail-summary-item',
].join(', ');

const PARALLAX_SELECTOR =
  '[data-parallax-y], [data-parallax-x], [data-parallax-rot], [data-parallax-scale], [data-parallax-mouse]';

const VELOCITY_SELECTOR = '[data-scroll-velocity]';

interface ParallaxNode {
  el: HTMLElement;
  speedY: number;
  speedX: number;
  rot: number;
  scale: number;
  mouseDepth: number;
  maxOffset: number;
  anchorTop: boolean;
  baseRotate: number;
  baseCenterY: number;
  lastTransform: string;
}

interface VelocityNode {
  el: HTMLElement;
  strength: number;
  baseCenterY: number;
  lastTransform: string;
}

interface SectionRuleNode {
  el: HTMLElement;
  centerY: number;
  lastProgress: string;
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

/**
 * Measures element layout Y coordinate without reading CSS transforms
 * so animated parallax offsets never feed back into scroll math.
 */
function measureLayoutTop(element: HTMLElement): number {
  let top = 0;
  let current: HTMLElement | null = element;
  while (current) {
    top += current.offsetTop;
    current = current.offsetParent as HTMLElement | null;
  }
  return top;
}

function measureLayoutCenterY(element: HTMLElement): number {
  return measureLayoutTop(element) + element.offsetHeight * 0.5;
}

function resolveRevealVariant(element: HTMLElement): string {
  if (element.classList.contains('section-strip')) return 'strip';
  if (
    element.classList.contains('hello-lockup') ||
    element.classList.contains('toc-header') ||
    element.classList.contains('section-headline-row') ||
    element.classList.contains('contact-intro')
  ) {
    return 'headline';
  }
  if (
    element.classList.contains('wheel-dossier-panel') ||
    element.classList.contains('certs-sidebar') ||
    element.classList.contains('about-portrait-wrap')
  ) {
    return 'from-left';
  }
  if (
    element.classList.contains('wheel-drum-stage') ||
    element.classList.contains('certs-cascade-stage') ||
    element.classList.contains('contact-card')
  ) {
    return 'from-right';
  }
  if (element.classList.contains('skill-category')) {
    const siblings = element.parentElement?.querySelectorAll(':scope > .skill-category');
    if (siblings && siblings.length > 1) {
      return siblings[0] === element ? 'from-left' : 'from-right';
    }
    return 'up';
  }
  if (
    element.classList.contains('focus-card') ||
    element.classList.contains('software-grid') ||
    element.classList.contains('stats-bar')
  ) {
    return 'pop';
  }
  return 'up';
}

function resolveRevealDelayMs(element: HTMLElement): number {
  const parent = element.parentElement;
  if (!parent) return 0;

  if (element.classList.contains('focus-card')) {
    const wrap = parent.classList.contains('focus-card-wrap') ? parent : element;
    const grid = wrap.parentElement;
    if (!grid) return 0;
    const idx = Array.from(grid.children).indexOf(wrap);
    return Math.max(0, idx) * 75;
  }

  if (
    element.classList.contains('exp-card') ||
    element.classList.contains('education-item') ||
    element.classList.contains('detail-summary-item')
  ) {
    const idx = Array.from(parent.children).indexOf(element);
    return Math.min(Math.max(0, idx) * 75, 300);
  }

  if (element.classList.contains('skill-category')) {
    const idx = Array.from(parent.children).indexOf(element);
    return Math.max(0, idx) * 110;
  }

  if (element.classList.contains('wheel-drum-stage') || element.classList.contains('certs-cascade-stage')) {
    return 110;
  }

  if (element.classList.contains('work-together-box')) return 90;
  if (element.classList.contains('profile-spec-card')) return 150;
  if (element.classList.contains('hello-copy')) return 100;
  if (element.classList.contains('contact-card')) return 110;

  return 0;
}

/** Adds parallax and entrance effects while the browser handles scrolling. */
export default function ScrollEffects() {
  const pathname = usePathname();

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    // 1. Intersection reveals with directional variants & per-group stagger
    const revealElements = Array.from(document.querySelectorAll<HTMLElement>(REVEAL_SELECTOR));
    const pendingRevealSet = new Set<HTMLElement>();

    // Let compact items enter in sequence inside each revealed group.
    const cascadeGroups = document.querySelectorAll<HTMLElement>(
      '.software-grid, .skill-list, .profile-spec-list, .hello-copy, .contact-info'
    );
    cascadeGroups.forEach((group) => {
      Array.from(group.children).forEach((child, index) => {
        if (child instanceof HTMLElement) {
          child.style.setProperty('--cascade-delay', `${Math.min(index * 65, 325)}ms`);
        }
      });
    });

    revealElements.forEach((element) => {
      const rect = element.getBoundingClientRect();
      const aboveOrInFold = rect.top <= window.innerHeight * 0.94;

      if (prefersReducedMotion || aboveOrInFold) {
        element.classList.remove('reveal');
        element.classList.add('visible');
        element.removeAttribute('data-reveal');
        element.style.removeProperty('--reveal-delay');
      } else {
        element.dataset.reveal = resolveRevealVariant(element);
        const delayMs = resolveRevealDelayMs(element);
        if (delayMs > 0) {
          element.style.setProperty('--reveal-delay', `${delayMs}ms`);
        } else {
          element.style.removeProperty('--reveal-delay');
        }
        element.classList.add('reveal');
        pendingRevealSet.add(element);
      }
    });

    let observer: IntersectionObserver | null = null;
    const markRevealed = (element: HTMLElement) => {
      element.classList.add('visible');
      pendingRevealSet.delete(element);
      observer?.unobserve(element);
    };

    if (pendingRevealSet.size > 0 && 'IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            markRevealed(entry.target as HTMLElement);
          });
        },
        { threshold: 0.02, rootMargin: '0px 0px -12% 0px' }
      );

      pendingRevealSet.forEach((element) => observer?.observe(element));
    } else {
      pendingRevealSet.forEach((element) => markRevealed(element));
    }

    const sweepPassedReveals = () => {
      if (pendingRevealSet.size === 0) return;
      const thresholdY = window.innerHeight * 0.9;
      pendingRevealSet.forEach((element) => {
        if (!element.isConnected) {
          pendingRevealSet.delete(element);
          return;
        }
        const rect = element.getBoundingClientRect();
        if (rect.top <= thresholdY) {
          markRevealed(element);
        }
      });
    };

    const ambientGrid = document.querySelector<HTMLElement>('.page-ambient-grid');
    const navProgress = document.querySelector<HTMLElement>('.nav-progress-fill');
    const railProgress = document.querySelector<HTMLElement>('.section-rail-progress');
    const heroGrid = document.querySelector<HTMLElement>('.hero-grid');

    let lastGridTransform = '';
    let lastNavTransform = '';
    let lastRailTransform = '';
    let lastHeroProgress = '';

    const resetTargets = () => {
      if (ambientGrid) ambientGrid.style.removeProperty('transform');
      if (navProgress) navProgress.style.removeProperty('transform');
      if (railProgress) railProgress.style.removeProperty('transform');
      if (heroGrid) heroGrid.style.removeProperty('--hero-exit-progress');
      document.querySelectorAll<HTMLElement>('.section-strip-line').forEach((line) => {
        line.style.removeProperty('--section-progress');
      });
    };

    const buildParallaxNodes = (): ParallaxNode[] =>
      Array.from(document.querySelectorAll<HTMLElement>(PARALLAX_SELECTOR)).map((el) => ({
        el,
        speedY: Number.parseFloat(el.dataset.parallaxY ?? '0') || 0,
        speedX: Number.parseFloat(el.dataset.parallaxX ?? '0') || 0,
        rot: Number.parseFloat(el.dataset.parallaxRot ?? '0') || 0,
        scale: Number.parseFloat(el.dataset.parallaxScale ?? '0') || 0,
        mouseDepth: Number.parseFloat(el.dataset.parallaxMouse ?? '0') || 0,
        maxOffset: Number.parseFloat(el.dataset.parallaxMax ?? '56') || 56,
        anchorTop: el.dataset.parallaxAnchor === 'top',
        baseRotate: Number.parseFloat(el.dataset.baseRotate ?? '0') || 0,
        baseCenterY: measureLayoutCenterY(el),
        lastTransform: el.style.transform || '',
      }));

    const buildVelocityNodes = (): VelocityNode[] =>
      Array.from(document.querySelectorAll<HTMLElement>(VELOCITY_SELECTOR)).map((el) => ({
        el,
        strength: Number.parseFloat(el.dataset.scrollVelocity ?? '0') || 0,
        baseCenterY: measureLayoutCenterY(el),
        lastTransform: el.style.transform || '',
      }));

    const buildSectionRules = (): SectionRuleNode[] =>
      Array.from(document.querySelectorAll<HTMLElement>('.section-strip-line')).map((el) => ({
        el,
        centerY: measureLayoutCenterY(el),
        lastProgress: '',
      }));

    let parallaxNodes = buildParallaxNodes();
    let velocityNodes = buildVelocityNodes();
    let sectionRules = buildSectionRules();

    const clearNodeTransform = (node: { el: HTMLElement; lastTransform: string }) => {
      node.el.style.removeProperty('transform');
      node.lastTransform = '';
    };

    if (prefersReducedMotion) {
      resetTargets();
      parallaxNodes.forEach(clearNodeTransform);
      velocityNodes.forEach(clearNodeTransform);
      return () => observer?.disconnect();
    }

    let lastDocHeight = document.documentElement.scrollHeight;
    let lastViewportWidth = window.innerWidth;

    let targetScrollY = window.scrollY;
    let currentScrollY = targetScrollY;
    let prevScrollY = targetScrollY;
    let smoothVelocity = 0;

    let targetMouseX = 0;
    let targetMouseY = 0;
    let currentMouseX = 0;
    let currentMouseY = 0;

    let frameId = 0;
    let isRunning = false;
    let lastFrameTime = 0;
    let layoutFrame = 0;
    let rebuildLayout = false;

    const applyFrame = () => {
      const vh = window.innerHeight || 900;
      const vw = window.innerWidth || 1280;
      const mobileFactor = vw < 768 ? 0.42 : vw < 1024 ? 0.7 : 1;
      const rotScale = vw < 680 ? 0.35 : vw < 1024 ? 0.65 : 1;
      const maxDocScroll = Math.max(lastDocHeight - vh, 1);
      const progress = clamp(currentScrollY / maxDocScroll, 0, 1);

      // Draw each section divider as it approaches the center of the viewport.
      sectionRules.forEach((rule) => {
        const ruleProgress = clamp((currentScrollY + vh * 0.92 - rule.centerY) / (vh * 0.58), 0, 1);
        const nextProgress = ruleProgress.toFixed(4);
        if (nextProgress !== rule.lastProgress) {
          rule.lastProgress = nextProgress;
          rule.el.style.setProperty('--section-progress', nextProgress);
        }
      });

      if (heroGrid) {
        const heroProgress = clamp(currentScrollY / (vh * 0.85), 0, 1).toFixed(4);
        if (heroProgress !== lastHeroProgress) {
          lastHeroProgress = heroProgress;
          heroGrid.style.setProperty('--hero-exit-progress', heroProgress);
        }
      }

      if (navProgress) {
        const nextNav = `scaleX(${progress.toFixed(4)})`;
        if (nextNav !== lastNavTransform) {
          lastNavTransform = nextNav;
          navProgress.style.transform = nextNav;
        }
      }

      if (railProgress) {
        const nextRail = `scaleY(${progress.toFixed(4)})`;
        if (nextRail !== lastRailTransform) {
          lastRailTransform = nextRail;
          railProgress.style.transform = nextRail;
        }
      }

      if (ambientGrid) {
        const gridY = -((currentScrollY * 0.14 * mobileFactor) % 256);
        const gridX = finePointer ? currentMouseX * -10 : 0;
        const nextGrid = `translate3d(${gridX.toFixed(1)}px, ${gridY.toFixed(1)}px, 0)`;
        if (nextGrid !== lastGridTransform) {
          lastGridTransform = nextGrid;
          ambientGrid.style.transform = nextGrid;
        }
      }

      const viewCenterY = currentScrollY + vh * 0.5;
      const activeBuffer = vh * 1.45;

      for (let i = 0; i < parallaxNodes.length; i += 1) {
        const node = parallaxNodes[i];
        if (!node.el.isConnected) continue;

        const distFromCenter = node.baseCenterY - viewCenterY;
        if (Math.abs(distFromCenter) > activeBuffer && !node.anchorTop) {
          continue;
        }

        const normDist = clamp(distFromCenter / vh, -1.2, 1.2);
        const mouseGainX = finePointer ? currentMouseX * node.mouseDepth * 12 * mobileFactor : 0;
        const mouseGainY = finePointer ? currentMouseY * node.mouseDepth * 9 * mobileFactor : 0;

        let ty = 0;
        let tx = 0;
        let rot = node.baseRotate * rotScale;
        let sc = 1;

        if (node.anchorTop) {
          const anchorRange = clamp(currentScrollY, 0, vh * 1.2);
          ty = clamp(anchorRange * node.speedY * mobileFactor, -node.maxOffset, node.maxOffset);
          tx = clamp(anchorRange * node.speedX * mobileFactor, -node.maxOffset, node.maxOffset);
          rot += clamp((anchorRange / vh) * node.rot * mobileFactor, -24, 24);
          sc += clamp((anchorRange / vh) * node.scale, -0.05, 0.09);
        } else {
          ty = clamp(-distFromCenter * node.speedY * mobileFactor, -node.maxOffset, node.maxOffset);
          tx = clamp(-distFromCenter * node.speedX * mobileFactor, -node.maxOffset, node.maxOffset);
          rot += clamp(-normDist * node.rot * mobileFactor, -22, 22);
          const centerProximity = clamp(1 - Math.abs(normDist), 0, 1);
          sc += node.scale * centerProximity;
        }

        tx += mouseGainX;
        ty += mouseGainY;

        const nextTransform =
          rot !== 0 || sc !== 1
            ? `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) rotate(${rot.toFixed(2)}deg) scale(${sc.toFixed(3)})`
            : `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0)`;

        if (node.lastTransform !== nextTransform) {
          node.lastTransform = nextTransform;
          node.el.style.transform = nextTransform;
        }
      }

      for (let i = 0; i < velocityNodes.length; i += 1) {
        const node = velocityNodes[i];
        if (!node.el.isConnected) continue;
        const distFromCenter = node.baseCenterY - viewCenterY;
        const inRange = Math.abs(distFromCenter) <= activeBuffer;
        const shiftX = inRange ? smoothVelocity * node.strength * mobileFactor : 0;
        const nextTransform =
          Math.abs(shiftX) < 0.08
            ? 'translate3d(0px, 0, 0)'
            : `translate3d(${shiftX.toFixed(1)}px, 0, 0)`;

        if (node.lastTransform !== nextTransform) {
          node.lastTransform = nextTransform;
          node.el.style.transform = nextTransform;
        }
      }
    };

    const tick = (now: number) => {
      const dt = lastFrameTime ? clamp((now - lastFrameTime) / 1000, 0.001, 0.05) : 1 / 60;
      lastFrameTime = now;

      const scrollDiff = targetScrollY - currentScrollY;
      const scrollAlpha = 1 - Math.exp(-18 * dt);
      currentScrollY += scrollDiff * scrollAlpha;
      if (Math.abs(scrollDiff) < 0.08) currentScrollY = targetScrollY;

      const instantVelocity = clamp((currentScrollY - prevScrollY) / Math.max(dt * 1200, 1), -1.8, 1.8);
      prevScrollY = currentScrollY;
      const velAlpha = 1 - Math.exp(-9.5 * dt);
      smoothVelocity += (instantVelocity - smoothVelocity) * velAlpha;
      if (Math.abs(smoothVelocity) < 0.002 && Math.abs(instantVelocity) < 0.002) {
        smoothVelocity = 0;
      }

      const mouseDiffX = targetMouseX - currentMouseX;
      const mouseDiffY = targetMouseY - currentMouseY;
      const mouseAlpha = 1 - Math.exp(-9.5 * dt);

      currentMouseX += mouseDiffX * mouseAlpha;
      currentMouseY += mouseDiffY * mouseAlpha;

      if (Math.abs(mouseDiffX) < 0.002) currentMouseX = targetMouseX;
      if (Math.abs(mouseDiffY) < 0.002) currentMouseY = targetMouseY;

      applyFrame();

      const settled =
        currentScrollY === targetScrollY &&
        smoothVelocity === 0 &&
        currentMouseX === targetMouseX &&
        currentMouseY === targetMouseY;

      if (!settled) {
        frameId = window.requestAnimationFrame(tick);
      } else {
        isRunning = false;
        lastFrameTime = 0;
        sweepPassedReveals();
      }
    };

    const kickLoop = () => {
      if (isRunning) return;
      isRunning = true;
      lastFrameTime = performance.now();
      frameId = window.requestAnimationFrame(tick);
    };

    const handleScroll = () => {
      targetScrollY = window.scrollY;
      kickLoop();
    };

    const handleFocus = (event: FocusEvent) => {
      const target = event.target;
      if (!(target instanceof HTMLElement)) return;
      pendingRevealSet.forEach((element) => {
        if (element.contains(target)) markRevealed(element);
      });
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (!finePointer || event.pointerType !== 'mouse') return;
      const vw = window.innerWidth || 1280;
      const vh = window.innerHeight || 900;
      targetMouseX = clamp((event.clientX / vw - 0.5) * 2, -1, 1);
      targetMouseY = clamp((event.clientY / vh - 0.5) * 2, -1, 1);
      kickLoop();
    };

    const syncLayoutCache = (forceRebuild: boolean) => {
      const nextHeight = document.documentElement.scrollHeight;
      const nextWidth = window.innerWidth;
      if (!forceRebuild && nextHeight === lastDocHeight && nextWidth === lastViewportWidth) {
        return;
      }
      lastDocHeight = nextHeight;
      lastViewportWidth = nextWidth;
      parallaxNodes = buildParallaxNodes();
      velocityNodes = buildVelocityNodes();
      sectionRules = buildSectionRules();
      targetScrollY = window.scrollY;
      kickLoop();
    };

    const scheduleLayoutCheck = (forceRebuild = false) => {
      rebuildLayout ||= forceRebuild;
      if (layoutFrame) return;
      layoutFrame = window.requestAnimationFrame(() => {
        layoutFrame = 0;
        syncLayoutCache(rebuildLayout);
        rebuildLayout = false;
      });
    };

    const mutationObserver = new MutationObserver(() => scheduleLayoutCheck(true));
    document.querySelectorAll('.projects-showcase, .certs-showcase').forEach((container) => {
      mutationObserver.observe(container, { childList: true, subtree: true });
    });

    let resizeObserver: ResizeObserver | null = null;
    if ('ResizeObserver' in window) {
      resizeObserver = new ResizeObserver(() => scheduleLayoutCheck(false));
      resizeObserver.observe(document.body);
    }

    const handleResize = () => scheduleLayoutCheck(true);

    applyFrame();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize, { passive: true });
    document.addEventListener('focusin', handleFocus);
    if (finePointer) {
      window.addEventListener('pointermove', handlePointerMove, { passive: true });
    }

    return () => {
      observer?.disconnect();
      mutationObserver.disconnect();
      resizeObserver?.disconnect();
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('focusin', handleFocus);
      window.removeEventListener('pointermove', handlePointerMove);
      window.cancelAnimationFrame(frameId);
      window.cancelAnimationFrame(layoutFrame);
      parallaxNodes.forEach(clearNodeTransform);
      velocityNodes.forEach(clearNodeTransform);
      resetTargets();
    };
  }, [pathname]);

  return null;
}
