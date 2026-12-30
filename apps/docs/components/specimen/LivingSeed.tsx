'use client';

import React, { useState } from 'react';
import { SingleSeedMark } from './SingleSeedMark';
import { PappusSeedGlyph } from './PappusSeed';
import { useLanguage } from '@/lib/i18n/context';
import { HOME_COPY } from '@/lib/i18n/dictionary';

/**
 * Living interactive hero emblem:
 * - pointer movement gently sways THE SINGLE SEED ±10° along the stem
 * - pointer leave settles smoothly back to 0°
 * - click emits 3 pappus seeds drifting along a wind arc (CSS motion, reduced-motion static)
 */
export function LivingSeed() {
  const [angle, setAngle] = useState(0);
  const [burstKey, setBurstKey] = useState(0);
  const { lang } = useLanguage();
  const copy = HOME_COPY[lang];

  const handlePointerMove = (event: React.MouseEvent<HTMLButtonElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const width = rect.width > 0 ? rect.width : 240;
    const centerX = rect.left + width / 2;
    const normalized = Math.max(-1, Math.min(1, (event.clientX - centerX) / (width / 2)));
    setAngle(Number((normalized * 10).toFixed(2)));
  };

  const handlePointerLeave = () => setAngle(0);

  const handleClick = () => {
    setBurstKey((key) => key + 1);
  };

  return (
    <button
      type="button"
      data-living-seed=""
      data-seed-angle={angle}
      data-seed-burst={burstKey}
      aria-label={copy.livingSeedLabel}
      onClick={handleClick}
      onMouseMove={handlePointerMove}
      onMouseLeave={handlePointerLeave}
      className="mds-focus-ring relative flex aspect-square w-56 cursor-pointer items-center justify-center rounded-sm border-2 border-fd-border bg-fd-background sm:w-64"
    >
      <span
        aria-hidden="true"
        className="absolute top-2 left-2 h-4 w-4 border-t-2 border-l-2 border-brand-primary"
      />
      <span
        aria-hidden="true"
        className="absolute top-2 right-2 h-4 w-4 border-t-2 border-r-2 border-brand-primary"
      />
      <span
        aria-hidden="true"
        className="absolute bottom-2 left-2 h-4 w-4 border-b-2 border-l-2 border-brand-primary"
      />
      <span
        aria-hidden="true"
        className="absolute bottom-2 right-2 h-4 w-4 border-b-2 border-r-2 border-brand-primary"
      />

      <span
        className="mds-seed-living"
        style={{ '--mds-seed-angle': `${angle}deg` } as React.CSSProperties}
      >
        <SingleSeedMark decorative className="h-36 w-36 text-fd-foreground sm:h-44 sm:w-44" />
      </span>

      <svg
        viewBox="0 0 200 200"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full overflow-visible text-fd-foreground"
      >
        {burstKey > 0 &&
          [1, 2, 3].map((index) => (
            <g
              key={`${burstKey}-${index}`}
              data-hero-seed={index}
              className={`mds-hero-seed mds-hero-seed--burst mds-hero-seed--${index}`}
            >
              <g transform={`translate(-8 -12) scale(${0.72 + index * 0.1})`}>
                <PappusSeedGlyph />
              </g>
            </g>
          ))}
      </svg>

      <span className="absolute bottom-3 left-3 right-3 text-center font-mono text-xs-tight uppercase tracking-wider text-fd-muted-foreground">
        The Single Seed · Option 01
      </span>
    </button>
  );
}
