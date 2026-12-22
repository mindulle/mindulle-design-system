import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { Checkbox } from '../Checkbox';

describe('Checkbox Component', () => {
  it('renders Checkbox correctly', () => {
    render(<Checkbox data-testid="checkbox" />);
    const checkbox = screen.getByTestId('checkbox');
    expect(checkbox).toBeTruthy();
    expect(checkbox.className).toContain('sng-checkbox');
  });

  it('can be checked', () => {
    render(<Checkbox data-testid="checkbox" />);
    const checkbox = screen.getByTestId('checkbox') as HTMLInputElement;
    fireEvent.click(checkbox);
    expect(checkbox.checked).toBe(true);
  });

  it('supports indeterminate state', () => {
    render(<Checkbox data-testid="checkbox" indeterminate />);
    const checkbox = screen.getByTestId('checkbox') as HTMLInputElement;
    expect(checkbox.indeterminate).toBe(true);
  });

  it('derives aria-label from string label and exposes a 44px hit target', () => {
    render(<Checkbox data-testid="checkbox" label="2px 획 · 4px 곡률 토큰 적용" />);
    const checkbox = screen.getByTestId('checkbox') as HTMLInputElement;
    expect(checkbox.getAttribute('aria-label')).toBe('2px 획 · 4px 곡률 토큰 적용');
    expect(checkbox.className).toContain('w-11');
    expect(checkbox.className).toContain('h-11');
  });
});
