import React from 'react';
import { MindulleLogo } from '@mindulle/ui';

interface BrandMarkProps {
  /** Compact hides the secondary micro-label on tighter viewports. */
  compact?: boolean;
  className?: string;
}

/**
 * Canonical left-side masthead mark: THE SINGLE SEED silhouette + MINDULLE.
 */
export function BrandMark({ compact = false, className = '' }: BrandMarkProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <MindulleLogo size={22} aria-hidden="true" className="shrink-0 text-text-primary" />
      <span className="flex items-center gap-2.5">
        {!compact && (
          <span className="hidden font-mono text-xs-tight uppercase tracking-display text-text-secondary lg:inline">
            The Single Seed
          </span>
        )}
        <span className="font-cinematic text-lg font-semibold tracking-wide text-text-primary">
          MINDULLE
        </span>
      </span>
    </span>
  );
}
