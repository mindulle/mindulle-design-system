'use client';

import React from 'react';
import {
  clearViewTransitionDirection,
  getViewTransitionDirection,
  setViewTransitionDirection,
  type TopbarSection,
} from '@/lib/view-transition';
import { useLanguage } from '@/lib/i18n/context';
import { CHROME_COPY } from '@/lib/i18n/dictionary';

interface TopbarPillToggleProps {
  active: TopbarSection;
  className?: string;
}

/**
 * Wise-style two-pill central toggle: Specimen ↔ Docs.
 * Uses native `<a>` anchors so browsers supporting CSS View Transitions Level 2
 * natively fire `@view-transition { navigation: auto; }` with 0KB extra framework JS.
 */
export function TopbarPillToggle({ active, className = '' }: TopbarPillToggleProps) {
  const { lang } = useLanguage();
  const isDocs = active === 'docs';

  const handleNavigate =
    (target: TopbarSection) => (event: React.MouseEvent<HTMLAnchorElement>) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
        return;
      }
      const dir = getViewTransitionDirection(active, target);
      if (dir) {
        setViewTransitionDirection(dir);
      } else {
        clearViewTransitionDirection();
      }
    };

  return (
    <nav
      aria-label={CHROME_COPY[lang].primaryNavLabel}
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
      <a
        href="/"
        aria-current={!isDocs ? 'page' : undefined}
        data-pill-target="specimen"
        onClick={handleNavigate('specimen')}
        className={`mds-pill-toggle__link mds-focus-ring ${!isDocs ? 'is-active' : ''}`}
      >
        Specimen
      </a>
      <a
        href="/docs"
        aria-current={isDocs ? 'page' : undefined}
        data-pill-target="docs"
        onClick={handleNavigate('docs')}
        className={`mds-pill-toggle__link mds-focus-ring ${isDocs ? 'is-active' : ''}`}
      >
        Docs
      </a>
    </nav>
  );
}
