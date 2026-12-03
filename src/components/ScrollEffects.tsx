'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

const REVEAL_SELECTOR =
  '.section-strip, .focus-card, .skill-category, .exp-card, .education-item, .project-dossier-card, .folder-display-rig, .certs-sidebar, .certs-cascade-stage, .contact-card, .project-detail-card, .detail-summary-item, .stats-bar';

const PARALLAX_SELECTOR =
  '[data-parallax-y], [data-parallax-x], [data-parallax-rot], [data-parallax-scale], [data-parallax-mouse]';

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
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

/**
 * Measures element layout Y coordinate without reading CSS transforms
 * so animated parallax offsets never feed back into scroll math.
 */
function measureLayoutCenterY(element: HTMLElement): number {
  let top = 0;
  let current: HTMLElement | null = element;
  while (current) {
    top += current.offsetTop;
    current = current.offsetParent as HTMLElement | null;
  }
  return top + element.offsetHeight * 0.5;
}

/**
 * Global smooth-lerped scroll & pointer parallax + staggered reveal engine.
 * Caches transform-free document coordinates on mount/resize/mutation so
 * scrolling stays strictly monotonic with zero jitter or layout feedback loops.
 */
export default function ScrollEffects() {
  const pathname = usePathname();

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    // 1. Intersection reveals (above-fold already visible, individual blocks below enter smoothly)
    const revealElements = Array.from(document.querySelectorAll<HTMLElement>(REVEAL_SELECTOR));
    const pendingElements: HTMLElement[] = [];

    revealElements.forEach((element) => {
      const rect = element.getBoundingClientRect();
      const aboveOrInFold = rect.top <= window.innerHeight * 0.96;

      if (prefersReducedMotion || aboveOrInFold) {
        element.classList.remove('reveal');
        element.classList.add('visible');
      } else {
        element.classList.add('reveal');
        pendingElements.push(element);
      }
    });

    let observer: IntersectionObserver | null = null;
    if (pendingElements.length > 0 && 'IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('visible');
            observer?.unobserve(entry.target);
          });
        },
        { threshold: 0.04, rootMargin: '0px 0px -16px 0px' }
      );

      pendingElements.forEach((element) => observer?.observe(element));
    } else {
      pendingElements.forEach((element) => element.classList.add('visible'));
    }

    const rootStyle = document.documentElement.style;
    const resetRootVars = () => {
      rootStyle.setProperty('--scroll-y', '0px');
      rootStyle.setProperty('--scroll-progress', '0');
      rootStyle.setProperty('--bg-shift-y', '0px');
      rootStyle.setProperty('--mouse-nx', '0');
      rootStyle.setProperty('--mouse-ny', '0');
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
      }));

    let parallaxNodes = buildParallaxNodes();

    const clearNodeVars = (node: ParallaxNode) => {
      node.el.style.removeProperty('--px');
      node.el.style.removeProperty('--py');
      node.el.style.removeProperty('--pr');
      node.el.style.removeProperty('--ps');
    };

    if (prefersReducedMotion) {
      resetRootVars();
      parallaxNodes.forEach(clearNodeVars);
      return () => observer?.disconnect();
    }

    let targetScrollY = window.scrollY;
    let currentScrollY = targetScrollY;
    let targetMouseX = 0;
    let targetMouseY = 0;
    let currentMouseX = 0;
    let currentMouseY = 0;
    let frameId = 0;
    let isRunning = false;
    let layoutDirty = false;

    const recalcLayoutCache = () => {
      parallaxNodes = buildParallaxNodes();
      layoutDirty = false;
    };

    const applyFrame = () => {
      if (layoutDirty) {
        recalcLayoutCache();
      }

      const vh = window.innerHeight || 900;
      const vw = window.innerWidth || 1280;
      const mobileFactor = vw < 768 ? 0.42 : vw < 1024 ? 0.7 : 1;
      const rotScale = vw < 680 ? 0.35 : vw < 1024 ? 0.65 : 1;
      const maxDocScroll = Math.max(document.documentElement.scrollHeight - vh, 1);
      const progress = clamp(currentScrollY / maxDocScroll, 0, 1);

      rootStyle.setProperty('--scroll-y', `${currentScrollY.toFixed(2)}px`);
      rootStyle.setProperty('--scroll-progress', progress.toFixed(4));
      rootStyle.setProperty('--bg-shift-y', `${(-currentScrollY * 0.14 * mobileFactor).toFixed(2)}px`);
      rootStyle.setProperty('--mouse-nx', currentMouseX.toFixed(4));
      rootStyle.setProperty('--mouse-ny', currentMouseY.toFixed(4));

      const viewCenterY = currentScrollY + vh * 0.5;

      for (let i = 0; i < parallaxNodes.length; i += 1) {
        const node = parallaxNodes[i];
        if (!node.el.isConnected) continue;

        const distFromCenter = node.baseCenterY - viewCenterY;
        // Skip updating offscreen elements well outside the active buffer window
        if (Math.abs(distFromCenter) > vh * 1.65 && !node.anchorTop) {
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
          sc += clamp((anchorRange / vh) * node.scale, -0.04, 0.09);
        } else {
          ty = clamp(-distFromCenter * node.speedY * mobileFactor, -node.maxOffset, node.maxOffset);
          tx = clamp(-distFromCenter * node.speedX * mobileFactor, -node.maxOffset, node.maxOffset);
          rot += clamp(-normDist * node.rot * mobileFactor, -22, 22);
          const centerProximity = clamp(1 - Math.abs(normDist), 0, 1);
          sc += node.scale * centerProximity;
        }

        tx += mouseGainX;
        ty += mouseGainY;

        node.el.style.setProperty('--px', `${tx.toFixed(2)}px`);
        node.el.style.setProperty('--py', `${ty.toFixed(2)}px`);
        node.el.style.setProperty('--pr', `${rot.toFixed(2)}deg`);
        node.el.style.setProperty('--ps', sc.toFixed(4));
      }
    };

    const tick = () => {
      const scrollDiff = targetScrollY - currentScrollY;
      const mouseDiffX = targetMouseX - currentMouseX;
      const mouseDiffY = targetMouseY - currentMouseY;

      currentScrollY += scrollDiff * 0.22;
      currentMouseX += mouseDiffX * 0.1;
      currentMouseY += mouseDiffY * 0.1;

      if (Math.abs(scrollDiff) < 0.12) currentScrollY = targetScrollY;
      if (Math.abs(mouseDiffX) < 0.002) currentMouseX = targetMouseX;
      if (Math.abs(mouseDiffY) < 0.002) currentMouseY = targetMouseY;

      applyFrame();

      const settled =
        currentScrollY === targetScrollY &&
        currentMouseX === targetMouseX &&
        currentMouseY === targetMouseY;

      if (!settled) {
        frameId = window.requestAnimationFrame(tick);
      } else {
        isRunning = false;
      }
    };

    const kickLoop = () => {
      if (isRunning) return;
      isRunning = true;
      frameId = window.requestAnimationFrame(tick);
    };

    const handleScroll = () => {
      targetScrollY = window.scrollY;
      kickLoop();
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (!finePointer || event.pointerType !== 'mouse') return;
      const vw = window.innerWidth || 1280;
      const vh = window.innerHeight || 900;
      targetMouseX = clamp((event.clientX / vw - 0.5) * 2, -1, 1);
      targetMouseY = clamp((event.clientY / vh - 0.5) * 2, -1, 1);
      kickLoop();
    };

    const handleLayoutShift = () => {
      layoutDirty = true;
      targetScrollY = window.scrollY;
      kickLoop();
    };

    const mutationObserver = new MutationObserver(handleLayoutShift);
    document.querySelectorAll('.projects-showcase, .certs-showcase').forEach((container) => {
      mutationObserver.observe(container, { childList: true, subtree: true });
    });

    let resizeObserver: ResizeObserver | null = null;
    if ('ResizeObserver' in window) {
      resizeObserver = new ResizeObserver(handleLayoutShift);
      resizeObserver.observe(document.body);
    }

    applyFrame();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleLayoutShift, { passive: true });
    if (finePointer) {
      window.addEventListener('pointermove', handlePointerMove, { passive: true });
    }

    return () => {
      observer?.disconnect();
      mutationObserver.disconnect();
      resizeObserver?.disconnect();
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleLayoutShift);
      window.removeEventListener('pointermove', handlePointerMove);
      window.cancelAnimationFrame(frameId);
      parallaxNodes.forEach(clearNodeVars);
      resetRootVars();
    };
  }, [pathname]);

  return null;
}
