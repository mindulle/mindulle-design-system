'use client';

import React, { useEffect, useState } from 'react';
import { applyTheme, readStoredTheme, type MdsTheme } from '@/lib/theme';

/**
 * Right-side DAY ↔ NIGHT toggle.
 * DAY = #FBF9F5 paper, NIGHT = #111318 dark ink keyline blueprint.
 * State is persisted in localStorage and mirrored to class/dataset on <html>.
 */
export function DayNightToggle() {
  const [theme, setTheme] = useState<MdsTheme>('day');
  const [mounted, setMounted] = useState(false);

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

  return (
    <div
      role="group"
      aria-label="DAY / NIGHT 테마 전환"
      data-theme-toggle=""
      data-active-theme={theme}
      className="mds-theme-toggle"
    >
      <button
        type="button"
        data-theme-option="day"
        aria-pressed={mounted ? theme === 'day' : true}
        onClick={() => select('day')}
        className={`mds-theme-toggle__option mds-focus-ring ${theme === 'day' ? 'is-active' : ''}`}
      >
        DAY
      </button>
      <button
        type="button"
        data-theme-option="night"
        aria-pressed={mounted ? theme === 'night' : false}
        onClick={() => select('night')}
        className={`mds-theme-toggle__option mds-focus-ring ${theme === 'night' ? 'is-active' : ''}`}
      >
        NIGHT
      </button>
    </div>
  );
}

/** Backwards-compatible alias for older imports. */
export const NightEditionToggle = DayNightToggle;
