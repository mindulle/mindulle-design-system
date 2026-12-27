import React from 'react';

interface SingleSeedMarkProps {
  className?: string;
  /** Hide from assistive tech when decorative. */
  decorative?: boolean;
}

/**
 * THE SINGLE SEED — canonical Option 1 silhouette (Open Arc + Echo + 2px Stem + Seed).
 * Monochrome line work in currentColor with the 15% amber seed accent.
 */
export function SingleSeedMark({ className = '', decorative = false }: SingleSeedMarkProps) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      className={className}
      role={decorative ? undefined : 'img'}
      aria-label={decorative ? undefined : 'THE SINGLE SEED 민들레 홀씨 심볼'}
      aria-hidden={decorative ? true : undefined}
    >
      <path
        d="M 27 38 A 36 36 0 0 1 93 38"
        stroke="currentColor"
        strokeWidth="3.6"
        strokeLinecap="round"
      />
      <path
        d="M 42 53 A 21 21 0 0 1 78 53"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        opacity="0.52"
      />
      <line
        x1="60"
        y1="29"
        x2="60"
        y2="89"
        stroke="currentColor"
        strokeWidth="3.6"
        strokeLinecap="round"
      />
      <circle cx="60" cy="99.5" r="6.75" className="fill-brand-primary" />
    </svg>
  );
}
