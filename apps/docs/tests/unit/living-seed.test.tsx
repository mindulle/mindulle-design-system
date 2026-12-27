import React from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render } from '@testing-library/react';
import { LivingSeed } from '@/components/specimen/LivingSeed';

afterEach(() => cleanup());

describe('Living interactive hero THE SINGLE SEED', () => {
  it('sways ±10° with pointer movement and settles smoothly on leave', () => {
    const { container } = render(<LivingSeed />);
    const button = container.querySelector('[data-living-seed]') as HTMLButtonElement;
    const living = container.querySelector('.mds-seed-living') as HTMLElement;

    vi.spyOn(button, 'getBoundingClientRect').mockReturnValue({
      x: 0,
      y: 0,
      left: 0,
      top: 0,
      right: 240,
      bottom: 240,
      width: 240,
      height: 240,
      toJSON: () => ({}),
    } as DOMRect);

    fireEvent.mouseMove(button, { clientX: 180 });
    expect(button.getAttribute('data-seed-angle')).toBe('5');
    expect(living.style.getPropertyValue('--mds-seed-angle')).toBe('5deg');

    fireEvent.mouseMove(button, { clientX: 0 });
    expect(button.getAttribute('data-seed-angle')).toBe('-10');

    fireEvent.mouseLeave(button);
    expect(button.getAttribute('data-seed-angle')).toBe('0');
  });

  it('emits 3 monochrome pappus seeds on click and remounts them for replay', () => {
    const { container } = render(<LivingSeed />);
    const button = container.querySelector('[data-living-seed]') as HTMLButtonElement;

    expect(container.querySelectorAll('[data-hero-seed]')).toHaveLength(0);
    fireEvent.click(button);
    expect(button.getAttribute('data-seed-burst')).toBe('1');
    expect(container.querySelectorAll('[data-hero-seed]')).toHaveLength(3);
    expect(container.querySelectorAll('.mds-hero-seed--burst')).toHaveLength(3);

    fireEvent.click(button);
    expect(button.getAttribute('data-seed-burst')).toBe('2');
    expect(container.querySelectorAll('[data-hero-seed]')).toHaveLength(3);
  });
});
