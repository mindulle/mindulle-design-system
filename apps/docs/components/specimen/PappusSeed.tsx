import React from 'react';

/** Minimal monochrome pappus glyph centred on (0, 0). */
export function PappusSeedGlyph() {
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
