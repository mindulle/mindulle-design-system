import React from 'react';
import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, fireEvent, render } from '@testing-library/react';
import { LawStressLab } from '@/components/rules/LawStressLab';

afterEach(() => cleanup());

describe('/rules Law Stress-Test Playground', () => {
  it('starts canonical with real @mindulle/ui Card, Button and Badge samples', () => {
    const { container } = render(<LawStressLab />);
    const lab = container.querySelector('[data-law-lab]') as HTMLElement;

    expect(lab.getAttribute('data-law-verdict')).toBe('canonical');
    expect(lab.textContent).toContain('CANONICAL · MDS OK');
    expect(container.querySelector('[data-law-sample="card"]')).toBeTruthy();
    expect(container.querySelector('[data-law-sample="button"]')).toBeTruthy();
    expect(container.querySelector('[data-law-sample="badge"]')).toBeTruthy();

    const card = container.querySelector('[data-law-sample="card"]') as HTMLElement;
    expect(card.style.borderWidth).toBe('2px');
    expect(card.style.borderRadius).toBe('4px');
    expect(card.style.getPropertyValue('--mds-law-baseline')).toBe('6px');

    const sliders = Array.from(container.querySelectorAll('[data-law-slider]'));
    expect(sliders.map((slider) => slider.getAttribute('data-law-slider'))).toEqual([
      'stem',
      'radius',
      'baseline',
    ]);
    expect(container.querySelectorAll('[data-law-preset]')).toHaveLength(9);
  });

  it('updates the live sample and verdict through sliders and presets, then restores canonical', () => {
    const { container } = render(<LawStressLab />);
    const lab = container.querySelector('[data-law-lab]') as HTMLElement;
    const card = container.querySelector('[data-law-sample="card"]') as HTMLElement;
    const stemSlider = container.querySelector('[data-law-slider="stem"]') as HTMLInputElement;

    fireEvent.change(stemSlider, { target: { value: '0' } });
    expect(lab.getAttribute('data-law-verdict')).toBe('deviation');
    expect(lab.textContent).toContain('DEVIATION · 규칙 이탈');
    expect(card.style.borderWidth).toBe('1px');

    fireEvent.click(container.querySelector('[data-law-preset="radius-2"]') as Element);
    expect(card.style.borderRadius).toBe('20px');
    expect(
      (container.querySelector('[data-law-preset="radius-2"]') as HTMLButtonElement).getAttribute(
        'aria-pressed'
      )
    ).toBe('true');

    fireEvent.change(container.querySelector('[data-law-slider="baseline"]') as Element, {
      target: { value: '2' },
    });
    expect(card.style.getPropertyValue('--mds-law-baseline')).toBe('12px');
    expect(lab.getAttribute('data-law-verdict')).toBe('deviation');

    fireEvent.click(container.querySelector('[data-law-reset]') as Element);
    expect(lab.getAttribute('data-law-verdict')).toBe('canonical');
    expect(lab.textContent).toContain('CANONICAL · MDS OK');
    expect(card.style.borderWidth).toBe('2px');
    expect(card.style.borderRadius).toBe('4px');
    expect(card.style.getPropertyValue('--mds-law-baseline')).toBe('6px');
  });
});
