import React from 'react';
import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, fireEvent, render } from '@testing-library/react';
import { ErrataComparator } from '@/components/errata/ErrataComparator';

afterEach(() => cleanup());

describe("/errata interactive Don't ↔ Do comparator", () => {
  it('renders three switch cards resting on the anti-pattern state', () => {
    const { container } = render(<ErrataComparator />);
    const switches = Array.from(
      container.querySelectorAll('[data-errata-compare]')
    ) as HTMLButtonElement[];

    expect(switches).toHaveLength(3);
    expect(switches.map((card) => card.getAttribute('data-errata-compare'))).toEqual([
      'shadow',
      'emoji',
      'accent',
    ]);

    for (const card of switches) {
      expect(card.getAttribute('role')).toBe('switch');
      expect(card.getAttribute('aria-checked')).toBe('false');
      expect(card.getAttribute('data-compare-state')).toBe('dont');
      expect(card.textContent).toContain("DON'T");
    }
  });

  it('snaps each card to the canonical DO state and back', () => {
    const { container } = render(<ErrataComparator />);
    const shadow = container.querySelector('[data-errata-compare="shadow"]') as HTMLButtonElement;

    fireEvent.click(shadow);
    expect(shadow.getAttribute('aria-checked')).toBe('true');
    expect(shadow.getAttribute('data-compare-state')).toBe('do');
    expect(shadow.textContent).toContain('DO · 2px Flat Depth');
    expect(shadow.textContent).toContain('2px 주선 · 그림자 0');

    const emoji = container.querySelector('[data-errata-compare="emoji"]') as HTMLButtonElement;
    fireEvent.click(emoji);
    expect(emoji.getAttribute('aria-checked')).toBe('true');
    expect(emoji.querySelector('svg')).toBeTruthy();

    const accent = container.querySelector('[data-errata-compare="accent"]') as HTMLButtonElement;
    fireEvent.click(accent);
    expect(accent.getAttribute('aria-checked')).toBe('true');
    expect(accent.textContent).toContain('85:15 Restraint');

    fireEvent.click(shadow);
    expect(shadow.getAttribute('aria-checked')).toBe('false');
    expect(shadow.getAttribute('data-compare-state')).toBe('dont');
    expect(shadow.textContent).toContain("DON'T · Drop Shadow");
  });
});
