'use client';

import React, { useRef } from 'react';
import { useLanguage } from '@/lib/i18n/context';
import { CHROME_COPY } from '@/lib/i18n/dictionary';
import type { MdsLang } from '@/lib/i18n/lang';

/**
 * Minimal, MDS-token-styled KR | EN segmented language switch.
 * Sits cleanly beside DayNightToggle in the top header on desktop and mobile.
 */
export function LanguageToggle() {
  const { lang, setLang, mounted } = useLanguage();
  const copy = CHROME_COPY[lang];
  const koRef = useRef<HTMLButtonElement>(null);
  const enRef = useRef<HTMLButtonElement>(null);

  const handleSelect = (next: MdsLang) => {
    if (next !== lang) {
      setLang(next);
    }
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, current: MdsLang) => {
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault();
      const target: MdsLang = current === 'ko' ? 'en' : 'ko';
      handleSelect(target);
      (target === 'ko' ? koRef.current : enRef.current)?.focus();
    }
  };

  return (
    <div
      role="group"
      aria-label={copy.langGroupLabel}
      data-lang-switch=""
      data-active-lang={lang}
      data-lang-mounted={mounted ? 'true' : 'false'}
      className="mds-lang-switch"
    >
      <button
        ref={koRef}
        type="button"
        aria-pressed={lang === 'ko'}
        aria-label={copy.langKoLabel}
        data-lang-option="ko"
        onClick={() => handleSelect('ko')}
        onKeyDown={(event) => handleKeyDown(event, 'ko')}
        className={`mds-lang-switch__btn mds-lang-switch__btn--start mds-focus-ring ${
          lang === 'ko' ? 'is-active' : ''
        }`}
      >
        KR
      </button>
      <span aria-hidden="true" className="mds-lang-switch__divider" />
      <button
        ref={enRef}
        type="button"
        aria-pressed={lang === 'en'}
        aria-label={copy.langEnLabel}
        data-lang-option="en"
        onClick={() => handleSelect('en')}
        onKeyDown={(event) => handleKeyDown(event, 'en')}
        className={`mds-lang-switch__btn mds-lang-switch__btn--end mds-focus-ring ${
          lang === 'en' ? 'is-active' : ''
        }`}
      >
        EN
      </button>
    </div>
  );
}
