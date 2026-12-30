'use client';

import React from 'react';
import type { TOCItemType } from 'fumadocs-core/toc';
import { Card, Cards } from 'fumadocs-ui/components/card';
import { CodeBlock, Pre } from 'fumadocs-ui/components/codeblock';
import { Heading } from 'fumadocs-ui/components/heading';
import { VisualComponentIndex } from '@/components/docs/VisualComponentIndex';

export const QUICKSTART_EN_TOC: TOCItemType[] = [
  { title: '1. Install Packages', url: '#install-packages', depth: 2 },
  { title: '2. Import Global Styles', url: '#import-global-styles', depth: 2 },
  { title: '3. Use Components', url: '#use-components', depth: 2 },
  { title: '4. Day / Night Theme Switching', url: '#theme-switching', depth: 2 },
  { title: 'Next Steps', url: '#next-steps', depth: 2 },
];

const INSTALL_SNIPPET = `pnpm add @mindulle/tokens @mindulle/ui @mindulle/icons`;

const GLOBAL_STYLES_SNIPPET = `// Token CSS Custom Properties (--mds-*, including legacy --sng-* aliases)
import '@mindulle/tokens/css';

// MDS base component styles
import '@mindulle/ui/css';`;

const COMPONENT_USAGE_SNIPPET = `import { Button, Badge, MindulleLogo } from '@mindulle/ui';

export default function MyPage() {
  return (
    <div className="p-6 space-y-4">
      <div className="flex items-center gap-2">
        <MindulleLogo size={32} />
        <h1 className="text-xl font-bold">Mindulle Studio</h1>
        <Badge variant="pill" color="success">
          Active
        </Badge>
      </div>

      <p className="text-sm opacity-80">
        Mindulle Design System — crisp 2px stems and 4px weathered corners built to hold under pressure.
      </p>

      <Button variant="primary" size="md">
        Get Started
      </Button>
    </div>
  );
}`;

const DAY_THEME_SNIPPET = `<!-- DAY: Warm paper · Light amber -->
<html lang="en" data-theme="light">`;

const NIGHT_THEME_SNIPPET = `<!-- NIGHT: Keyline canvas · Night amber -->
<html lang="en" data-theme="dark">`;

/**
 * Native English Quickstart body for `/docs?lang=en`.
 * Mirrors `content/docs/index.mdx` while keeping Korean default SSR untouched.
 */
export function QuickstartEnBody() {
  return (
    <div data-docs-en-body="quickstart">
      <p>
        Mindulle Design System (MDS) is a production design system built on{' '}
        <strong>W3C DTCG design tokens</strong> and <strong>React UI components</strong>.
      </p>

      <Heading as="h2" id="install-packages">
        1. Install Packages
      </Heading>
      <p>Install the token, UI component, and icon packages from the GitHub Packages registry:</p>
      <CodeBlock allowCopy>
        <Pre>
          <code>{INSTALL_SNIPPET}</code>
        </Pre>
      </CodeBlock>

      <Heading as="h2" id="import-global-styles">
        2. Import Global Styles
      </Heading>
      <p>
        Import the design token stylesheet and base component styles in your application entry point
        (<code>layout.tsx</code> or <code>main.tsx</code>):
      </p>
      <CodeBlock allowCopy>
        <Pre>
          <code>{GLOBAL_STYLES_SNIPPET}</code>
        </Pre>
      </CodeBlock>

      <Heading as="h2" id="use-components">
        3. Use Components
      </Heading>
      <p>Import components directly to compose interfaces with MDS tokens baked in:</p>
      <CodeBlock allowCopy>
        <Pre>
          <code>{COMPONENT_USAGE_SNIPPET}</code>
        </Pre>
      </CodeBlock>

      <Heading as="h2" id="theme-switching">
        4. Day / Night Theme Switching
      </Heading>
      <p>
        MDS controls color modes through the <code>data-theme</code> attribute on the root{' '}
        <code>&lt;html&gt;</code> element. Switch between DAY (warm paper) and NIGHT (keyline
        canvas) with a single attribute:
      </p>
      <CodeBlock allowCopy>
        <Pre>
          <code>{DAY_THEME_SNIPPET}</code>
        </Pre>
      </CodeBlock>
      <CodeBlock allowCopy>
        <Pre>
          <code>{NIGHT_THEME_SNIPPET}</code>
        </Pre>
      </CodeBlock>

      <Heading as="h2" id="next-steps">
        Next Steps
      </Heading>

      <VisualComponentIndex />

      <Cards>
        <Card
          title="Components"
          href="/docs/components"
          description="Complete index of all 22 UI components with state and size specifications"
        />
        <Card
          title="Color Tokens"
          href="/docs/foundations/colors"
          description="Light/Dark dual semantic contrast matrix"
        />
        <Card
          title="Brand Book"
          href="/docs/brand"
          description="85:15 visual constitution and editorial layout rules"
        />
      </Cards>
    </div>
  );
}
