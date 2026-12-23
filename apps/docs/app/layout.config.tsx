import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
import { MindulleLogo } from '@mindulle/ui';
import React from 'react';

export const baseOptions: BaseLayoutProps = {
  nav: {
    title: (
      <span className="flex items-center gap-2 sm:gap-2.5 font-semibold tracking-tight text-sm py-1">
        <MindulleLogo size={20} aria-hidden="true" />
        <span className="font-mono text-xs tracking-wider text-[var(--mds-color-brand-primary)] whitespace-nowrap shrink-0">
          ED. 05
        </span>
        <span className="whitespace-nowrap">Mindulle Specimen</span>
        <span className="hidden sm:inline text-xs font-mono text-[var(--color-fd-muted-foreground)] font-normal">
          v0.2.0
        </span>
      </span>
    ),
  },
  links: [
    { text: 'Specimen', url: '/' },
    { text: 'Rules', url: '/rules' },
    { text: 'Plates', url: '/plates' },
    { text: 'Errata', url: '/errata' },
    { text: 'Docs', url: '/docs', active: 'nested-url' },
  ],
  githubUrl: 'https://github.com/mindulle/mindulle-design-system',
};
