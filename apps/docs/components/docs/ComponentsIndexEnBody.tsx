'use client';

import React from 'react';
import type { TOCItemType } from 'fumadocs-core/toc';
import { Card, Cards } from 'fumadocs-ui/components/card';
import { Heading } from 'fumadocs-ui/components/heading';
import { VisualComponentIndex } from '@/components/docs/VisualComponentIndex';
import { DOCS_DESCRIPTIONS_EN } from '@/lib/i18n/dictionary';

export const COMPONENTS_INDEX_EN_TOC: TOCItemType[] = [
  { title: 'Core Components (5)', url: '#core-components', depth: 2 },
  { title: 'Form Inputs (5)', url: '#form-inputs', depth: 2 },
  { title: 'Navigation (6)', url: '#navigation', depth: 2 },
  { title: 'Overlays & Display (6)', url: '#overlays-and-display', depth: 2 },
];

const COMPONENT_GROUPS: {
  id: string;
  heading: string;
  items: { title: string; slug: string }[];
}[] = [
  {
    id: 'core-components',
    heading: 'Core Components (5)',
    items: [
      { title: 'Button', slug: 'button' },
      { title: 'Badge', slug: 'badge' },
      { title: 'Card', slug: 'card' },
      { title: 'MindulleLogo', slug: 'mindulle-logo' },
      { title: 'SonagiLogo', slug: 'sonagi-logo' },
    ],
  },
  {
    id: 'form-inputs',
    heading: 'Form Inputs (5)',
    items: [
      { title: 'Input', slug: 'input' },
      { title: 'Textarea', slug: 'textarea' },
      { title: 'Select', slug: 'select' },
      { title: 'Checkbox', slug: 'checkbox' },
      { title: 'Radio', slug: 'radio' },
    ],
  },
  {
    id: 'navigation',
    heading: 'Navigation (6)',
    items: [
      { title: 'Tabs', slug: 'tabs' },
      { title: 'Accordion', slug: 'accordion' },
      { title: 'Pagination', slug: 'pagination' },
      { title: 'TopBar', slug: 'top-bar' },
      { title: 'MobileHeader', slug: 'mobile-header' },
      { title: 'TableOfContents', slug: 'table-of-contents' },
    ],
  },
  {
    id: 'overlays-and-display',
    heading: 'Overlays & Display (6)',
    items: [
      { title: 'Modal', slug: 'modal' },
      { title: 'Avatar', slug: 'avatar' },
      { title: 'ListItem', slug: 'list-item' },
      { title: 'HoverPreview', slug: 'hover-preview' },
      { title: 'Toast', slug: 'toast' },
      { title: 'Tooltip', slug: 'tooltip' },
    ],
  },
];

/**
 * Native English Components index body for `/docs/components?lang=en`.
 * Mirrors `content/docs/components/index.mdx` while preserving Korean default SSR.
 */
export function ComponentsIndexEnBody() {
  return (
    <div data-docs-en-body="components">
      <p>
        Official reference index for all <strong>22 components</strong> in{' '}
        <code>@mindulle/ui</code>. Every component consumes the <strong>2px Stem</strong>,{' '}
        <strong>4px Weathered Radius</strong>, and <strong>293 W3C design tokens</strong>. Inspect
        live renderings in the card grid below before diving into individual specifications.
      </p>

      <VisualComponentIndex />

      {COMPONENT_GROUPS.map((group) => (
        <React.Fragment key={group.id}>
          <Heading as="h2" id={group.id}>
            {group.heading}
          </Heading>
          <Cards>
            {group.items.map((item) => (
              <Card
                key={item.slug}
                title={item.title}
                href={`/docs/components/${item.slug}`}
                description={DOCS_DESCRIPTIONS_EN[`components/${item.slug}`]}
              />
            ))}
          </Cards>
        </React.Fragment>
      ))}
    </div>
  );
}
