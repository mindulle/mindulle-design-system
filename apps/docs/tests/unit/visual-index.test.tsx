import fs from 'node:fs';
import React from 'react';
import { cleanup, render } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { VisualComponentIndex } from '@/components/docs/VisualComponentIndex';

afterEach(() => cleanup());

describe('/docs visual component index', () => {
  it('renders 22 components and 8 foundations with semantic headings and resolvable links', () => {
    const { container } = render(<VisualComponentIndex />);
    const cards = Array.from(container.querySelectorAll('[data-visual-card]'));
    expect(cards).toHaveLength(30);

    const componentCards = cards.filter(
      (card) => !card.getAttribute('data-visual-card')?.startsWith('foundation-')
    );
    const foundationCards = cards.filter((card) =>
      card.getAttribute('data-visual-card')?.startsWith('foundation-')
    );
    expect(componentCards).toHaveLength(22);
    expect(foundationCards).toHaveLength(8);

    const headingEls = Array.from(container.querySelectorAll('h2, h3'));
    expect(container.querySelector('h2#visual-components-heading')).toBeTruthy();
    expect(container.querySelector('h2#visual-foundations-heading')).toBeTruthy();
    expect(headingEls.length).toBe(32);

    const previews = Array.from(container.querySelectorAll('[data-visual-card] > div:first-child'));
    expect(
      previews.every((preview) => !preview.className.split(/\s+/).includes('h-36'))
    ).toBe(true);
    expect(container.querySelector('.mds-visual-toc-preview')).toBeTruthy();

    for (const card of cards) {
      const link = card.querySelector('a[aria-label$="문서 보기"]');
      const href = link?.getAttribute('href') ?? '';
      expect(href.startsWith('/docs/')).toBe(true);
      const mdxPath = `content/docs/${href.replace(/^\/docs\//, '')}.mdx`;
      expect(fs.existsSync(mdxPath)).toBe(true);
    }
  });

  it('supports compact mode for component-only landing subsets', () => {
    const { container } = render(<VisualComponentIndex compact />);
    expect(container.querySelectorAll('[data-visual-card]')).toHaveLength(22);
    expect(container.querySelector('h2#visual-foundations-heading')).toBeNull();
  });
});
