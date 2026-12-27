import React from 'react';
import fs from 'node:fs';
import path from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, fireEvent, render } from '@testing-library/react';
import { DayNightToggle } from '@/components/shell/DayNightToggle';
import { TopbarPillToggle } from '@/components/shell/TopbarPillToggle';
import { applyTheme, readStoredTheme, THEME_INIT_SCRIPT } from '@/lib/theme';

afterEach(() => {
  cleanup();
  localStorage.clear();
  document.documentElement.className = '';
  delete document.documentElement.dataset.theme;
  document.documentElement.removeAttribute('style');
});

describe('DAY ↔ NIGHT theme state', () => {
  it('toggles document attribute, class and localStorage', () => {
    const { getByText } = render(<DayNightToggle />);

    fireEvent.click(getByText('NIGHT'));
    expect(document.documentElement.dataset.theme).toBe('dark');
    expect(document.documentElement.classList.contains('dark')).toBe(true);
    expect(localStorage.getItem('theme')).toBe('dark');

    fireEvent.click(getByText('DAY'));
    expect(document.documentElement.dataset.theme).toBe('light');
    expect(document.documentElement.classList.contains('dark')).toBe(false);
    expect(localStorage.getItem('theme')).toBe('light');
  });

  it('hydrates from persisted localStorage without writing on mount', () => {
    localStorage.setItem('theme', 'dark');
    expect(readStoredTheme()).toBe('night');

    render(<DayNightToggle />);
    expect(document.documentElement.dataset.theme).toBe('dark');
    expect(localStorage.getItem('theme')).toBe('dark');
  });

  it('applies the pre-paint init script contract', () => {
    expect(THEME_INIT_SCRIPT).toContain("localStorage.getItem('theme')");
    expect(THEME_INIT_SCRIPT).toContain("r.dataset.theme=n?'dark':'light'");

    applyTheme('night');
    expect(document.documentElement.classList.contains('dark')).toBe(true);
    expect(document.documentElement.dataset.theme).toBe('dark');
  });

  it('exposes DAY/NIGHT as an accessible switch with 2px monochrome icons and persistence', () => {
    const { getByRole, container } = render(<DayNightToggle />);
    const toggle = getByRole('switch');

    expect(toggle.getAttribute('aria-checked')).toBe('false');
    expect(toggle.getAttribute('aria-label')).toContain('DAY');
    expect(toggle.getAttribute('title')).toContain('DAY');
    expect(toggle.className).toContain('mds-theme-switch');

    const icons = Array.from(container.querySelectorAll('svg'));
    expect(icons.length).toBeGreaterThanOrEqual(2);
    for (const icon of icons) {
      expect(icon.getAttribute('stroke-width')).toBe('2');
      expect(icon.getAttribute('aria-hidden')).toBe('true');
    }

    fireEvent.click(toggle);
    expect(toggle.getAttribute('aria-checked')).toBe('true');
    expect(toggle.getAttribute('aria-label')).toContain('NIGHT');
    expect(localStorage.getItem('theme')).toBe('dark');
    expect(document.documentElement.classList.contains('dark')).toBe(true);

    fireEvent.click(toggle);
    expect(toggle.getAttribute('aria-checked')).toBe('false');
    expect(localStorage.getItem('theme')).toBe('light');
    expect(document.documentElement.classList.contains('dark')).toBe(false);
  });

  it('hydrates the switch aria-checked state from persisted localStorage', () => {
    localStorage.setItem('theme', 'dark');
    const { getByRole } = render(<DayNightToggle />);
    expect(getByRole('switch').getAttribute('aria-checked')).toBe('true');
  });
});

describe('Topbar 2-pill IA', () => {
  it('renders Specimen ↔ Docs links and marks the active pill', () => {
    const { getAllByRole, container } = render(<TopbarPillToggle active="specimen" />);
    const links = getAllByRole('link');
    expect(links.map((link) => link.getAttribute('href'))).toEqual(['/', '/docs']);
    expect(links[0].getAttribute('aria-current')).toBe('page');
    expect(links[1].getAttribute('aria-current')).toBeNull();
    expect(container.querySelector('.mds-pill-toggle__indicator--docs')).toBeNull();
  });

  it('slides the active indicator for /docs', () => {
    const { getAllByRole, container } = render(<TopbarPillToggle active="docs" />);
    const links = getAllByRole('link');
    expect(links[0].getAttribute('aria-current')).toBeNull();
    expect(links[1].getAttribute('aria-current')).toBe('page');
    expect(container.querySelector('.mds-pill-toggle__indicator--docs')).toBeTruthy();
  });

  it('ships motion-safe cross-document view transition CSS for the shared nav pill', () => {
    const css = fs.readFileSync(path.join(process.cwd(), 'app', 'global.css'), 'utf8');
    expect(css).toContain('@media (prefers-reduced-motion: no-preference)');
    expect(css).toContain('@view-transition');
    expect(css).toContain('view-transition-name: mds-nav-pill-active');
    expect(css).toContain('::view-transition-group(mds-nav-pill-active)');
    expect(css).toContain('::view-transition-old(root)');
    expect(css).toContain('::view-transition-new(root)');
    expect(css).toContain('#nd-sidebar .mds-pill-toggle__indicator');
  });
});
