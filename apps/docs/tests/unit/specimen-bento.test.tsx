import React from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render } from '@testing-library/react';
import { SpecimenBento } from '@/components/specimen/SpecimenBento';

const writeText = vi.fn(() => Promise.resolve());

beforeEach(() => {
  Object.defineProperty(navigator, 'clipboard', {
    configurable: true,
    value: { writeText },
  });
});

afterEach(() => {
  cleanup();
  writeText.mockClear();
});

describe('Specimen 4×2 interactive bento', () => {
  it('renders all 8 tiles', () => {
    const { container } = render(<SpecimenBento />);
    const tiles = Array.from(container.querySelectorAll('[data-bento-tile]'));
    expect(tiles).toHaveLength(8);
    expect(tiles.map((tile) => tile.getAttribute('data-bento-tile'))).toEqual([
      'laws',
      'color',
      'type',
      'icons',
      'motion',
      'ui',
      'errata',
      'surfaces',
    ]);
  });

  it('01 Laws links to /rules and draws trim paths on hover/focus', () => {
    const { container } = render(<SpecimenBento />);
    const tile = container.querySelector('[data-bento-tile="laws"]');
    expect(tile?.getAttribute('href')).toBe('/rules');
    expect(tile?.querySelectorAll('.mds-trim-path.is-drawn')).toHaveLength(0);

    fireEvent.focus(tile as Element);
    expect(tile?.querySelectorAll('.mds-trim-path.is-drawn')).toHaveLength(3);
    expect(tile?.querySelectorAll('.mds-law-label.is-lit')).toHaveLength(3);
    expect(tile?.querySelector('.mds-delay-60')).toBeTruthy();
  });

  it('02 Color flips the 85:15 preview and copies the token', () => {
    const { container, getByText } = render(<SpecimenBento />);
    const tile = container.querySelector('[data-bento-tile="color"]') as HTMLElement;
    const preview = tile.querySelector('button[aria-label*="85:15"]') as HTMLButtonElement;

    expect(preview.getAttribute('data-color-mode')).toBe('day');
    fireEvent.click(preview);
    expect(preview.getAttribute('data-color-mode')).toBe('night');

    fireEvent.click(getByText('Copy token'));
    expect(getByText('Copied')).toBeTruthy();
    expect(writeText).toHaveBeenCalledWith('--mds-night: #111318 #EAB308');
  });

  it('03 Type cycles serif → sans → mono', () => {
    const { container } = render(<SpecimenBento />);
    const tile = container.querySelector('[data-bento-tile="type"]') as HTMLElement;
    const toggle = tile.querySelector('button[aria-label="타입 패밀리 전환"]') as HTMLButtonElement;

    expect(toggle.getAttribute('data-type-family')).toBe('serif');
    fireEvent.click(toggle);
    expect(toggle.getAttribute('data-type-family')).toBe('sans');
    fireEvent.click(toggle);
    expect(toggle.getAttribute('data-type-family')).toBe('mono');
    expect(tile.querySelector('.mds-baseline-grid')).toBeTruthy();
  });

  it('04 Icons renders all 25 Mds icons and copies names', () => {
    const { container, getByText } = render(<SpecimenBento />);
    const buttons = Array.from(
      container.querySelectorAll('[data-bento-tile="icons"] [data-icon-name]')
    );
    expect(buttons).toHaveLength(25);

    fireEvent.click(container.querySelector('[data-icon-name="MdsAddIcon"]') as Element);
    expect(getByText('Copied · MdsAddIcon')).toBeTruthy();
    expect(writeText).toHaveBeenCalledWith('MdsAddIcon');
  });

  it('05 Motion launches the 85% dot and toggles Linear vs 85% comparison', () => {
    const { container } = render(<SpecimenBento />);
    const tile = container.querySelector('[data-bento-tile="motion"]') as HTMLElement;
    const launch = tile.querySelector('[aria-label="85% 텐션 모션 발사"]') as HTMLButtonElement;

    expect(launch.getAttribute('data-motion-mode')).toBe('85');
    expect(launch.getAttribute('data-motion-launch')).toBe('0');

    fireEvent.click(launch);
    expect(launch.getAttribute('data-motion-launch')).toBe('1');
    expect(tile.querySelector('.mds-motion-dot--run')).toBeTruthy();

    fireEvent.click(tile.querySelector('[data-motion-compare="linear"]') as Element);
    expect(launch.getAttribute('data-motion-mode')).toBe('linear');
    expect(tile.querySelector('.mds-motion-dot--linear')).toBeTruthy();

    fireEvent.click(tile.querySelector('[data-motion-compare="85"]') as Element);
    expect(launch.getAttribute('data-motion-mode')).toBe('85');
  });

  it('06 UI hosts real @mindulle/ui primitives', () => {
    const { container, getByText } = render(<SpecimenBento />);
    const tile = container.querySelector('[data-bento-tile="ui"]') as HTMLElement;
    const input = tile.querySelector('[data-ui-demo="input"]') as HTMLInputElement;

    expect(tile.querySelector('[data-ui-demo="button"]')).toBeTruthy();
    expect(tile.querySelector('[data-ui-demo="badge"]')).toBeTruthy();
    fireEvent.change(input, { target: { value: '바뀐 값' } });
    expect(input.value).toBe('바뀐 값');

    fireEvent.click(getByText('실행'));
    expect(tile.textContent).toContain('×1');
  });

  it('07 Errata snaps from shadowed anti-pattern to flat 2px card', () => {
    const { container } = render(<SpecimenBento />);
    const tile = container.querySelector('[data-bento-tile="errata"]') as HTMLElement;
    const card = tile.querySelector('[data-errata-card]') as HTMLElement;
    const toggle = tile.querySelector('[data-errata-toggle]') as HTMLButtonElement;

    expect(card.getAttribute('data-corrected')).toBe('false');
    fireEvent.click(toggle);
    expect(card.getAttribute('data-corrected')).toBe('true');
    expect(tile.querySelector('a[href="/errata"]')).toBeTruthy();

    fireEvent.click(toggle);
    expect(card.getAttribute('data-corrected')).toBe('false');
  });

  it('08 Surfaces reveals domain and token namespace on hover/focus', () => {
    const { container } = render(<SpecimenBento />);
    const tile = container.querySelector('[data-bento-tile="surfaces"]') as HTMLElement;
    expect(tile.querySelectorAll('[data-surface-block]')).toHaveLength(8);

    const blog = tile.querySelector('[data-surface-block="blog"]') as HTMLElement;
    fireEvent.focus(blog);
    expect(tile.querySelector('[data-active-surface]')?.getAttribute('data-active-surface')).toBe(
      'blog'
    );
    expect(tile.textContent).toContain('blog.sonagi.space');
    expect(tile.textContent).toContain('--sng-*');

    const design = tile.querySelector('[data-surface-block="design"]') as HTMLElement;
    fireEvent.mouseEnter(design);
    expect(tile.querySelector('[data-active-surface]')?.getAttribute('data-active-surface')).toBe(
      'design'
    );
    expect(tile.textContent).toContain('--mds-*');
  });
});
