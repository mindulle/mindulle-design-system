import React from 'react';
import fs from 'node:fs';
import path from 'node:path';
import { renderToStaticMarkup } from 'react-dom/server';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render } from '@testing-library/react';
import { NotFoundExperience } from '@/components/shell/NotFoundExperience';
import NotFound from '@/app/not-found';

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe('404 brand wit page', () => {
  it('renders editorial 404, Korean message, CSS-gated wind seeds and home button', () => {
    const { container, getByText } = render(<NotFoundExperience />);
    expect(container.textContent).toContain('404');
    expect(container.textContent).toContain('이 페이지는 바람에 날아가고 없습니다.');

    const home = container.querySelector('[data-not-found-home]') as HTMLAnchorElement;
    expect(home.getAttribute('href')).toBe('/');
    expect(home.textContent).toContain('Specimen 으로 돌아가기');

    expect(container.querySelector('[data-not-found-wind]')).toBeTruthy();
    expect(container.querySelectorAll('.mds-seed-drift')).toHaveLength(6);
    expect(container.querySelectorAll('animateMotion')).toHaveLength(0);
    expect(getByText(/Hover or tap to blow the seeds/)).toBeTruthy();
  });

  it('gusts on click/hover and re-launches the CSS seed drift', () => {
    const { container } = render(<NotFoundExperience />);
    const stage = container.querySelector('[data-not-found-wind]') as HTMLElement;
    expect(stage.getAttribute('data-gust')).toBe('0');

    fireEvent.click(stage);
    expect(stage.getAttribute('data-gust')).toBe('1');
    expect(container.textContent).toContain('Gust · seeds launched');
    expect(container.querySelector('.mds-seed-drift--gust')).toBeTruthy();

    fireEvent.mouseEnter(stage);
    expect(stage.getAttribute('data-gust')).toBe('2');
  });

  it('never emits SMIL in SSR output and gates motion behind no-preference CSS', () => {
    const markup = renderToStaticMarkup(<NotFoundExperience />);
    expect(markup).not.toContain('animateMotion');
    expect(markup).toContain('mds-seed-drift');

    const css = fs.readFileSync(path.join(process.cwd(), 'app', 'global.css'), 'utf8');
    expect(css).toContain('@media (prefers-reduced-motion: no-preference)');
    expect(css).toContain('.mds-seed-drift {');
    expect(css).not.toContain('.mds-motion-ghost');
    expect(css).not.toContain('.mds-seed-drift--static');
  });

  it('the Next.js not-found page wraps the brand shell without retired domains', () => {
    const { container } = render(<NotFound />);
    expect(container.textContent).toContain('404');
    expect(container.textContent).toContain('이 페이지는 바람에 날아가고 없습니다.');
    expect(container.querySelector('[data-theme-toggle]')).toBeTruthy();
    expect(container.querySelector('[data-topbar-pill-toggle]')).toBeTruthy();
    expect(container.innerHTML).not.toContain('code.sonagi.space');
  });
});
