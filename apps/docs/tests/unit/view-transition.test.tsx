import React from 'react';
import fs from 'node:fs';
import path from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, fireEvent, render } from '@testing-library/react';
import { TopbarPillToggle } from '@/components/shell/TopbarPillToggle';
import {
  clearViewTransitionDirection,
  getViewTransitionDirection,
  isValidViewTransitionDirection,
  setViewTransitionDirection,
  VIEW_TRANSITION_INIT_SCRIPT,
  VT_DIR_STORAGE_KEY,
} from '@/lib/view-transition';

afterEach(() => {
  cleanup();
  sessionStorage.clear();
  delete document.documentElement.dataset.vtDir;
});

describe('Cross-document SPECIMEN ↔ DOCS view transition', () => {
  it('renders native <a> anchors (not Next.js Link) so MPA @view-transition fires', () => {
    const source = fs.readFileSync(
      path.join(process.cwd(), 'components', 'shell', 'TopbarPillToggle.tsx'),
      'utf8'
    );
    expect(source).not.toContain("from 'next/link'");

    const { getAllByRole } = render(<TopbarPillToggle active="specimen" />);
    const links = getAllByRole('link') as HTMLAnchorElement[];
    expect(links).toHaveLength(2);
    expect(links.map((el) => el.tagName)).toEqual(['A', 'A']);
    expect(links.map((el) => el.getAttribute('href'))).toEqual(['/', '/docs']);
    expect(links[0].getAttribute('aria-current')).toBe('page');
    expect(links[1].getAttribute('aria-current')).toBeNull();
  });

  it('sets to-docs direction when clicking Docs from Specimen and to-specimen when clicking Specimen from Docs', () => {
    const first = render(<TopbarPillToggle active="specimen" />);
    const docsLink = first.getByRole('link', { name: 'Docs' });
    // Prevent jsdom navigation warning while still exercising the React click handler.
    docsLink.addEventListener('click', (event) => event.preventDefault());
    fireEvent.click(docsLink);

    expect(document.documentElement.dataset.vtDir).toBe('to-docs');
    expect(sessionStorage.getItem(VT_DIR_STORAGE_KEY)).toBe('to-docs');
    first.unmount();

    const second = render(<TopbarPillToggle active="docs" />);
    const specimenLink = second.getByRole('link', { name: 'Specimen' });
    specimenLink.addEventListener('click', (event) => event.preventDefault());
    fireEvent.click(specimenLink);

    expect(document.documentElement.dataset.vtDir).toBe('to-specimen');
    expect(sessionStorage.getItem(VT_DIR_STORAGE_KEY)).toBe('to-specimen');
  });

  it('ignores modifier clicks and clears direction when clicking the active tab', () => {
    const { getByRole } = render(<TopbarPillToggle active="specimen" />);
    const docsLink = getByRole('link', { name: 'Docs' });
    const specimenLink = getByRole('link', { name: 'Specimen' });
    docsLink.addEventListener('click', (event) => event.preventDefault());
    specimenLink.addEventListener('click', (event) => event.preventDefault());

    fireEvent.click(docsLink, { metaKey: true });
    expect(document.documentElement.dataset.vtDir).toBeUndefined();
    expect(sessionStorage.getItem(VT_DIR_STORAGE_KEY)).toBeNull();

    setViewTransitionDirection('to-docs');
    fireEvent.click(specimenLink);
    expect(document.documentElement.dataset.vtDir).toBeUndefined();
    expect(sessionStorage.getItem(VT_DIR_STORAGE_KEY)).toBeNull();
  });

  it('validates direction helpers and static pre-paint init script contract', () => {
    expect(getViewTransitionDirection('specimen', 'docs')).toBe('to-docs');
    expect(getViewTransitionDirection('docs', 'specimen')).toBe('to-specimen');
    expect(getViewTransitionDirection('specimen', 'specimen')).toBeNull();
    expect(getViewTransitionDirection('docs', 'docs')).toBeNull();
    expect(isValidViewTransitionDirection('to-docs')).toBe(true);
    expect(isValidViewTransitionDirection('to-specimen')).toBe(true);
    expect(isValidViewTransitionDirection('evil')).toBe(false);

    setViewTransitionDirection('to-docs');
    clearViewTransitionDirection();
    expect(document.documentElement.dataset.vtDir).toBeUndefined();
    expect(sessionStorage.getItem(VT_DIR_STORAGE_KEY)).toBeNull();

    expect(VIEW_TRANSITION_INIT_SCRIPT).toContain(`'${VT_DIR_STORAGE_KEY}'`);
    expect(VIEW_TRANSITION_INIT_SCRIPT).toContain("d==='to-docs'||d==='to-specimen'");
    expect(VIEW_TRANSITION_INIT_SCRIPT).toContain('pagereveal');
  });

  it('ships bidirectional 2px amber hairline wipe and reduced-motion fallback in global.css', () => {
    const css = fs.readFileSync(path.join(process.cwd(), 'app', 'global.css'), 'utf8');
    expect(css).toContain('view-transition-name: mds-topbar;');
    expect(css).toContain('::view-transition-group(mds-topbar)');
    expect(css).toContain("html[data-vt-dir='to-docs']::view-transition-new(root)");
    expect(css).toContain("html[data-vt-dir='to-specimen']::view-transition-new(root)");
    expect(css).toContain('clip-path: inset(0 100% 0 0)');
    expect(css).toContain('clip-path: inset(0 0 0 100%)');
    expect(css).toContain('view-transition-name: mds-vt-hairline;');
    expect(css).toContain('@media (prefers-reduced-motion: reduce)');
    expect(css).toContain('animation-duration: 120ms;');
  });
});
