import { describe, it, expect } from 'vitest';
import { render } from '@testing-library/react';
import React from 'react';
import { MindulleLogo } from './MindulleLogo';

describe('MindulleLogo Component', () => {
  it('renders canonical Option 1 THE SINGLE SEED geometry with default size', () => {
    const { container } = render(<MindulleLogo size={32} />);
    const svgElement = container.querySelector('svg');
    expect(svgElement).toBeDefined();
    expect(svgElement?.getAttribute('width')).toBe('32');
    expect(svgElement?.getAttribute('height')).toBe('32');
    expect(container.querySelector('[data-part="canopy-outer"]')).toBeTruthy();
    expect(container.querySelector('[data-part="canopy-echo"]')).toBeTruthy();
    const stem = container.querySelector('[data-part="stem"]');
    expect(stem?.getAttribute('stroke-width')).toBe('2');
    const seed = container.querySelector('[data-part="seed"]');
    expect(seed).toBeTruthy();
  });

  it('renders with background rect when withBackground is true', () => {
    const { container } = render(<MindulleLogo size={48} withBackground />);
    const rect = container.querySelector('rect');
    expect(rect).toBeDefined();
    expect(rect?.getAttribute('width')).toBe('24');
    expect(rect?.getAttribute('rx')).toBe('4');
  });

  it('applies explicit light and dark palette tokens', () => {
    const light = render(<MindulleLogo theme="light" />);
    expect(light.container.querySelector('[data-part="stem"]')?.getAttribute('stroke')).toBe('#161616');
    expect(light.container.querySelector('[data-part="seed"]')?.getAttribute('fill')).toBe('#B4690E');

    const dark = render(<MindulleLogo theme="dark" />);
    expect(dark.container.querySelector('[data-part="stem"]')?.getAttribute('stroke')).toBe('#F5F0E6');
    expect(dark.container.querySelector('[data-part="seed"]')?.getAttribute('fill')).toBe('#FFC852');
  });
});
