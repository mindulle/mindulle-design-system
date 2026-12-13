'use client';
import React from 'react';

export type BadgeVariant = 'label' | 'pill' | 'spec';
export type BadgeColor =
  | 'neutral'
  | 'hairline'
  | 'info'
  | 'success'
  | 'warning'
  | 'danger'
  | 'error';
export type BadgeTone = 'neutral' | 'hairline' | 'tinted';
export type BadgeSize = 'sm' | 'md';

type SemanticBadgeColor = 'info' | 'success' | 'warning' | 'danger' | 'error';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Shape & typographic role. Defaults to `'label'` (`rounded-sm`). */
  variant?: BadgeVariant;
  /**
   * Semantic or neutral color role.
   * When a semantic state color (`info`, `success`, `warning`, `danger`, `error`)
   * is passed without an explicit `tone`, the badge renders with `tone="tinted"`
   * for backwards compatibility.
   */
  color?: BadgeColor;
  /**
   * Quiet-depth surface treatment.
   * - `'neutral'`: subtle surface fill + 1px border (default when `color` is omitted)
   * - `'hairline'`: transparent fill + 1px hairline border + primary ink (editorial-ready)
   * - `'tinted'`: semantic state fill + text (reserve for at most 1 priority status per cluster)
   */
  tone?: BadgeTone;
  /** Compact (`sm`: 11px/16px) or standard (`md`: 12px/16px). Defaults to `'sm'` for `spec`, `'md'` otherwise. */
  size?: BadgeSize;
  /** Render a crisp 6px semantic status dot (`aria-hidden="true"`). Defaults to `false`. */
  statusDot?: boolean;
  children: React.ReactNode;
}

const SEMANTIC_COLORS: ReadonlySet<string> = new Set<SemanticBadgeColor>([
  'info',
  'success',
  'warning',
  'danger',
  'error',
]);

function isSemanticColor(color: BadgeColor | undefined): color is SemanticBadgeColor {
  return color !== undefined && SEMANTIC_COLORS.has(color);
}

const VARIANT_CLASSES: Record<BadgeVariant, string> = {
  label: 'rounded-sm font-sans',
  pill: 'rounded-full font-sans',
  spec: 'rounded-sm font-mono tracking-wide',
};

const SIZE_CLASSES: Record<BadgeSize, string> = {
  sm: 'px-2 py-0.5 text-badge-sm',
  md: 'px-2.5 py-1 text-badge-md',
};

const TONE_SURFACE_CLASSES: Record<'neutral' | 'hairline', string> = {
  neutral: 'bg-badge-bg-neutral text-badge-text-neutral border-badge-border-neutral',
  hairline: 'bg-transparent text-badge-text-hairline border-badge-border-hairline',
};

const TINTED_COLOR_CLASSES: Record<SemanticBadgeColor, string> = {
  info: 'bg-badge-bg-info text-badge-text-info border-badge-border-info',
  success: 'bg-badge-bg-success text-badge-text-success border-badge-border-success',
  warning: 'bg-badge-bg-warning text-badge-text-warning border-badge-border-warning',
  danger: 'bg-badge-bg-danger text-badge-text-danger border-badge-border-danger',
  error: 'bg-badge-bg-danger text-badge-text-danger border-badge-border-danger', // v1.7 compat
};

const DOT_COLOR_CLASSES: Record<BadgeColor, string> = {
  neutral: 'bg-text-muted',
  hairline: 'bg-text-primary',
  info: 'bg-state-info',
  success: 'bg-state-success',
  warning: 'bg-state-warning',
  danger: 'bg-state-danger',
  error: 'bg-state-danger',
};

export function Badge({
  variant = 'label',
  color,
  tone,
  size,
  statusDot = false,
  children,
  className = '',
  ...props
}: BadgeProps) {
  const resolvedSize: BadgeSize = size ?? (variant === 'spec' ? 'sm' : 'md');

  const resolvedTone: BadgeTone =
    tone ?? (color === 'hairline' ? 'hairline' : isSemanticColor(color) ? 'tinted' : 'neutral');

  const surfaceClass =
    resolvedTone === 'tinted'
      ? TINTED_COLOR_CLASSES[isSemanticColor(color) ? color : 'info']
      : TONE_SURFACE_CLASSES[resolvedTone];

  const dotColorKey: BadgeColor = color ?? (resolvedTone === 'hairline' ? 'hairline' : 'neutral');

  const baseClasses =
    'inline-flex items-center justify-center font-medium whitespace-nowrap gap-1.5 border';

  const badgeClass = [
    baseClasses,
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[resolvedSize],
    surfaceClass,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <span className={badgeClass} {...props}>
      {statusDot && (
        <span
          className={`w-1.5 h-1.5 rounded-full shrink-0 ${DOT_COLOR_CLASSES[dotColorKey]}`}
          aria-hidden="true"
          data-testid="badge-status-dot"
        />
      )}
      {children}
    </span>
  );
}

export interface BadgeGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

/**
 * Groups consecutive badges with consistent spacing.
 *
 * **5-consecutive-badge Quiet-depth rule:** in a multi-badge cluster, use
 * `neutral` or `hairline` tones (optionally with `statusDot`) for repeated
 * metadata items, and reserve full `tinted` fills for at most 1 priority status.
 */
export function BadgeGroup({ children, className = '', ...props }: BadgeGroupProps) {
  const groupClass = ['inline-flex flex-wrap items-center gap-1.5', className]
    .filter(Boolean)
    .join(' ');

  return (
    <div role="group" className={groupClass} {...props}>
      {children}
    </div>
  );
}
