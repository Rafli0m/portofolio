'use client';

import { useEffect, useRef, useState } from 'react';
import type { StatItem } from '@/data/portfolio';

interface StatCounterProps {
  stats: StatItem[];
}

export default function StatCounter({ stats }: StatCounterProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [counts, setCounts] = useState<number[]>(() => stats.map((stat) => stat.target));
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    const element = containerRef.current;
    if (!element) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const rect = element.getBoundingClientRect();
    const startsInView = rect.top < window.innerHeight;

    if (prefersReducedMotion || startsInView || !('IntersectionObserver' in window)) {
      hasAnimatedRef.current = true;
      return;
    }

    let frameId = 0;

    const startAnimation = () => {
      if (hasAnimatedRef.current) return;
      hasAnimatedRef.current = true;

      const duration = 900;
      const startTime = performance.now();

      const tick = (now: number) => {
        const progress = Math.min((now - startTime) / duration, 1);
        setCounts(stats.map((stat) => Math.max(1, Math.floor(progress * stat.target))));

        if (progress < 1) {
          frameId = window.requestAnimationFrame(tick);
        } else {
          setCounts(stats.map((stat) => stat.target));
        }
      };

      frameId = window.requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          startAnimation();
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.1 }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
      window.cancelAnimationFrame(frameId);
    };
  }, [stats]);

  return (
    <div className="stats-bar" ref={containerRef}>
      {stats.map((stat, index) => (
        <div key={stat.label} style={{ display: 'contents' }}>
          {index > 0 && <div className="stat-divider" />}
          <div className="stat-item" data-count={stat.target}>
            <div className="stat-value-row">
              <span className="stat-number" data-target={stat.target}>
                {counts[index] ?? stat.target}
              </span>
              <span className="stat-plus">+</span>
            </div>
            <span className="stat-label">{stat.label}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
