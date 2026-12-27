import React from 'react';
import Link from 'next/link';

type TopbarSection = 'specimen' | 'docs';

interface TopbarPillToggleProps {
  active: TopbarSection;
  className?: string;
}

/**
 * Wise-style two-pill central toggle: Specimen ↔ Docs.
 * The active indicator slides with cubic-bezier(0.15, 0.85, 0.25, 1) over 280ms.
 */
export function TopbarPillToggle({ active, className = '' }: TopbarPillToggleProps) {
  const isDocs = active === 'docs';
  return (
    <nav
      aria-label="Primary"
      data-topbar-pill-toggle=""
      data-active={active}
      className={`mds-pill-toggle ${className}`}
    >
      <span
        aria-hidden="true"
        data-pill-indicator=""
        data-pill-active={active}
        className={`mds-pill-toggle__indicator ${isDocs ? 'mds-pill-toggle__indicator--docs' : ''}`}
      />
      <Link
        href="/"
        aria-current={!isDocs ? 'page' : undefined}
        className={`mds-pill-toggle__link mds-focus-ring ${!isDocs ? 'is-active' : ''}`}
      >
        Specimen
      </Link>
      <Link
        href="/docs"
        aria-current={isDocs ? 'page' : undefined}
        className={`mds-pill-toggle__link mds-focus-ring ${isDocs ? 'is-active' : ''}`}
      >
        Docs
      </Link>
    </nav>
  );
}
