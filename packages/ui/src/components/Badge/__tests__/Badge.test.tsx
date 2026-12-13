import React from 'react';
import '@testing-library/jest-dom/vitest';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Badge, BadgeGroup } from '../Badge';

describe('Badge', () => {
  it('defaults to label variant, neutral tone, md size, and no statusDot', () => {
    render(<Badge>Category</Badge>);
    const badge = screen.getByText('Category');

    expect(badge.className).toContain('rounded-sm');
    expect(badge.className).toContain('font-sans');
    expect(badge.className).toContain('bg-badge-bg-neutral');
    expect(badge.className).toContain('text-badge-text-neutral');
    expect(badge.className).toContain('border-badge-border-neutral');
    expect(badge.className).toContain('px-2.5');
    expect(badge.className).toContain('py-1');
    expect(badge.className).toContain('text-badge-md');
    expect(screen.queryByTestId('badge-status-dot')).not.toBeInTheDocument();
    expect(badge.textContent).not.toContain('●');
  });

  it('does not render forced Unicode bullet on pill variant unless statusDot is true', () => {
    render(<Badge variant="pill">Active</Badge>);
    const badge = screen.getByText('Active');

    expect(badge.className).toContain('rounded-full');
    expect(badge.textContent).toBe('Active');
    expect(badge.textContent).not.toContain('●');
    expect(screen.queryByTestId('badge-status-dot')).not.toBeInTheDocument();
  });

  it('renders a 6px aria-hidden semantic status dot when statusDot is true', () => {
    render(
      <Badge tone="neutral" color="success" statusDot>
        Healthy
      </Badge>
    );
    const badge = screen.getByText('Healthy');
    const dot = screen.getByTestId('badge-status-dot');

    expect(badge.className).toContain('bg-badge-bg-neutral');
    expect(dot).toHaveAttribute('aria-hidden', 'true');
    expect(dot.className).toContain('w-1.5');
    expect(dot.className).toContain('h-1.5');
    expect(dot.className).toContain('rounded-full');
    expect(dot.className).toContain('bg-state-success');
  });

  it('supports spec variant with monospaced font, tracking, and default sm size', () => {
    render(<Badge variant="spec">v2.1.1</Badge>);
    const badge = screen.getByText('v2.1.1');

    expect(badge.className).toContain('rounded-sm');
    expect(badge.className).toContain('font-mono');
    expect(badge.className).toContain('tracking-wide');
    expect(badge.className).toContain('px-2');
    expect(badge.className).toContain('py-0.5');
    expect(badge.className).toContain('text-badge-sm');
  });

  it('supports hairline tone directly via tone or color prop', () => {
    const { rerender } = render(<Badge tone="hairline">Editorial</Badge>);
    let badge = screen.getByText('Editorial');
    expect(badge.className).toContain('bg-transparent');
    expect(badge.className).toContain('text-badge-text-hairline');
    expect(badge.className).toContain('border-badge-border-hairline');

    rerender(<Badge color="hairline">Editorial</Badge>);
    badge = screen.getByText('Editorial');
    expect(badge.className).toContain('bg-transparent');
    expect(badge.className).toContain('text-badge-text-hairline');
    expect(badge.className).toContain('border-badge-border-hairline');
  });

  it('preserves backwards-compatible tinted fills for semantic color props', () => {
    const cases = [
      { color: 'info' as const, bg: 'bg-badge-bg-info', text: 'text-badge-text-info' },
      { color: 'success' as const, bg: 'bg-badge-bg-success', text: 'text-badge-text-success' },
      { color: 'warning' as const, bg: 'bg-badge-bg-warning', text: 'text-badge-text-warning' },
      { color: 'danger' as const, bg: 'bg-badge-bg-danger', text: 'text-badge-text-danger' },
      { color: 'error' as const, bg: 'bg-badge-bg-danger', text: 'text-badge-text-danger' },
    ];

    for (const { color, bg, text } of cases) {
      const { unmount } = render(<Badge color={color}>{color}</Badge>);
      const badge = screen.getByText(color);
      expect(badge.className).toContain(bg);
      expect(badge.className).toContain(text);
      unmount();
    }
  });

  it('applies size classes without padding collisions across variants', () => {
    for (const variant of ['label', 'pill', 'spec'] as const) {
      const { unmount } = render(
        <Badge variant={variant} size="sm">
          {variant}-sm
        </Badge>
      );
      const badge = screen.getByText(`${variant}-sm`);
      const tokens = badge.className.split(/\s+/);
      expect(tokens.filter((t) => t.startsWith('px-'))).toEqual(['px-2']);
      expect(tokens.filter((t) => t.startsWith('py-'))).toEqual(['py-0.5']);
      unmount();
    }
  });

  it('forwards custom className and HTML attributes', () => {
    render(
      <Badge className="uppercase" data-badge-role="status">
        Beta
      </Badge>
    );
    const badge = screen.getByText('Beta');
    expect(badge.className).toContain('uppercase');
    expect(badge).toHaveAttribute('data-badge-role', 'status');
  });
});

describe('BadgeGroup', () => {
  it('renders a group container for multi-badge clusters', () => {
    render(
      <BadgeGroup aria-label="Tags">
        <Badge color="danger" statusDot>
          Blocking
        </Badge>
        <Badge tone="neutral">Tokens</Badge>
        <Badge tone="hairline" variant="spec">
          v2.1.1
        </Badge>
      </BadgeGroup>
    );

    const group = screen.getByRole('group', { name: 'Tags' });
    expect(group).toBeInTheDocument();
    expect(group.children).toHaveLength(3);
  });
});
