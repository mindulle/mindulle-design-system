import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Badge, BadgeGroup } from './Badge';

const meta: Meta<typeof Badge> = {
  title: 'Primitives/Badge',
  component: Badge,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Quiet-depth & Editorial badge primitive. Supports `label` (default, 4px radius), `pill` (full radius), and `spec` (11px monospaced metadata). **5-consecutive-badge Quiet-depth rule:** in a multi-badge cluster, use `neutral` or `hairline` tones (optionally with `statusDot`) for repeated items and reserve full `tinted` fills for at most 1 priority status.',
      },
    },
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/AEoW19jmlUh3rFgzhhV1vH/Sonagi-Design-System-V3?node-id=198-1710',
    },
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['label', 'pill', 'spec'],
    },
    tone: {
      control: 'select',
      options: ['neutral', 'hairline', 'tinted'],
    },
    color: {
      control: 'select',
      options: ['neutral', 'hairline', 'info', 'success', 'warning', 'danger', 'error'],
    },
    size: {
      control: 'select',
      options: ['sm', 'md'],
    },
    statusDot: {
      control: 'boolean',
    },
  },
};

export default meta;
type Story = StoryObj<typeof Badge>;

export const Neutral: Story = {
  args: {
    variant: 'label',
    tone: 'neutral',
    children: 'Category',
  },
};

export const Hairline: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <BadgeGroup>
        <Badge tone="hairline">Editorial</Badge>
        <Badge tone="hairline" variant="pill">
          Essay
        </Badge>
        <Badge tone="hairline" variant="spec">
          ISSUE 04
        </Badge>
      </BadgeGroup>
      <div
        data-surface="editorial"
        className="p-4 rounded-sm border border-border-default bg-bg-base"
      >
        <BadgeGroup>
          <Badge tone="hairline">Paper &amp; Ink</Badge>
          <Badge tone="neutral">Archive</Badge>
          <Badge tone="hairline" variant="spec">
            ISSN 2026-01
          </Badge>
        </BadgeGroup>
      </div>
    </div>
  ),
};

export const StatusDot: Story = {
  render: () => (
    <BadgeGroup>
      <Badge tone="neutral" color="success" statusDot>
        Healthy
      </Badge>
      <Badge tone="neutral" color="info" statusDot>
        Syncing
      </Badge>
      <Badge tone="neutral" color="warning" statusDot>
        Degraded
      </Badge>
      <Badge tone="hairline" color="danger" statusDot>
        Incident
      </Badge>
      <Badge variant="pill" tone="neutral" color="success" statusDot>
        Live
      </Badge>
    </BadgeGroup>
  ),
};

export const Spec: Story = {
  render: () => (
    <BadgeGroup>
      <Badge variant="spec">v2.1.1</Badge>
      <Badge variant="spec" tone="hairline">
        OKLCH
      </Badge>
      <Badge variant="spec" color="info" statusDot tone="neutral">
        TS 5.8
      </Badge>
      <Badge variant="spec" size="md">
        AA 7.4:1
      </Badge>
    </BadgeGroup>
  ),
};

/**
 * 5-consecutive-badge Quiet-depth rule:
 * In a multi-badge cluster, use `neutral` or `hairline` + `statusDot` for repeated items
 * and reserve full `tinted` fills for at most 1 priority status.
 */
export const QuietDepthCluster: Story = {
  render: () => (
    <BadgeGroup aria-label="Release metadata">
      <Badge color="danger" statusDot>
        Blocking
      </Badge>
      <Badge tone="neutral" color="success" statusDot>
        Tokens Ready
      </Badge>
      <Badge tone="neutral" variant="spec">
        @mindulle/ui
      </Badge>
      <Badge tone="hairline">Editorial</Badge>
      <Badge tone="hairline" variant="spec">
        WCAG AA
      </Badge>
    </BadgeGroup>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div className="flex flex-col gap-3">
      <BadgeGroup>
        <Badge size="sm" variant="label">
          Label SM
        </Badge>
        <Badge size="sm" variant="pill">
          Pill SM
        </Badge>
        <Badge size="sm" variant="spec">
          SPEC SM
        </Badge>
      </BadgeGroup>
      <BadgeGroup>
        <Badge size="md" variant="label">
          Label MD
        </Badge>
        <Badge size="md" variant="pill">
          Pill MD
        </Badge>
        <Badge size="md" variant="spec">
          SPEC MD
        </Badge>
      </BadgeGroup>
    </div>
  ),
};

export const Info: Story = {
  args: {
    color: 'info',
    variant: 'pill',
    statusDot: true,
    children: 'Info',
  },
};

export const Success: Story = {
  args: {
    color: 'success',
    variant: 'pill',
    statusDot: true,
    children: 'Success',
  },
};

export const Warning: Story = {
  args: {
    color: 'warning',
    variant: 'pill',
    statusDot: true,
    children: 'Warning',
  },
};

export const Danger: Story = {
  args: {
    color: 'danger',
    variant: 'pill',
    statusDot: true,
    children: 'Danger',
  },
};
