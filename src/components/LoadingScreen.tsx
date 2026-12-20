'use client';

import { useEffect, useState } from 'react';
import ModalDialog from '@/components/ModalDialog';

type LoaderPhase = 'running' | 'exiting';

const STAGES = [
  { threshold: 0, text: 'RUANG VEKTOR' },
  { threshold: 28, text: 'LOGIKA FUZZY & PROMETHEE' },
  { threshold: 62, text: 'VISUALISASI K-MEANS' },
  { threshold: 90, text: 'PORTOFOLIO RAFLI MAULANA' },
] as const;

const SCATTER_POINTS = [
  { cx: 46, cy: 102, at: 12 },
  { cx: 74, cy: 84, at: 22 },
  { cx: 102, cy: 96, at: 34 },
  { cx: 132, cy: 64, at: 46 },
  { cx: 162, cy: 76, at: 58 },
  { cx: 194, cy: 48, at: 70 },
  { cx: 228, cy: 62, at: 82 },
  { cx: 262, cy: 36, at: 92 },
] as const;

export default function LoadingScreen({
  automatic,
  pending = false,
  onClose,
}: {
  automatic: boolean;
  pending?: boolean;
  onClose: () => void;
}) {
  const [phase, setPhase] = useState<LoaderPhase>('running');
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (pending) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      if (!automatic) return;
      const timer = window.setTimeout(onClose, 650);
      return () => window.clearTimeout(timer);
    }

    const duration = 1350;
    const startTime = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const t = Math.min((now - startTime) / duration, 1);
      // Smooth ease-in-out cubic convergence
      const eased = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      const nextPercent = Math.min(100, Math.round(eased * 100));
      setProgress(nextPercent);

      if (t < 1) {
        frameId = window.requestAnimationFrame(tick);
      } else {
        setPhase((prev) => (prev === 'running' ? 'exiting' : prev));
      }
    };

    frameId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frameId);
  }, [automatic, onClose, pending]);

  useEffect(() => {
    if (phase !== 'exiting') return;
    const hideTimer = window.setTimeout(() => onClose(), 560);
    return () => window.clearTimeout(hideTimer);
  }, [onClose, phase]);

  let activeStageText: string = STAGES[0].text;
  for (let i = 0; i < STAGES.length; i += 1) {
    if (progress >= STAGES[i].threshold) {
      activeStageText = STAGES[i].text;
    }
  }

  // Path length of the SVG Gaussian / convergence curve (~340); keep subtle 8% anchor on SSR frame
  const curveLength = 340;
  const effectiveCurve = 8 + progress * 0.92;
  const dashOffset = curveLength - (effectiveCurve / 100) * curveLength;

  return (
    <ModalDialog
      labelledBy="intro-title"
      className={`intro-modal${pending ? ' is-pending' : ''}`}
      active={!pending}
      onClose={onClose}
    >
      <div
        className={`ds-preloader${phase === 'exiting' ? ' is-exiting' : ''}`}
      >
        <div className="ds-preloader-grid" aria-hidden="true" />

        {/* FOUR-CORNER QUANTITATIVE MATH NOTATION WATERMARKS */}
        <div className="ds-preloader-corners" aria-hidden="true">
          <div className="ds-corner top-left">
            <span>OBJECTIVE FUNCTION</span>
            <code>J(θ) = Σᵢ ||xᵢ − μₖ||²</code>
          </div>
          <div className="ds-corner top-right">
            <span>LINEAR PROJECTION</span>
            <code>ŷ = σ(W · x + b)</code>
          </div>
          <div className="ds-corner bottom-left">
            <span>DECISION &amp; FUZZY ENGINE</span>
            <code>Φ(a) = Φ⁺(a) − Φ⁻(a) · μ ∈ [0, 1]</code>
          </div>
          <div className="ds-corner bottom-right">
            <span>BAYESIAN CERTAINTY</span>
            <code>P(H|E) = P(E|H)·P(H) / P(E)</code>
          </div>
        </div>

        <button
          type="button"
          className="ds-preloader-skip"
          data-dialog-focus
          onClick={onClose}
        >
          <span>{automatic ? 'LEWATI INTRO' : 'TUTUP INTRO'}</span>
          <span className="material-symbols-outlined" aria-hidden="true">
            east
          </span>
        </button>

        {/* CENTRAL MATHEMATICAL COORDINATE PLOT & IDENTITY CORE */}
        <div className="ds-preloader-core">
          <div className="ds-plot-card" aria-hidden="true">
            <div className="ds-plot-topbar">
              <span>f(x) · ILUSTRASI KONVERGENSI</span>
            </div>

            <svg className="ds-plot-svg" viewBox="0 0 300 130" fill="none">
              {/* Axis lines & ticks */}
              <line x1="20" y1="18" x2="20" y2="112" stroke="rgba(255,255,255,0.28)" strokeWidth="1" />
              <line x1="20" y1="112" x2="284" y2="112" stroke="rgba(255,255,255,0.28)" strokeWidth="1" />
              <line x1="20" y1="65" x2="284" y2="65" stroke="rgba(255,255,255,0.08)" strokeDasharray="3 4" />
              <line x1="152" y1="18" x2="152" y2="112" stroke="rgba(255,255,255,0.08)" strokeDasharray="3 4" />

              {/* Subtle filled baseline bell/envelope silhouette */}
              <path
                d="M28 106 C64 98, 92 84, 124 72 C154 60, 186 52, 224 42 C248 36, 266 32, 278 28 L278 112 L28 112 Z"
                fill="rgba(255,255,255,0.05)"
              />

              {/* Progressive convergence curve */}
              <path
                d="M28 106 C64 98, 92 84, 124 72 C154 60, 186 52, 224 42 C248 36, 266 32, 278 28"
                stroke="#FFFFFF"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeDasharray={curveLength}
                strokeDashoffset={dashOffset}
              />

              {/* Vector regression / cluster nodes illuminating along progress */}
              {SCATTER_POINTS.map((pt) => {
                const active = progress >= pt.at;
                return (
                  <g key={`${pt.cx}-${pt.cy}`}>
                    <circle
                      cx={pt.cx}
                      cy={pt.cy}
                      r={active ? 4 : 2.5}
                      fill={active ? '#FFFFFF' : 'rgba(255,255,255,0.25)'}
                    />
                    {active && (
                      <circle
                        cx={pt.cx}
                        cy={pt.cy}
                        r={8}
                        stroke="rgba(255,255,255,0.35)"
                        strokeWidth="1"
                      />
                    )}
                  </g>
                );
              })}
            </svg>

            <div className="ds-plot-axis-labels">
              <span>σ = 0.00</span>
              <span>μ* VECTOR SPACE</span>
              <span>n = 1.00</span>
            </div>
          </div>

          <div className="ds-brand-lockup">
            <span className="brand-dots" aria-hidden="true">
              <span className="ds-dot-light" />
              <span className="ds-dot-ring" />
            </span>
            <h2 className="ds-brand-title" id="intro-title">RAFLI MAULANA</h2>
          </div>

          <div className="ds-progress-block" aria-hidden="true">
            <div className="ds-progress-meta">
              <span className="ds-stage-label">{activeStageText}</span>
              <span className="ds-percent-num">{String(progress).padStart(3, '0')}%</span>
            </div>
            <div className="ds-progress-track">
              <div className="ds-progress-fill" style={{ transform: `scaleX(${progress / 100})` }} />
            </div>
          </div>
        </div>
      </div>
    </ModalDialog>
  );
}
