import React from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, waitFor } from '@testing-library/react';
import HomePage from '@/app/page';
import { LanguageProvider, useLanguage } from '@/lib/i18n/context';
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
import { QuickstartEnBody, QUICKSTART_EN_TOC } from '@/components/docs/QuickstartEnBody';
import {
  ComponentsIndexEnBody,
  COMPONENTS_INDEX_EN_TOC,
} from '@/components/docs/ComponentsIndexEnBody';
import { LocalizedDocsPage, translateTocItems } from '@/components/docs/LocalizedDocsPage';
import { localizeTreeToEn } from '@/components/docs/LocalizedDocsLayout';
import RulesPage from '@/app/rules/page';
import ErrataPage from '@/app/errata/page';
import type { PageTree } from 'fumadocs-core/server';
import type { TOCItemType } from 'fumadocs-core/toc';

let mockedPathname = '/';

vi.mock('next/navigation', () => ({
  usePathname: () => mockedPathname,
}));

vi.mock('fumadocs-ui/layouts/notebook', () => ({
  DocsLayout: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
}));

vi.mock('fumadocs-ui/page', () => ({
  DocsPage: ({ toc = [], children }: { toc?: TOCItemType[]; children?: React.ReactNode }) => (
    <div data-mock-docs-page="">
      <nav data-mock-toc="">
        {toc.map((item) => (
          <a key={item.url} href={item.url}>
            {item.title}
          </a>
        ))}
      </nav>
      <article>{children}</article>
    </div>
  ),
  DocsTitle: ({ children }: { children?: React.ReactNode }) => <h1>{children}</h1>,
  DocsDescription: ({ children }: { children?: React.ReactNode }) => <p>{children}</p>,
  DocsBody: ({ children }: { children?: React.ReactNode }) => <div>{children}</div>,
}));

vi.mock('fumadocs-ui/components/card', () => ({
  Cards: ({ children }: { children?: React.ReactNode }) => <div>{children}</div>,
  Card: ({
    title,
    description,
    href,
  }: {
    title: React.ReactNode;
    description?: React.ReactNode;
    href?: string;
  }) => (
    <a href={href}>
      <strong>{title}</strong>
      <span>{description}</span>
    </a>
  ),
}));

vi.mock('fumadocs-ui/components/codeblock', () => ({
  CodeBlock: ({ children }: { children?: React.ReactNode }) => <figure>{children}</figure>,
  Pre: ({ children }: { children?: React.ReactNode }) => <pre>{children}</pre>,
}));

vi.mock('fumadocs-ui/components/heading', () => ({
  Heading: ({
    as: Tag = 'h2',
    id,
    children,
  }: {
    as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
    id?: string;
    children?: React.ReactNode;
  }) => <Tag id={id}>{children}</Tag>,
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
    expect(container.textContent).toContain('Sync tokens');
    expect(container.textContent).toContain('Saved');
    expect(container.textContent).toContain('Design tokens have been synchronized.');
    expect(
      (container.querySelector('input[aria-label="Input preview"]') as HTMLInputElement)?.value
    ).toBe('Mindulle Specimen');
    expect(
      (container.querySelector('textarea[aria-label="Textarea preview"]') as HTMLTextAreaElement)
        ?.value
    ).toBe('Multi-line text specimen');
    expect(container.textContent).not.toContain('토큰 동기화');
    expect(container.textContent).not.toContain('저장 완료');
    expect(
      container.querySelector('[data-theme-switch]')?.getAttribute('aria-label')
    ).toContain('DAY theme active');
  });

  it('updates document.title across client-side SPA route transitions without stale lock-in', async () => {
    mockedPathname = '/docs/components/button';
    window.history.replaceState(null, '', '/docs/components/button?lang=en');
    document.title = 'Button | 민들레 디자인 시스템 (MDS)';

    const { container, rerender } = render(
      <LanguageProvider>
        <LanguageToggle />
      </LanguageProvider>
    );

    await waitFor(() =>
      expect(document.title).toBe('Button | Mindulle Design System (MDS)')
    );

    // Simulate SPA route transition where usePathname() updates BEFORE Next.js hoists the new <title>
    mockedPathname = '/docs/components/badge';
    rerender(
      <LanguageProvider>
        <LanguageToggle />
      </LanguageProvider>
    );

    // Next.js 15 / React 19 subsequently hoists the new route's Korean <title>
    const titleEl = document.head.querySelector('title') ?? document.createElement('title');
    titleEl.textContent = 'Badge | 민들레 디자인 시스템 (MDS)';
    if (!titleEl.parentNode) document.head.appendChild(titleEl);

    await waitFor(() =>
      expect(document.title).toBe('Badge | Mindulle Design System (MDS)')
    );

    // Switching to KO must restore Badge's Korean title (never stale Button title)
    fireEvent.click(container.querySelector('[data-lang-option="ko"]') as HTMLButtonElement);
    await waitFor(() =>
      expect(document.title).toBe('Badge | 민들레 디자인 시스템 (MDS)')
    );

    // Switching back to EN translates Badge cleanly again
    fireEvent.click(container.querySelector('[data-lang-option="en"]') as HTMLButtonElement);
    await waitFor(() =>
      expect(document.title).toBe('Badge | Mindulle Design System (MDS)')
    );
  });

  it('keeps toggleLang pure under React.StrictMode', async () => {
    function ToggleProbe() {
      const { lang, toggleLang } = useLanguage();
      return (
        <button type="button" data-probe-toggle="" onClick={toggleLang}>
          {lang}
        </button>
      );
    }

    const { container } = render(
      <React.StrictMode>
        <LanguageProvider>
          <ToggleProbe />
        </LanguageProvider>
      </React.StrictMode>
    );

    const btn = container.querySelector('[data-probe-toggle]') as HTMLButtonElement;
    await waitFor(() => expect(btn.textContent).toBe('ko'));

    fireEvent.click(btn);
    await waitFor(() => expect(btn.textContent).toBe('en'));
    expect(localStorage.getItem(LANG_STORAGE_KEY)).toBe('en');

    fireEvent.click(btn);
    await waitFor(() => expect(btn.textContent).toBe('ko'));
    expect(localStorage.getItem(LANG_STORAGE_KEY)).toBe('ko');
  });

  it('renders native English Quickstart body & TOC on /docs?lang=en while preserving Korean default', async () => {
    const sampleTree: PageTree.Root = {
      $id: 'docs-test',
      name: '민들레 문서',
      children: [
        { type: 'separator', name: '개요' },
        {
          type: 'page',
          name: 'Quickstart',
          url: '/docs',
          description: '민들레 디자인 시스템 설치 가이드',
        },
        {
          type: 'page',
          name: 'Master Brand Book',
          url: '/docs/brand',
          description: '민들레 통합 시각 헌법',
        },
      ],
    };

    // Tree localization translates root/separators/descriptions and busts PageFooter cache via distinct $id
    const enTree = localizeTreeToEn(sampleTree);
    expect(enTree.$id).toBe('docs-test-en');
    expect(enTree.name).toBe('Mindulle Docs');
    expect(enTree.children[0].type === 'separator' && enTree.children[0].name).toBe('Overview');
    expect(
      enTree.children[2].type === 'page' && String(enTree.children[2].description)
    ).toContain('Unified visual constitution');

    const koreanToc: TOCItemType[] = [
      { title: '1. 패키지 설치', url: '#1-패키지-설치', depth: 2 },
      { title: '2. 글로벌 스타일 주입', url: '#2-글로벌-스타일-주입', depth: 2 },
      { title: '다음 단계', url: '#다음-단계', depth: 2 },
    ];

    mockedPathname = '/docs';
    window.history.replaceState(null, '', '/docs');

    const { container, unmount } = render(
      <LanguageProvider>
        <LanguageToggle />
        <LocalizedDocsPage
          slugKey=""
          title="Quickstart"
          description="민들레 디자인 시스템 설치 가이드"
          toc={koreanToc}
        >
          <div>
            <h2 id="1-패키지-설치">1. 패키지 설치</h2>
            <p>한국어 기본 Quickstart 본문</p>
          </div>
        </LocalizedDocsPage>
      </LanguageProvider>
    );

    // Default (KR) preserves Korean body & TOC untouched
    await waitFor(() => expect(document.documentElement.lang).toBe('ko'));
    expect(container.textContent).toContain('1. 패키지 설치');
    expect(container.textContent).toContain('한국어 기본 Quickstart 본문');
    expect(container.querySelector('[data-docs-en-body="quickstart"]')).toBeNull();
    expect(container.querySelector('[data-docs-en-notice]')).toBeNull();

    // Switch to EN -> swaps body + TOC to native English
    fireEvent.click(container.querySelector('[data-lang-option="en"]') as HTMLButtonElement);
    await waitFor(() => expect(document.documentElement.lang).toBe('en'));

    expect(container.querySelector('[data-docs-en-body="quickstart"]')).toBeTruthy();
    expect(container.textContent).toContain('1. Install Packages');
    expect(container.textContent).toContain('2. Import Global Styles');
    expect(container.textContent).toContain('3. Use Components');
    expect(container.textContent).toContain('4. Day / Night Theme Switching');
    expect(container.textContent).toContain('Next Steps');
    expect(container.textContent).not.toContain('1. 패키지 설치');
    expect(container.textContent).not.toContain('한국어 기본 Quickstart 본문');

    // Every EN TOC anchor resolves to an actual heading ID in QuickstartEnBody
    for (const item of QUICKSTART_EN_TOC) {
      const targetId = item.url.replace(/^#/, '');
      expect(container.querySelector(`#${targetId}`)).toBeTruthy();
      expect(container.querySelector(`[data-mock-toc] a[href="${item.url}"]`)?.textContent).toBe(
        item.title
      );
    }

    // Strip intentional "Aa 가나다" specimen sample and verify zero stray Hangul remains
    const stripped = (container.textContent ?? '').replace(/Aa 가나다/g, '');
    expect(stripped).not.toMatch(/[\uac00-\ud7a3]/);

    unmount();
  });

  it('renders native English /docs/components index and EN notice + TOC on secondary deep docs', async () => {
    window.history.replaceState(null, '', '/docs/components?lang=en');
    mockedPathname = '/docs/components';

    const { container, unmount } = render(
      <LanguageProvider>
        <QuickstartEnBody />
        <ComponentsIndexEnBody />
      </LanguageProvider>
    );

    await waitFor(() => expect(document.documentElement.lang).toBe('en'));
    expect(container.textContent).toContain('Core Components (5)');
    expect(container.textContent).toContain('Form Inputs (5)');
    expect(container.textContent).toContain('Navigation (6)');
    expect(container.textContent).toContain('Overlays & Display (6)');
    for (const item of COMPONENTS_INDEX_EN_TOC) {
      expect(container.querySelector(item.url)).toBeTruthy();
    }
    expect((container.textContent ?? '').replace(/Aa 가나다/g, '')).not.toMatch(/[\uac00-\ud7a3]/);
    unmount();

    // Secondary deep doc page in EN renders translated TOC headings + subtle EN notice banner
    window.history.replaceState(null, '', '/docs/components/button?lang=en');
    mockedPathname = '/docs/components/button';
    const translatedToc = translateTocItems([
      { title: 'Props 명세', url: '#props-명세', depth: 2 },
      { title: '접근성', url: '#접근성', depth: 2 },
    ]);
    expect(translatedToc.map((t) => t.title)).toEqual(['Props Specification', 'Accessibility']);

    const deep = render(
      <LanguageProvider>
        <LocalizedDocsPage
          slugKey="components/button"
          title="Button"
          description="사용자의 액션을 유도하는 인터랙티브 버튼 컴포넌트"
          toc={[
            { title: 'Props 명세', url: '#props-명세', depth: 2 },
            { title: '접근성', url: '#접근성', depth: 2 },
          ]}
        >
          <div>Korean deep spec body</div>
        </LocalizedDocsPage>
      </LanguageProvider>
    );

    await waitFor(() => expect(document.documentElement.lang).toBe('en'));
    expect(deep.container.querySelector('[data-docs-en-notice]')).toBeTruthy();
    expect(deep.container.textContent).toContain('Props Specification');
    expect(deep.container.textContent).toContain('Accessibility');
    expect(deep.container.textContent).not.toContain('Props 명세');
    deep.unmount();
  });

  it('keeps /, /rules, and /errata free of stray Korean copy in EN mode (excluding Aa 가나다 specimen)', async () => {
    window.history.replaceState(null, '', '/?lang=en');

    for (const [path, ui] of [
      ['/', <HomePage key="home" />],
      ['/rules', <RulesPage key="rules" />],
      ['/errata', <ErrataPage key="errata" />],
    ] as const) {
      mockedPathname = path;
      const { container, unmount } = render(<LanguageProvider>{ui}</LanguageProvider>);
      await waitFor(() => expect(document.documentElement.lang).toBe('en'));
      const stripped = (container.textContent ?? '').replace(/Aa 가나다/g, '');
      expect(stripped, `Unexpected Hangul on ${path} in EN mode`).not.toMatch(/[\uac00-\ud7a3]/);
      unmount();
    }
  });
});
