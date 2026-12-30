import React from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, waitFor } from '@testing-library/react';
import HomePage from '@/app/page';
import { LanguageProvider } from '@/lib/i18n/context';
import {
  applyLang,
  LANG_INIT_SCRIPT,
  LANG_STORAGE_KEY,
  normalizeLang,
  parseLangFromSearch,
  readStoredLang,
  resolveInitialLang,
} from '@/lib/i18n/lang';
import { resolveDocumentTitle } from '@/lib/i18n/dictionary';
import { LanguageToggle } from '@/components/shell/LanguageToggle';
import { DayNightToggle } from '@/components/shell/DayNightToggle';
import { LawStressLab } from '@/components/rules/LawStressLab';
import { ErrataComparator } from '@/components/errata/ErrataComparator';
import { NotFoundExperience } from '@/components/shell/NotFoundExperience';
import { VisualComponentIndex } from '@/components/docs/VisualComponentIndex';

let mockedPathname = '/';

vi.mock('next/navigation', () => ({
  usePathname: () => mockedPathname,
}));

beforeEach(() => {
  mockedPathname = '/';
  localStorage.clear();
  window.history.replaceState(null, '', '/');
  document.documentElement.lang = 'ko';
  delete document.documentElement.dataset.lang;
  document.documentElement.className = '';
  delete document.documentElement.dataset.theme;
  document.title = '민들레 디자인 시스템 (MDS) — 공식 문서';
});

afterEach(() => {
  cleanup();
  localStorage.clear();
  window.history.replaceState(null, '', '/');
});

describe('i18n language resolution & persistence', () => {
  it('normalizes ko/en case-insensitively and rejects unsupported values', () => {
    expect(normalizeLang('en')).toBe('en');
    expect(normalizeLang('EN')).toBe('en');
    expect(normalizeLang(' En ')).toBe('en');
    expect(normalizeLang('ko')).toBe('ko');
    expect(normalizeLang('KO')).toBe('ko');
    expect(normalizeLang('fr')).toBeNull();
    expect(normalizeLang('')).toBeNull();
    expect(normalizeLang(null)).toBeNull();
  });

  it('parses ?lang= query parameters case-insensitively', () => {
    expect(parseLangFromSearch('?lang=en')).toBe('en');
    expect(parseLangFromSearch('?foo=1&LANG=EN')).toBe('en');
    expect(parseLangFromSearch('?lang=Ko')).toBe('ko');
    expect(parseLangFromSearch('?lang=jp')).toBeNull();
    expect(parseLangFromSearch('')).toBeNull();
  });

  it('applies strict priority: query param > localStorage > ko default', () => {
    expect(resolveInitialLang({ search: '' })).toEqual({ lang: 'ko', fromQuery: false });

    localStorage.setItem(LANG_STORAGE_KEY, 'en');
    expect(readStoredLang()).toBe('en');
    expect(resolveInitialLang({ search: '' })).toEqual({ lang: 'en', fromQuery: false });
    expect(resolveInitialLang({ search: '?lang=fr' })).toEqual({ lang: 'en', fromQuery: false });

    expect(resolveInitialLang({ search: '?lang=ko' })).toEqual({ lang: 'ko', fromQuery: true });
    localStorage.setItem(LANG_STORAGE_KEY, 'ko');
    expect(resolveInitialLang({ search: '?lang=EN' })).toEqual({ lang: 'en', fromQuery: true });
  });

  it('pre-paint init script resolves ?lang=en, saves to localStorage, and sets <html lang>', () => {
    window.history.replaceState(null, '', '/?lang=EN');
    // Execute the static inline init script in jsdom
    window.eval(LANG_INIT_SCRIPT);

    expect(document.documentElement.lang).toBe('en');
    expect(document.documentElement.dataset.lang).toBe('en');
    expect(localStorage.getItem(LANG_STORAGE_KEY)).toBe('en');
  });

  it('updates existing ?lang= param via history.replaceState without touching clean URLs', () => {
    window.history.replaceState(null, '', '/rules#law-01');
    applyLang('en', { persist: true, syncUrlQuery: true });
    expect(window.location.pathname + window.location.search + window.location.hash).toBe(
      '/rules#law-01'
    );

    window.history.replaceState(null, '', '/?lang=en&tab=1#bento');
    applyLang('ko', { persist: true, syncUrlQuery: true });
    expect(window.location.search).toContain('lang=ko');
    expect(window.location.search).toContain('tab=1');
    expect(window.location.hash).toBe('#bento');
  });

  it('resolves document titles cleanly for known and nested docs routes', () => {
    expect(resolveDocumentTitle('/', 'ko', '')).toContain('민들레 디자인 시스템');
    expect(resolveDocumentTitle('/', 'en', '')).toBe(
      'Mindulle Design System (MDS) — Specimen & Documentation'
    );
    expect(
      resolveDocumentTitle('/docs/components/button', 'en', 'Button | 민들레 디자인 시스템 (MDS)')
    ).toBe('Button | Mindulle Design System (MDS)');
    expect(
      resolveDocumentTitle('/docs/components/button', 'ko', 'Button | 민들레 디자인 시스템 (MDS)')
    ).toBe('Button | 민들레 디자인 시스템 (MDS)');
  });
});

describe('KR | EN interactive toggle & UI rendering', () => {
  it('defaults to Korean (lang="ko") when unset', async () => {
    const { container } = render(
      <LanguageProvider>
        <HomePage />
      </LanguageProvider>
    );

    await waitFor(() => expect(document.documentElement.lang).toBe('ko'));
    expect(container.textContent).toContain('세 개의 조형 법칙');
    expect(container.textContent).toContain('만지면 드러나는 여덟 개의 표본');
    expect(container.textContent).toContain('케이스 스터디');

    const krBtn = container.querySelector('[data-lang-option="ko"]') as HTMLButtonElement;
    const enBtn = container.querySelector('[data-lang-option="en"]') as HTMLButtonElement;
    expect(krBtn.getAttribute('aria-pressed')).toBe('true');
    expect(enBtn.getAttribute('aria-pressed')).toBe('false');
  });

  it('loads directly in English via ?lang=en, updates document title, and persists to localStorage', async () => {
    window.history.replaceState(null, '', '/?lang=en');

    const { container } = render(
      <LanguageProvider>
        <HomePage />
      </LanguageProvider>
    );

    await waitFor(() => expect(document.documentElement.lang).toBe('en'));
    expect(localStorage.getItem(LANG_STORAGE_KEY)).toBe('en');
    expect(document.title).toBe('Mindulle Design System (MDS) — Specimen & Documentation');
    expect(container.textContent).toContain('Experience 3 structural laws');
    expect(container.textContent).toContain('Eight Interactive Specimens');
    expect(container.textContent).toContain('Case Studies');

    const enBtn = container.querySelector('[data-lang-option="en"]') as HTMLButtonElement;
    expect(enBtn.getAttribute('aria-pressed')).toBe('true');
  });

  it('toggles KR ↔ EN interactively, persists across remount, and preserves theme state', async () => {
    const { container, unmount } = render(
      <LanguageProvider>
        <HomePage />
      </LanguageProvider>
    );

    await waitFor(() => expect(document.documentElement.lang).toBe('ko'));

    // Toggle theme to NIGHT first
    const themeSwitch = container.querySelector('[data-theme-switch]') as HTMLButtonElement;
    fireEvent.click(themeSwitch);
    expect(document.documentElement.classList.contains('dark')).toBe(true);
    expect(localStorage.getItem('theme')).toBe('dark');

    // Toggle language to EN
    const enBtn = container.querySelector('[data-lang-option="en"]') as HTMLButtonElement;
    fireEvent.click(enBtn);
    await waitFor(() => expect(document.documentElement.lang).toBe('en'));
    expect(localStorage.getItem(LANG_STORAGE_KEY)).toBe('en');
    expect(container.textContent).toContain('Eight Interactive Specimens');

    // Theme must remain NIGHT untouched
    expect(document.documentElement.classList.contains('dark')).toBe(true);
    expect(localStorage.getItem('theme')).toBe('dark');

    // Simulate reload (remount without query param) -> stays EN from localStorage
    unmount();
    const remounted = render(
      <LanguageProvider>
        <HomePage />
      </LanguageProvider>
    );
    await waitFor(() => expect(document.documentElement.lang).toBe('en'));
    expect(remounted.container.textContent).toContain('Eight Interactive Specimens');

    // Toggle back to KR via keyboard ArrowLeft
    const remountedEnBtn = remounted.container.querySelector(
      '[data-lang-option="en"]'
    ) as HTMLButtonElement;
    fireEvent.keyDown(remountedEnBtn, { key: 'ArrowLeft' });
    await waitFor(() => expect(document.documentElement.lang).toBe('ko'));
    expect(localStorage.getItem(LANG_STORAGE_KEY)).toBe('ko');
    expect(remounted.container.textContent).toContain('만지면 드러나는 여덟 개의 표본');
  });

  it('translates showcase & chrome components cleanly in EN mode', async () => {
    window.history.replaceState(null, '', '/?lang=en');

    const { container } = render(
      <LanguageProvider>
        <LanguageToggle />
        <DayNightToggle />
        <LawStressLab />
        <ErrataComparator />
        <NotFoundExperience />
        <VisualComponentIndex />
      </LanguageProvider>
    );

    await waitFor(() => expect(document.documentElement.lang).toBe('en'));
    expect(container.textContent).toContain('2px · 4px · 6px Stress Test');
    expect(container.textContent).toContain('Reset to Canonical (2·4·6)');
    expect(container.textContent).toContain('Click any anti-pattern to snap to the canonical rule');
    expect(container.textContent).toContain('This page drifted away in the wind.');
    expect(container.textContent).toContain('Back to Specimen');
    expect(container.textContent).toContain('Live Component Cards');
    expect(container.textContent).toContain('Live Foundation Cards');
    expect(
      container.querySelector('[data-theme-switch]')?.getAttribute('aria-label')
    ).toContain('DAY theme active');
  });
});
