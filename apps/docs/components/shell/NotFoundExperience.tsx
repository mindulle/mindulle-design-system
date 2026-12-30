'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { PappusSeedGlyph } from '@/components/specimen/PappusSeed';
import { useLanguage } from '@/lib/i18n/context';
import { NOT_FOUND_COPY } from '@/lib/i18n/dictionary';

const WIND_PATH = 'M 20 190 C 150 40 310 250 470 110 C 560 30 660 70 760 128';
const SEED_COUNT = 6;

export function NotFoundExperience() {
  const [gustKey, setGustKey] = useState(0);
  const gusted = gustKey > 0;
  const { lang } = useLanguage();
  const copy = NOT_FOUND_COPY[lang];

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
          {copy.quote}
        </p>
        <p className="text-base leading-relaxed text-text-secondary m-0 mb-8 max-w-xl break-keep">
          {copy.body}
        </p>
        <Link
          href="/"
          data-not-found-home=""
          className="mds-focus-ring inline-flex min-h-11 items-center justify-center gap-2 rounded-sm border-2 border-brand-primary bg-brand-primary px-5 font-sans-ui text-sm font-semibold text-text-inverse no-underline transition-colors hover:bg-brand-primary-hover"
        >
          {copy.backCta}
        </Link>
      </div>

      <button
        type="button"
        onClick={triggerGust}
        onMouseEnter={triggerGust}
        aria-label={copy.windAria}
        data-not-found-wind=""
        data-gust={gustKey}
        className="mds-focus-ring mt-8 block w-full cursor-pointer rounded-sm border-0 bg-transparent p-0 text-fd-foreground"
      >
        <svg
          viewBox="0 0 800 260"
          className="h-56 w-full sm:h-64"
          role="img"
          aria-label={copy.svgAria}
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
          {Array.from({ length: SEED_COUNT }, (_, index) => (
            <g
              key={`${gustKey}-${index}`}
              data-seed-index={index + 1}
              className={`mds-seed-drift mds-seed-drift--${index + 1} ${
                gusted ? 'mds-seed-drift--gust' : ''
              } text-fd-foreground`}
            >
              <g transform={`scale(${0.78 + index * 0.05})`}>
                <PappusSeedGlyph />
              </g>
            </g>
          ))}
        </svg>
        <span className="mt-2 block text-center font-mono text-xs-tight uppercase tracking-wider text-fd-muted-foreground">
          {gusted ? 'Gust · seeds launched' : 'Hover or tap to blow the seeds'}
        </span>
      </button>
    </section>
  );
}
