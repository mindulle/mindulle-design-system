'use client';

import React, { useEffect, useState } from 'react';
import { applyTheme, readStoredTheme, type MdsTheme } from '@/lib/theme';
import { useLanguage } from '@/lib/i18n/context';
import { CHROME_COPY } from '@/lib/i18n/dictionary';

function SunIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.66 6.34l1.41-1.41" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M20.5 14.2A8.5 8.5 0 1 1 9.8 3.5a6.8 6.8 0 0 0 10.7 10.7Z" />
    </svg>
  );
}

/**
 * Right-side DAY ↔ NIGHT tactile switch.
 * DAY = #FBF9F5 paper, NIGHT = #111318 dark ink keyline blueprint.
 * State is persisted in localStorage and mirrored to class/dataset on <html>.
 */
export function DayNightToggle() {
  const [theme, setTheme] = useState<MdsTheme>('day');
  const [mounted, setMounted] = useState(false);
  const { lang } = useLanguage();
  const copy = CHROME_COPY[lang];

  useEffect(() => {
    const initial = readStoredTheme();
    setTheme(initial);
    applyTheme(initial, { persist: false });
    setMounted(true);
  }, []);

  const select = (next: MdsTheme) => {
    setTheme(next);
    applyTheme(next, { persist: true });
  };

  const isNight = theme === 'night';
  const label = isNight ? copy.themeNightLabel : copy.themeDayLabel;

  return (
    <button
      type="button"
      role="switch"
      aria-checked={mounted ? isNight : false}
      aria-label={label}
      title={label}
      data-theme-toggle=""
      data-theme-switch=""
      data-active-theme={theme}
      data-theme-mounted={mounted ? 'true' : 'false'}
      onClick={() => select(isNight ? 'day' : 'night')}
      className="mds-theme-switch mds-focus-ring"
    >
      <span className="mds-theme-switch__track" aria-hidden="true">
        <span className="mds-theme-switch__icon mds-theme-switch__icon--sun">
          <SunIcon />
        </span>
        <span className="mds-theme-switch__icon mds-theme-switch__icon--moon">
          <MoonIcon />
        </span>
        <span className="mds-theme-switch__thumb">
          <span className="mds-theme-switch__thumb-icon mds-theme-switch__thumb-icon--sun">
            <SunIcon />
          </span>
          <span className="mds-theme-switch__thumb-icon mds-theme-switch__thumb-icon--moon">
            <MoonIcon />
          </span>
        </span>
      </span>
      <span className="sr-only">DAY</span>
      <span className="sr-only">NIGHT</span>
    </button>
  );
}

/** Backwards-compatible alias for older imports. */
export const NightEditionToggle = DayNightToggle;
