import React from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, waitFor } from '@testing-library/react';
import { PlatesCatalogue, PLATES_REGISTRY } from '@/components/specimen/PlatesCatalogue';
import { LanguageProvider } from '@/lib/i18n/context';

vi.mock('next/navigation', () => ({
  usePathname: () => '/plates',
}));

beforeEach(() => {
  localStorage.clear();
  window.history.replaceState(null, '', '/plates');
  document.documentElement.lang = 'ko';
});

afterEach(() => {
  cleanup();
  localStorage.clear();
  window.history.replaceState(null, '', '/plates');
});

const HANGUL_RE = /[\uac00-\ud7a3]/;

describe('/plates interactive catalogue', () => {
  it('keeps all 22 plates and exposes the six requested filter categories', () => {
    const { container, getAllByRole } = render(<PlatesCatalogue />);
    expect(container.querySelectorAll('[data-plate]')).toHaveLength(22);
    expect(PLATES_REGISTRY).toHaveLength(22);

    const filterGroup = container.querySelector(
      '[aria-label="Filter specimen plates by category"]'
    );
    expect(filterGroup).toBeTruthy();
    const filters = getAllByRole('button');
    const keys = filters.map((button) => button.getAttribute('data-plates-filter')).filter(Boolean);
    expect(keys).toEqual(['all', 'Form', 'Feedback', 'Navigation', 'Display', 'Brand']);

    const formFilter = container.querySelector('[data-plates-filter="Form"]') as HTMLButtonElement;
    fireEvent.click(formFilter);
    expect(container.querySelectorAll('[data-plate]')).toHaveLength(6);
    expect(container.querySelector('[data-plates-count]')?.textContent).toContain('6 / 22 plates');
  });

  it('filters instantly by search query and shows an empty state for no matches', () => {
    const { container } = render(<PlatesCatalogue />);
    const search = container.querySelector('[data-plates-search]') as HTMLInputElement;
    expect(search).toBeTruthy();
    expect(search.getAttribute('aria-label')).toBe('도판 검색');

    fireEvent.change(search, { target: { value: 'toast' } });
    const visible = container.querySelectorAll('[data-plate]');
    expect(visible).toHaveLength(1);
    expect(visible[0].getAttribute('data-plate')).toBe('PL. 18');
    expect(container.querySelector('[data-plates-count]')?.textContent).toContain('1 / 22 plates');

    fireEvent.change(search, { target: { value: '정말없는검색어' } });
    expect(container.querySelectorAll('[data-plate]')).toHaveLength(0);
    expect(container.querySelector('[data-plates-empty]')).toBeTruthy();

    const clear = Array.from(container.querySelectorAll('button')).find(
      (button) => button.textContent?.trim() === 'Clear'
    );
    expect(clear).toBeTruthy();
    fireEvent.click(clear as Element);
    expect(container.querySelectorAll('[data-plate]')).toHaveLength(22);
  });

  it('combines category filter and query and marks plates with NIGHT blueprint stage class', () => {
    const { container } = render(<PlatesCatalogue />);
    fireEvent.click(container.querySelector('[data-plates-filter="Brand"]') as Element);
    expect(container.querySelectorAll('[data-plate]')).toHaveLength(2);
    const search = container.querySelector('[data-plates-search]') as HTMLInputElement;
    fireEvent.change(search, { target: { value: 'sonagi' } });
    const visible = container.querySelectorAll('[data-plate]');
    expect(visible).toHaveLength(1);
    expect(visible[0].getAttribute('data-plate')).toBe('PL. 22');
    expect(visible[0].querySelector('.mds-plates-stage.mds-blueprint-grid')).toBeTruthy();
  });

  it('preserves exact Korean sample strings by default when no ?lang=en is set', async () => {
    const { container } = render(
      <LanguageProvider>
        <PlatesCatalogue />
      </LanguageProvider>
    );

    await waitFor(() => expect(document.documentElement.lang).toBe('ko'));
    expect(container.textContent).toContain('선으로만 층위를 만든다');
    expect(container.textContent).toContain('1. 디자인 철학');
    expect(container.textContent).toContain('2. 색상 시스템');
    expect(container.textContent).toContain('3. 타이포그래피');
    expect(container.textContent).toContain('전체보기');
    expect(container.textContent).toContain('모달 열기');
  });

  it('renders all 22 plates cleanly in English with zero stray Korean copy when ?lang=en', async () => {
    window.history.replaceState(null, '', '/plates?lang=en');

    const { container } = render(
      <LanguageProvider>
        <PlatesCatalogue />
      </LanguageProvider>
    );

    await waitFor(() => expect(document.documentElement.lang).toBe('en'));

    // Zero Hangul in visible text across all 22 plates
    const fullText = container.textContent ?? '';
    expect(fullText).not.toMatch(HANGUL_RE);
    expect(fullText).not.toContain('선으로만 층위를 만든다');
    expect(fullText).not.toContain('1. 디자인 철학');

    // Spot-check translated stages & controls across categories
    expect(fullText).toContain('Hierarchy through lines alone');
    expect(fullText).toContain('Mindulle Studio Core');
    expect(fullText).toContain('W3C Semantic Tokens');
    expect(fullText).toContain('Reason for change');
    expect(fullText).toContain('Surface level');
    expect(fullText).toContain('Passes 2px stem rule');
    expect(fullText).toContain('Magazine archetype');
    expect(fullText).toContain('Overview');
    expect(fullText).toContain('Foundations');
    expect(fullText).toContain('Components');
    expect(fullText).toContain('What is Mindulle Design System?');
    expect(fullText).toContain('Mindulle Garden');
    expect(fullText).toContain('1. Design Philosophy');
    expect(fullText).toContain('2. Color System');
    expect(fullText).toContain('3. Typography');
    expect(fullText).toContain('Open modal');
    expect(fullText).toContain('Saved');
    expect(fullText).toContain('Search (hover)');
    expect(fullText).toContain('MDS Documentation');

    // Also verify aria-label & placeholder attributes contain zero Hangul
    // (excluding @mindulle/ui TopBar's internal hardcoded nav aria-label)
    const labelledEls = container.querySelectorAll('[aria-label], [placeholder]');
    for (const el of Array.from(labelledEls)) {
      const aria = el.getAttribute('aria-label') ?? '';
      const placeholder = el.getAttribute('placeholder') ?? '';
      if (el.tagName === 'NAV' && aria === '주요 메뉴') continue;
      expect(aria).not.toMatch(HANGUL_RE);
      expect(placeholder).not.toMatch(HANGUL_RE);
    }

    // Verify error states in Textarea (PL. 07) & Select (PL. 08) translate cleanly
    const pl07 = container.querySelector('[data-plate="PL. 07"]') as HTMLElement;
    const pl07ErrorBtn = Array.from(pl07.querySelectorAll('button')).find(
      (b) => b.textContent?.trim() === 'error'
    ) as HTMLButtonElement;
    fireEvent.click(pl07ErrorBtn);
    expect(pl07.textContent).toContain('This field is required.');
    expect(pl07.textContent).not.toMatch(HANGUL_RE);

    const pl08 = container.querySelector('[data-plate="PL. 08"]') as HTMLElement;
    const pl08ErrorBtn = Array.from(pl08.querySelectorAll('button')).find(
      (b) => b.textContent?.trim() === 'error'
    ) as HTMLButtonElement;
    fireEvent.click(pl08ErrorBtn);
    expect(pl08.textContent).toContain('Invalid selection.');
    expect(pl08.textContent).not.toMatch(HANGUL_RE);

    // Open PL. 17 Modal and verify dialog copy has zero Hangul
    const pl17 = container.querySelector('[data-plate="PL. 17"]') as HTMLElement;
    const openModalBtn = Array.from(pl17.querySelectorAll('button')).find(
      (b) => b.textContent?.trim() === 'Open modal'
    ) as HTMLButtonElement;
    fireEvent.click(openModalBtn);
    const dialog = document.body.querySelector('[role="dialog"]') as HTMLElement;
    expect(dialog).toBeTruthy();
    expect(dialog.textContent).toContain('MDS Standard Modal');
    expect(dialog.textContent).toContain('Cancel');
    expect(dialog.textContent).toContain('Confirm');
    expect(dialog.textContent).not.toMatch(HANGUL_RE);
  });
});
