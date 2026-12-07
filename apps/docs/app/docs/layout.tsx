import { DocsLayout } from 'fumadocs-ui/layouts/notebook';
import type { ReactNode } from 'react';
import { baseOptions } from '@/app/layout.config';
import { source } from '@/lib/source';
import { NightEditionToggle } from '@/components/specimen/NightEditionToggle';

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <DocsLayout
      tree={source.pageTree}
      {...baseOptions}
      nav={{ ...baseOptions.nav, mode: 'top' }}
      themeSwitch={{ component: <NightEditionToggle /> }}
    >
      {children}
    </DocsLayout>
  );
}
