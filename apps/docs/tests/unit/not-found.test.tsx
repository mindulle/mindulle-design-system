import React from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, waitFor } from '@testing-library/react';
import { NotFoundExperience } from '@/components/shell/NotFoundExperience';
import NotFound from '@/app/not-found';

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe('404 brand wit page', () => {
  it('renders editorial 404, Korean message, wind seeds and home button', () => {
    const { container, getByText } = render(<NotFoundExperience />);
    expect(container.textContent).toContain('404');
    expect(container.textContent).toContain('이 페이지는 바람에 날아가고 없습니다.');

    const home = container.querySelector('[data-not-found-home]') as HTMLAnchorElement;
    expect(home.getAttribute('href')).toBe('/');
    expect(home.textContent).toContain('Specimen 으로 돌아가기');

    expect(container.querySelector('[data-not-found-wind]')).toBeTruthy();
    expect(container.querySelectorAll('animateMotion').length).toBeGreaterThan(0);
    expect(getByText(/Hover or tap to blow the seeds/)).toBeTruthy();
  });

  it('gusts on click/hover and re-launches the seeds', () => {
    const { container } = render(<NotFoundExperience />);
    const stage = container.querySelector('[data-not-found-wind]') as HTMLElement;
    expect(stage.getAttribute('data-gust')).toBe('0');

    fireEvent.click(stage);
    expect(stage.getAttribute('data-gust')).toBe('1');
    expect(container.textContent).toContain('Gust · seeds launched');

    fireEvent.mouseEnter(stage);
    expect(stage.getAttribute('data-gust')).toBe('2');
  });

  it('renders a static seed field under prefers-reduced-motion', async () => {
    vi.stubGlobal('matchMedia', (query: string) => ({
      matches: query.includes('prefers-reduced-motion'),
      media: query,
      onchange: null,
      addEventListener: () => undefined,
      removeEventListener: () => undefined,
      addListener: () => undefined,
      removeListener: () => undefined,
      dispatchEvent: () => false,
    }));

    const { container } = render(<NotFoundExperience />);
    await waitFor(() => {
      expect(container.textContent).toContain('Reduced motion · static field');
    });
    expect(container.querySelectorAll('animateMotion').length).toBe(0);
  });

  it('the Next.js not-found page wraps the brand shell', () => {
    const { container } = render(<NotFound />);
    expect(container.textContent).toContain('404');
    expect(container.textContent).toContain('이 페이지는 바람에 날아가고 없습니다.');
    expect(container.querySelector('[data-theme-toggle]')).toBeTruthy();
    expect(container.querySelector('[data-topbar-pill-toggle]')).toBeTruthy();
  });
});
