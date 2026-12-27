import React from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, waitFor } from '@testing-library/react';
import { SpecimenBento } from '@/components/specimen/SpecimenBento';

const writeText = vi.fn((_text: string) => Promise.resolve());
const execCommand = vi.fn(() => false);

beforeEach(() => {
  Object.defineProperty(navigator, 'clipboard', {
    configurable: true,
    value: { writeText },
  });
  Object.defineProperty(document, 'execCommand', {
    configurable: true,
    value: execCommand,
  });
  writeText.mockReset();
  writeText.mockImplementation(() => Promise.resolve());
  execCommand.mockReset();
  execCommand.mockImplementation(() => false);
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe('Specimen asymmetric 12-col interactive bento', () => {
  it('renders all 8 tiles in the 6/3/3 · 4/5/3 · 6/6 order', () => {
    const { container } = render(<SpecimenBento />);
    const tiles = Array.from(container.querySelectorAll('[data-bento-tile]'));
    expect(tiles).toHaveLength(8);
    expect(tiles.map((tile) => tile.getAttribute('data-bento-tile'))).toEqual([
      'motion',
      'laws',
      'color',
      'type',
      'icons',
      'errata',
      'ui',
      'surfaces',
    ]);
    expect(container.querySelector('[data-bento-grid]')?.className).toContain('lg:grid-cols-12');
  });

  it('01 Laws links to /rules, draws trim paths and uses AA-safe idle strokes', () => {
    const { container } = render(<SpecimenBento />);
    const tile = container.querySelector('[data-bento-tile="laws"]') as HTMLElement;
    expect(tile.getAttribute('href')).toBe('/rules');
    expect(tile.querySelectorAll('.mds-trim-path.is-drawn')).toHaveLength(0);
    expect(tile.querySelector('rect')?.getAttribute('stroke-opacity')).toBe('0.65');
    expect(tile.querySelector('rect')?.getAttribute('stroke-width')).toBe('2');
    const specMark = tile.querySelector('[data-laws-spec-mark]');
    expect(specMark?.textContent).toBe('2·4·6');
    expect(specMark?.getAttribute('fill')).toBe('currentColor');
    expect(specMark?.hasAttribute('opacity')).toBe(false);

    fireEvent.focus(tile);
    expect(tile.querySelectorAll('.mds-trim-path.is-drawn')).toHaveLength(3);
    expect(tile.querySelectorAll('.mds-law-label.is-lit')).toHaveLength(3);
    expect(tile.querySelector('.mds-delay-60')).toBeTruthy();
  });

  it('02 Color flips full tile palette and copies REAL @mindulle/tokens CSS properties', async () => {
    const { container, getByText } = render(<SpecimenBento />);
    const tile = container.querySelector('[data-bento-tile="color"]') as HTMLElement;
    const flip = tile.querySelector('button[aria-label*="85:15"]') as HTMLButtonElement;

    expect(tile.getAttribute('data-color-mode')).toBe('day');
    fireEvent.click(flip);
    expect(tile.getAttribute('data-color-mode')).toBe('night');

    fireEvent.click(getByText('Copy token'));
    await waitFor(() => expect(getByText('Copied')).toBeTruthy());

    const copied = writeText.mock.calls.at(-1)?.[0] as string;
    expect(copied).toContain('--mds-color-background-base');
    expect(copied).toContain('--mds-color-brand-primary');
    expect(copied).toContain('#111318');
    expect(copied).toContain('#EAB308');
    expect(copied).not.toContain('--mds-night');
    expect(getByText('NIGHT token copied')).toBeTruthy();
  });

  it('02 Color reports 복사 실패 when clipboard is unavailable and fallback fails', async () => {
    Object.defineProperty(navigator, 'clipboard', { configurable: true, value: undefined });
    const { container, queryByText } = render(<SpecimenBento />);
    const tile = container.querySelector('[data-bento-tile="color"]') as HTMLElement;

    fireEvent.click(
      Array.from(tile.querySelectorAll('button')).find((b) =>
        b.textContent?.includes('Copy token')
      ) as HTMLButtonElement
    );
    await waitFor(() => expect(tile.textContent).toContain('복사 실패'));
    expect(queryByText('Copied')).toBeNull();
    expect(execCommand).toHaveBeenCalledWith('copy');
    expect(document.querySelectorAll('textarea')).toHaveLength(0);
  });

  it('02 Color reports 복사 실패 when clipboard rejects and fallback fails', async () => {
    writeText.mockImplementation(() => Promise.reject(new Error('permission denied')));
    const { container, queryByText } = render(<SpecimenBento />);
    const tile = container.querySelector('[data-bento-tile="color"]') as HTMLElement;

    fireEvent.click(
      Array.from(tile.querySelectorAll('button')).find((b) =>
        b.textContent?.includes('Copy token')
      ) as HTMLButtonElement
    );
    await waitFor(() => expect(tile.textContent).toContain('복사 실패'));
    expect(queryByText('Copied')).toBeNull();
    expect(execCommand).toHaveBeenCalledWith('copy');
  });

  it('uses execCommand fallback successfully when Clipboard API is unavailable', async () => {
    Object.defineProperty(navigator, 'clipboard', { configurable: true, value: undefined });
    execCommand.mockImplementation(() => true);
    const { container, getByText } = render(<SpecimenBento />);
    const tile = container.querySelector('[data-bento-tile="color"]') as HTMLElement;

    fireEvent.click(
      Array.from(tile.querySelectorAll('button')).find((b) =>
        b.textContent?.includes('Copy token')
      ) as HTMLButtonElement
    );
    await waitFor(() => expect(getByText('Copied')).toBeTruthy());
    expect(execCommand).toHaveBeenCalledWith('copy');
  });

  it('removes the fallback textarea in finally when execCommand throws', async () => {
    Object.defineProperty(navigator, 'clipboard', { configurable: true, value: undefined });
    execCommand.mockImplementation(() => {
      throw new Error('copy command unavailable');
    });
    const { container, queryByText } = render(<SpecimenBento />);
    const tile = container.querySelector('[data-bento-tile="color"]') as HTMLElement;

    fireEvent.click(
      Array.from(tile.querySelectorAll('button')).find((b) =>
        b.textContent?.includes('Copy token')
      ) as HTMLButtonElement
    );
    await waitFor(() => expect(tile.textContent).toContain('복사 실패'));
    expect(queryByText('Copied')).toBeNull();
    expect(document.querySelectorAll('textarea')).toHaveLength(0);
  });

  it('03 Type cycles only on explicit click/keyboard (not mouseenter), exposes state label and grid', () => {
    const { container } = render(<SpecimenBento />);
    const tile = container.querySelector('[data-bento-tile="type"]') as HTMLElement;
    const toggle = tile.querySelector('button[data-type-family]') as HTMLButtonElement;

    expect(toggle.getAttribute('data-type-family')).toBe('serif');
    expect(toggle.hasAttribute('aria-pressed')).toBe(false);
    expect(toggle.getAttribute('aria-label')).toContain('Editorial Serif');

    fireEvent.mouseEnter(toggle);
    expect(tile.getAttribute('data-type-family')).toBe('serif');

    fireEvent.click(toggle);
    expect(tile.getAttribute('data-type-family')).toBe('sans');
    expect(tile.querySelector('.mds-baseline-grid.is-revealed')).toBeTruthy();
    expect(toggle.getAttribute('aria-label')).toContain('UI Sans');

    fireEvent.click(toggle);
    expect(tile.getAttribute('data-type-family')).toBe('mono');
    expect(tile.querySelector('[data-type-state]')?.textContent).toContain('Technical Mono');
  });

  it('03 Type mono-state text and hover link keep full light-mode AA contrast (no opacity dimming)', () => {
    const { container } = render(<SpecimenBento />);
    const tile = container.querySelector('[data-bento-tile="type"]') as HTMLElement;
    const toggle = tile.querySelector('button[data-type-family]') as HTMLButtonElement;

    fireEvent.click(toggle);
    fireEvent.click(toggle);
    expect(tile.getAttribute('data-type-family')).toBe('mono');

    // #9e5a03 background / #ffffff foreground (5.37:1) must never be dimmed by opacity-80.
    const dimmed = Array.from(tile.querySelectorAll('*')).filter((el) => {
      const cls = typeof el.className === 'string' ? el.className : '';
      return cls.includes('opacity-80') || cls.includes('opacity-75');
    });
    expect(dimmed).toHaveLength(0);

    const link = tile.querySelector('a') as HTMLAnchorElement;
    expect(link.className).toContain('underline');
    expect(link.className).toContain('hover:opacity-100');
    expect(link.className).not.toContain('hover:opacity-75');

    const parse = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
    const lum = (rgb: number[]) =>
      rgb
        .map((v) => {
          const x = v / 255;
          return x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4;
        })
        .reduce((acc, v, i) => acc + v * [0.2126, 0.7152, 0.0722][i], 0);
    const l1 = lum(parse('#9e5a03'));
    const l2 = lum(parse('#ffffff'));
    expect((Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05)).toBeGreaterThanOrEqual(4.5);
  });

  it('04 Icons renders 25 open-gallery Mds icons (22px, 2px stroke) and copies async', async () => {
    const { container, getByText } = render(<SpecimenBento />);
    const buttons = Array.from(
      container.querySelectorAll('[data-bento-tile="icons"] [data-icon-name]')
    );
    expect(buttons).toHaveLength(25);
    const svg = buttons[0].querySelector('svg');
    expect(svg?.getAttribute('width')).toBe('22');
    expect(svg?.getAttribute('stroke-width')).toBe('2');
    expect(buttons[0].className).not.toContain('border-fd-border');
    expect(buttons[0].className).not.toContain('border-2');
    expect(buttons[0].className).toContain('h-11');

    fireEvent.click(container.querySelector('[data-icon-name="MdsAddIcon"]') as Element);
    await waitFor(() => expect(getByText('Copied · MdsAddIcon')).toBeTruthy());
    expect(writeText).toHaveBeenCalledWith('MdsAddIcon');
  });

  it('05 Motion orb lives in the same SVG as the curve, uses token var and linear/85% toggle + readout', () => {
    const { container } = render(<SpecimenBento />);
    const tile = container.querySelector('[data-bento-tile="motion"]') as HTMLElement;
    const launch = tile.querySelector('[aria-label="85% 텐션 모션 발사"]') as HTMLButtonElement;
    const svg = tile.querySelector('svg') as SVGSVGElement;

    expect(launch.getAttribute('data-motion-mode')).toBe('85');
    expect(launch.getAttribute('data-motion-launch')).toBe('0');
    const dot = svg.querySelector('circle.mds-motion-dot');
    expect(dot).toBeTruthy();
    expect(dot?.getAttribute('fill')).toBe('var(--mds-color-brand-primary)');
    expect(tile.querySelector('[data-motion-readout]')?.textContent).toContain('85% tension');

    fireEvent.click(launch);
    expect(launch.getAttribute('data-motion-launch')).toBe('1');
    expect(svg.querySelector('circle.mds-motion-dot--run')).toBeTruthy();

    fireEvent.click(tile.querySelector('[data-motion-compare="linear"]') as Element);
    expect(launch.getAttribute('data-motion-mode')).toBe('linear');
    expect(svg.querySelector('circle.mds-motion-dot--linear')).toBeTruthy();
    expect(tile.querySelector('[data-motion-readout]')?.textContent).toContain('Linear');

    fireEvent.click(tile.querySelector('[data-motion-compare="85"]') as Element);
    expect(launch.getAttribute('data-motion-mode')).toBe('85');
  });

  it('06 UI Studio hosts real @mindulle/ui primitives', () => {
    const { container, getByText } = render(<SpecimenBento />);
    const tile = container.querySelector('[data-bento-tile="ui"]') as HTMLElement;
    const input = tile.querySelector('[data-ui-demo="input"]') as HTMLInputElement;

    expect(tile.textContent).toContain('UI Studio');
    expect(tile.querySelector('[data-ui-demo="button"]')).toBeTruthy();
    expect(tile.querySelector('[data-ui-demo="badge"]')).toBeTruthy();
    fireEvent.change(input, { target: { value: '바뀐 값' } });
    expect(input.value).toBe('바뀐 값');

    fireEvent.click(getByText('실행'));
    expect(tile.textContent).toContain('×1');
  });

  it('07 Errata snaps full-bleed anti-pattern tile to inverted flat state', () => {
    const { container } = render(<SpecimenBento />);
    const tile = container.querySelector('[data-bento-tile="errata"]') as HTMLElement;
    const toggle = tile.querySelector('[data-errata-toggle]') as HTMLButtonElement;

    expect(tile.getAttribute('data-corrected')).toBe('false');
    expect(tile.textContent).toContain("DON'T");
    expect(tile.textContent).toContain('SHADOW');

    fireEvent.click(toggle);
    expect(tile.getAttribute('data-corrected')).toBe('true');
    expect(tile.textContent).toContain('DO');
    expect(tile.textContent).toContain('2PX FLAT');
    expect(tile.querySelector('a[href="/errata"]')).toBeTruthy();

    fireEvent.click(toggle);
    expect(tile.getAttribute('data-corrected')).toBe('false');
  });

  it('08 Surfaces exposes only the 6 public surfaces in semantic ul/li/a markup', () => {
    const { container } = render(<SpecimenBento />);
    const tile = container.querySelector('[data-bento-tile="surfaces"]') as HTMLElement;
    expect(tile.textContent).toContain('6 Public');

    const list = tile.querySelector('ul');
    expect(list).toBeTruthy();
    const links = Array.from(tile.querySelectorAll('ul li a[data-surface-block]'));
    expect(links).toHaveLength(6);
    expect(links.map((link) => link.getAttribute('data-surface-block'))).toEqual([
      'design',
      'atelier',
      'blog',
      'check',
      'draw',
      'demo',
    ]);
    for (const link of links) {
      expect(link.hasAttribute('role')).toBe(false);
    }

    const hrefs = links.map((link) => link.getAttribute('href') ?? '');
    expect(hrefs.some((href) => href.includes('lab.sonagi.space'))).toBe(false);
    expect(tile.innerHTML).not.toContain('lab.sonagi.space');
    expect(tile.innerHTML).not.toContain('code.sonagi.space');

    const blog = tile.querySelector('[data-surface-block="blog"]') as HTMLElement;
    fireEvent.focus(blog);
    expect(tile.querySelector('[data-active-surface]')?.getAttribute('data-active-surface')).toBe(
      'blog'
    );
    expect(tile.textContent).toContain('blog.sonagi.space');
    expect(tile.textContent).toContain('--sng-*');

    const demo = tile.querySelector('[data-surface-block="demo"]') as HTMLElement;
    fireEvent.mouseEnter(demo);
    expect(tile.querySelector('[data-active-surface]')?.getAttribute('data-active-surface')).toBe(
      'demo'
    );
    expect(tile.textContent).toContain('demo.sonagi.space');
    expect(tile.textContent).toContain('--mds-*');
  });
});
