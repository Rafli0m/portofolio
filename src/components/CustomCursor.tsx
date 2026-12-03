'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';

const INTERACTIVE_SELECTOR =
  'a,button,.focus-card,.folder-tab-btn,.folder-layer-slot,.cert-slide-trigger,.cert-cascade-slot,.skill-pill,.software-tile,.social-link,.filter-pill,.section-rail-dot,.btn-archive-toggle,.archive-teaser-chip.is-clickable';

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const followerRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const supportsFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    if (prefersReducedMotion || !supportsFinePointer) {
      return;
    }

    const cursor = cursorRef.current;
    const follower = followerRef.current;
    if (!cursor || !follower) return;

    document.documentElement.classList.add('has-custom-cursor');

    let mouseX = 0;
    let mouseY = 0;
    let followerX = 0;
    let followerY = 0;
    let frameId = 0;
    let isPointerActive = false;

    const setVisibility = (visible: boolean) => {
      cursor.style.opacity = visible ? '1' : '0';
      follower.style.opacity = visible ? '1' : '0';
    };

    setVisibility(false);

    const handleMouseMove = (event: MouseEvent) => {
      mouseX = event.clientX;
      mouseY = event.clientY;
      if (!isPointerActive) {
        isPointerActive = true;
        followerX = mouseX;
        followerY = mouseY;
        setVisibility(true);
      }
      cursor.style.left = `${mouseX}px`;
      cursor.style.top = `${mouseY}px`;
    };

    const handleMouseLeave = () => {
      isPointerActive = false;
      setVisibility(false);
    };

    const animateFollower = () => {
      followerX += (mouseX - followerX) * 0.26;
      followerY += (mouseY - followerY) * 0.26;
      follower.style.left = `${followerX}px`;
      follower.style.top = `${followerY}px`;
      frameId = window.requestAnimationFrame(animateFollower);
    };

    const setHoverScale = (hovered: boolean) => {
      cursor.style.transform = hovered
        ? 'translate(-50%, -50%) scale(1.8)'
        : 'translate(-50%, -50%) scale(1)';
      follower.style.transform = hovered
        ? 'translate(-50%, -50%) scale(1.4)'
        : 'translate(-50%, -50%) scale(1)';
    };

    const handleMouseOver = (event: MouseEvent) => {
      const target = event.target as Element | null;
      if (target?.closest(INTERACTIVE_SELECTOR)) {
        setHoverScale(true);
      }
    };

    const handleMouseOut = (event: MouseEvent) => {
      const target = event.target as Element | null;
      const related = event.relatedTarget as Element | null;
      if (target?.closest(INTERACTIVE_SELECTOR) && !related?.closest(INTERACTIVE_SELECTOR)) {
        setHoverScale(false);
      }
    };

    document.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseover', handleMouseOver);
    document.addEventListener('mouseout', handleMouseOut);
    frameId = window.requestAnimationFrame(animateFollower);

    return () => {
      document.documentElement.classList.remove('has-custom-cursor');
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseout', handleMouseOut);
      window.cancelAnimationFrame(frameId);
    };
  }, []);

  useEffect(() => {
    if (cursorRef.current) {
      cursorRef.current.style.transform = 'translate(-50%, -50%) scale(1)';
    }
    if (followerRef.current) {
      followerRef.current.style.transform = 'translate(-50%, -50%) scale(1)';
    }
  }, [pathname]);

  return (
    <>
      <div className="cursor" id="cursor" ref={cursorRef} aria-hidden="true" />
      <div className="cursor-follower" id="cursor-follower" ref={followerRef} aria-hidden="true" />
    </>
  );
}
