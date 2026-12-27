import React from 'react';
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
});
