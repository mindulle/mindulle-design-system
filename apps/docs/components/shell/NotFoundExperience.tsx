'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';

const WIND_PATH = 'M 20 190 C 150 40 310 250 470 110 C 560 30 660 70 760 128';

const SEEDS = [
  { dur: 8.5, begin: 0, scale: 0.9 },
  { dur: 9.8, begin: 1.4, scale: 1.05 },
  { dur: 7.6, begin: 2.6, scale: 0.8 },
  { dur: 10.6, begin: 3.8, scale: 1.1 },
  { dur: 8.9, begin: 5.1, scale: 0.86 },
  { dur: 11.2, begin: 6.4, scale: 0.96 },
];

const STATIC_SEEDS = [
  { x: 72, y: 122, rotate: -18, scale: 0.9 },
  { x: 196, y: 152, rotate: 12, scale: 1.05 },
  { x: 336, y: 148, rotate: -6, scale: 0.8 },
  { x: 486, y: 112, rotate: 22, scale: 1.1 },
  { x: 612, y: 80, rotate: 8, scale: 0.86 },
  { x: 710, y: 108, rotate: 26, scale: 0.96 },
];

function SeedGlyph() {
  return (
    <g fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
      <circle cx="0" cy="0" r="3.2" fill="currentColor" stroke="none" />
      <path d="M -1 -3 C -10 -12, -11 -22, -6 -30" />
      <path d="M 0 -3 C -1 -14, 2 -24, 8 -31" />
      <path d="M 1 -3 C 9 -11, 17 -16, 24 -18" />
      <path d="M -2 -2 C -12 -5, -21 -4, -28 0" />
      <path d="M -5 -30 L -9 -34 M -5 -30 L -1 -35 M 8 -31 L 6 -37 M 8 -31 L 13 -33 M 24 -18 L 28 -22 M 24 -18 L 29 -15" />
    </g>
  );
}

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return;
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(media.matches);
    const onChange = (event: MediaQueryListEvent) => setReduced(event.matches);
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);

  return reduced;
}

export function NotFoundExperience() {
  const reducedMotion = usePrefersReducedMotion();
  const [gustKey, setGustKey] = useState(0);
  const gusted = gustKey > 0;

  const triggerGust = () => {
    setGustKey((k) => k + 1);
  };

  return (
    <section
      aria-labelledby="not-found-heading"
      className="mds-blueprint-grid relative overflow-hidden py-10 text-left sm:py-16"
    >
      <div className="relative z-10 max-w-3xl">
        <div className="font-mono text-xs-tight font-semibold uppercase tracking-display text-brand-primary mb-4">
          Error 404 · Lost in the wind
        </div>
        <h1
          id="not-found-heading"
          className="font-cinematic text-8xl font-normal leading-none tracking-tight text-fd-foreground m-0 mb-5 sm:text-9xl"
        >
          404
        </h1>
        <p className="font-cinematic text-3xl leading-snug tracking-tight text-fd-foreground m-0 mb-4 break-keep sm:text-4xl">
          “이 페이지는 바람에 날아가고 없습니다.”
        </p>
        <p className="text-base leading-relaxed text-text-secondary m-0 mb-8 max-w-xl break-keep">
          THE SINGLE SEED 홀씨가 바람 궤적을 따라 흩어졌습니다. 주소를 확인하거나 표본집으로 돌아가
          다시 탐색해 보세요.
        </p>
        <Link
          href="/"
          data-not-found-home=""
          className="mds-focus-ring inline-flex min-h-11 items-center justify-center gap-2 rounded-sm border-2 border-brand-primary bg-brand-primary px-5 font-sans-ui text-sm font-semibold text-text-inverse no-underline transition-colors hover:bg-brand-primary-hover"
        >
          ← Specimen 으로 돌아가기
        </Link>
      </div>

      <button
        type="button"
        onClick={triggerGust}
        onMouseEnter={triggerGust}
        aria-label="바람을 불어 홀씨 날리기"
        data-not-found-wind=""
        data-gust={gustKey}
        className="mds-focus-ring mt-8 block w-full cursor-pointer rounded-sm border-0 bg-transparent p-0 text-fd-foreground"
      >
        <svg
          viewBox="0 0 800 260"
          className="h-56 w-full sm:h-64"
          role="img"
          aria-label="점선 바람 궤적을 따라 날아가는 THE SINGLE SEED 민들레 홀씨"
        >
          <path
            id="mds-wind-curve"
            d={WIND_PATH}
            fill="none"
            stroke="currentColor"
            strokeOpacity="0.42"
            strokeWidth="1"
            strokeLinecap="round"
            strokeDasharray="2 9"
          />
          {reducedMotion
            ? STATIC_SEEDS.map((seed, index) => (
                <g
                  key={index}
                  transform={`translate(${seed.x} ${seed.y}) rotate(${seed.rotate}) scale(${seed.scale})`}
                  className="text-fd-foreground"
                >
                  <SeedGlyph />
                </g>
              ))
            : SEEDS.map((seed, index) => (
                <g key={`${gustKey}-${index}`} className="text-fd-foreground">
                  <animateMotion
                    path={WIND_PATH}
                    dur={`${gusted ? seed.dur * 0.45 : seed.dur}s`}
                    begin={`${gusted ? 0 : -seed.begin}s`}
                    repeatCount="indefinite"
                    rotate="auto"
                  />
                  <g transform={`scale(${seed.scale})`}>
                    <SeedGlyph />
                  </g>
                </g>
              ))}
        </svg>
        <span className="mt-2 block text-center font-mono text-xs-tight uppercase tracking-wider text-fd-muted-foreground">
          {reducedMotion
            ? 'Reduced motion · static field'
            : gusted
              ? 'Gust · seeds launched'
              : 'Hover or tap to blow the seeds'}
        </span>
      </button>
    </section>
  );
}
