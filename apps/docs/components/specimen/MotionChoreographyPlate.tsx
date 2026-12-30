'use client';

import React, { useEffect, useState } from 'react';
import { Badge } from '@mindulle/ui';
import { useLanguage } from '@/lib/i18n/context';
import { PLATES_COPY } from '@/lib/i18n/dictionary';

interface MotionChoreographyPlateProps {
  /** Compact mode omits the outer section wrapper when embedded inside `/docs/foundations/motion`. */
  embedded?: boolean;
}

const STAGGER_LINES = [
  {
    index: '01',
    delayMs: 0,
    delayLabel: '0ms',
    headline: '선은 2px, 그보다 얇으면 사라진다',
    meta: 'TRACK-MATTE REVEAL · BASELINE LOCK',
  },
  {
    index: '02',
    delayMs: 60,
    delayLabel: '+60ms',
    headline: '모서리 4px, 딱딱하지도 둥글지도 않은 경계',
    meta: 'STAGGER CADENCE · 60ms STEP',
  },
  {
    index: '03',
    delayMs: 120,
    delayLabel: '+120ms',
    headline: '85% 텐션으로 도달하고 즉시 정지한다',
    meta: 'CUBIC-BEZIER(0.16, 1, 0.3, 1) · NO BOUNCE',
  },
];

export function MotionChoreographyPlate({ embedded = false }: MotionChoreographyPlateProps) {
  const { lang } = useLanguage();
  const copy = PLATES_COPY[lang];
  const [replayKey, setReplayKey] = useState(0);
  const [engaged, setEngaged] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return;
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(media.matches);
    const onChange = (event: MediaQueryListEvent) => setReducedMotion(event.matches);
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);

  const handleReplay = () => {
    if (reducedMotion) {
      setEngaged((prev) => !prev);
      setReplayKey((k) => k + 1);
      return;
    }

    setEngaged(false);
    setReplayKey((k) => k + 1);
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        setEngaged(true);
      });
    });
  };

  const uiTrackClass = reducedMotion ? 'mds-motion-track-instant' : 'mds-motion-track-150';
  const slideTrackClass = reducedMotion ? 'mds-motion-track-instant' : 'mds-motion-track-250';

  const plate = (
    <div
      data-audit-block="specimen"
      className="not-prose rounded-sm border-2 border-fd-border bg-fd-card overflow-hidden text-left"
    >
      {/* Top Plate Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-5 py-3 border-b-2 border-fd-border bg-fd-muted">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="font-mono text-xs-tight tracking-label uppercase font-semibold text-brand-primary">
            PL. M01 · MOTION CHOREOGRAPHY
          </span>
          <Badge variant="spec" tone="neutral" color={reducedMotion ? 'warning' : 'info'} statusDot>
            {reducedMotion ? 'REDUCED · INSTANT' : '85% TENSION · 2D EDITORIAL'}
          </Badge>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            aria-pressed={reducedMotion}
            onClick={() => setReducedMotion((prev) => !prev)}
            className={`inline-flex items-center justify-center min-h-11 sm:min-h-10 px-3 rounded-sm font-mono text-xs-tight border-2 transition-colors cursor-pointer ${
              reducedMotion
                ? 'border-brand-primary bg-fd-background text-brand-primary font-semibold'
                : 'border-fd-border bg-fd-background text-text-secondary hover:border-fd-foreground hover:text-fd-foreground'
            }`}
          >
            prefers-reduced-motion: {reducedMotion ? 'reduce' : 'no-preference'}
          </button>

          <button
            type="button"
            onClick={handleReplay}
            className="inline-flex items-center justify-center min-h-11 sm:min-h-10 px-3.5 rounded-sm font-mono text-xs-tight font-semibold tracking-wide uppercase border-2 border-brand-primary bg-fd-background text-brand-primary hover:bg-fd-muted transition-colors cursor-pointer"
          >
            Replay motion
          </button>
        </div>
      </div>

      {/* Interactive Split Stage */}
      <div
        className={
          embedded
            ? 'grid grid-cols-1 divide-y-2 divide-fd-border'
            : 'grid grid-cols-1 lg:grid-cols-12 divide-y-2 lg:divide-y-0 lg:divide-x-2 divide-fd-border'
        }
      >
        {/* Left: Curve + Dual Cadence Tracks */}
        <div className={`${embedded ? '' : 'lg:col-span-6 '}p-5 sm:p-6 space-y-6 bg-fd-background`}>
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <span className="font-mono text-xs-tight tracking-label uppercase text-fd-muted-foreground">
              01 · Curve &amp; Duration Scale
            </span>
            <span className="font-mono text-xs-tight text-brand-primary">
              cubic-bezier(0.16, 1, 0.3, 1)
            </span>
          </div>

          {/* 85% Tension Bezier Plot */}
          <div className="rounded-sm border-2 border-fd-border bg-fd-muted p-4">
            <div className="flex items-center justify-between font-mono text-xs-tight text-fd-muted-foreground mb-2">
              <span>PROGRESS 1.0</span>
              <span>85% INITIAL TENSION · ZERO OVERSHOOT</span>
            </div>
            <svg
              viewBox="0 0 240 112"
              className="w-full h-28 overflow-visible"
              role="img"
              aria-label="Mindulle editorial cubic-bezier(0.16, 1, 0.3, 1) easing curve graph"
            >
              {/* Grid lines */}
              <line x1="16" y1="12" x2="224" y2="12" stroke="currentColor" strokeOpacity="0.16" strokeWidth="1" />
              <line x1="16" y1="56" x2="224" y2="56" stroke="currentColor" strokeOpacity="0.12" strokeWidth="1" strokeDasharray="3 3" />
              <line x1="16" y1="100" x2="224" y2="100" stroke="currentColor" strokeOpacity="0.24" strokeWidth="1" />
              <line x1="16" y1="12" x2="16" y2="100" stroke="currentColor" strokeOpacity="0.24" strokeWidth="1" />
              <line x1="224" y1="12" x2="224" y2="100" stroke="currentColor" strokeOpacity="0.16" strokeWidth="1" />

              {/* Linear baseline reference */}
              <line
                x1="16"
                y1="100"
                x2="224"
                y2="12"
                stroke="currentColor"
                strokeOpacity="0.22"
                strokeWidth="1"
                strokeDasharray="4 4"
              />

              {/* Control point handles for (0.16, 1) and (0.3, 1) */}
              <line x1="16" y1="100" x2="49" y2="12" stroke="var(--mds-color-brand-primary)" strokeOpacity="0.45" strokeWidth="1.5" />
              <line x1="224" y1="12" x2="78" y2="12" stroke="var(--mds-color-brand-primary)" strokeOpacity="0.45" strokeWidth="1.5" />

              {/* Cubic-bezier(0.16, 1, 0.3, 1) curve */}
              <path
                d="M 16 100 C 49 12, 78 12, 224 12"
                fill="none"
                stroke="var(--mds-color-brand-primary)"
                strokeWidth="2.5"
                strokeLinecap="round"
              />

              {/* Control nodes */}
              <circle cx="16" cy="100" r="3.5" fill="currentColor" />
              <circle cx="49" cy="12" r="3" fill="var(--mds-color-brand-primary)" />
              <circle cx="78" cy="12" r="3" fill="var(--mds-color-brand-primary)" />
              <circle cx="224" cy="12" r="3.5" fill="var(--mds-color-brand-primary)" />
            </svg>
            <div className="flex items-center justify-between font-mono text-xs-tight text-fd-muted-foreground mt-1">
              <span>0ms</span>
              <span>P1(0.16, 1) · P2(0.30, 1)</span>
              <span>250ms</span>
            </div>
          </div>

          {/* Dual Cadence Tracks: 150ms Crisp UI vs 250ms Editorial Slide */}
          <div className="space-y-4">
            <div className="space-y-1.5">
              <div className="flex items-center justify-between font-mono text-xs-tight">
                <span className="font-semibold text-fd-foreground">150ms · Crisp UI State</span>
                <span className="text-fd-muted-foreground">--mds-duration-base · color / border</span>
              </div>
              <div className="h-10 rounded-sm border-2 border-fd-border bg-fd-muted px-2 flex items-center justify-between relative overflow-hidden">
                <span
                  className={`inline-flex items-center h-6 px-2.5 rounded-sm border-2 font-mono text-xs-tight font-semibold ${uiTrackClass} ${
                    engaged
                      ? 'border-brand-primary bg-fd-card text-brand-primary translate-x-3'
                      : 'border-fd-border bg-fd-background text-fd-muted-foreground translate-x-0'
                  }`}
                >
                  STATE
                </span>
                <span className="font-mono text-xs-tight text-fd-muted-foreground">
                  {reducedMotion ? '0.01ms instant' : engaged ? 'active · 150ms' : 'resting'}
                </span>
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between font-mono text-xs-tight">
                <span className="font-semibold text-fd-foreground">250ms · Editorial Slide</span>
                <span className="text-fd-muted-foreground">--mds-duration-slow · spatial travel</span>
              </div>
              <div className="h-10 rounded-sm border-2 border-fd-border bg-fd-muted px-2 flex items-center relative overflow-hidden">
                <div className="w-full grid grid-cols-2 items-center">
                  <div
                    className={`w-28 h-6 rounded-sm border-2 flex items-center justify-center font-mono text-xs-tight font-semibold ${slideTrackClass} ${
                      engaged
                        ? 'border-brand-primary bg-fd-card text-fd-foreground translate-x-full'
                        : 'border-fd-border bg-fd-background text-fd-muted-foreground translate-x-0'
                    }`}
                  >
                    SLIDE 250ms
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Track-Matte Mask Reveal & 60ms Stagger Cadence */}
        <div
          className={`${
            embedded ? '' : 'lg:col-span-6 '
          }p-5 sm:p-6 flex flex-col justify-between gap-5 bg-fd-background`}
        >
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <span className="font-mono text-xs-tight tracking-label uppercase text-fd-muted-foreground">
              02 · Track-Matte Mask &amp; 60ms Stagger
            </span>
            <span className="font-mono text-xs-tight text-fd-muted-foreground">
              overflow-hidden · translateY(105% → 0)
            </span>
          </div>

          <div
            key={replayKey}
            className="rounded-sm border-2 border-fd-border bg-fd-muted p-5 space-y-4 flex-1 flex flex-col justify-center"
          >
            {STAGGER_LINES.map((line, idx) => (
              <div
                key={line.index}
                className="border-b border-fd-border last:border-b-0 pb-3 last:pb-0"
              >
                <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-0.5 font-mono text-xs-tight text-fd-muted-foreground mb-1">
                  <span className="text-brand-primary font-semibold whitespace-nowrap">
                    {line.index} · {reducedMotion ? '0ms' : line.delayLabel}
                  </span>
                  <span>{line.meta}</span>
                </div>
                <div className="overflow-hidden py-0.5">
                  <div
                    className={`font-cinematic text-xl sm:text-2xl leading-snug text-fd-foreground break-keep ${
                      reducedMotion ? 'mds-motion-matte--reduced' : 'mds-motion-matte'
                    }`}
                    style={reducedMotion ? undefined : { animationDelay: `${line.delayMs}ms` }}
                  >
                    {copy.motionStaggerHeadlines[idx] ?? line.headline}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <p className="text-xs-tight leading-relaxed text-text-secondary m-0 break-keep">
            {reducedMotion ? copy.motionReducedCaption : copy.motionNormalCaption}
          </p>
        </div>
      </div>

      {/* Bottom Telemetry Strip */}
      <div className="px-4 sm:px-5 py-2.5 border-t-2 border-fd-border bg-fd-muted flex flex-wrap items-center justify-between gap-x-6 gap-y-1 font-mono text-xs-tight text-fd-muted-foreground">
        <span>CURVE: 0.16, 1, 0.3, 1</span>
        <span>UI STATE: 150ms</span>
        <span>EDITORIAL SLIDE: 250ms</span>
        <span>STAGGER: 60ms</span>
      </div>
    </div>
  );

  if (embedded) return plate;

  return (
    <section
      id="motion"
      aria-labelledby="motion-plate-heading"
      className="py-10 border-b border-fd-border text-left"
    >
      <div className="flex flex-wrap justify-between items-baseline gap-3 mb-6">
        <div>
          <span className="font-mono text-xs-tight tracking-label uppercase text-brand-primary block mb-1.5">
            04 · Motion Choreography · 2D Editorial Cadence
          </span>
          <h3 id="motion-plate-heading" className="text-base font-semibold m-0 break-keep">
            {copy.motionSectionHeading}
          </h3>
        </div>
        <span className="font-mono text-xs-tight tracking-wider text-fd-muted-foreground">
          150ms STATE · 250ms SLIDE · 60ms STAGGER
        </span>
      </div>
      {plate}
    </section>
  );
}
