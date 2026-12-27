import { DocsLayout } from 'fumadocs-ui/layouts/notebook';
import type { ReactNode } from 'react';
import { baseOptions } from '@/app/layout.config';
import { source } from '@/lib/source';
import { TopbarPillToggle } from '@/components/shell/TopbarPillToggle';
import { DayNightToggle } from '@/components/shell/DayNightToggle';

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <DocsLayout
      tree={source.pageTree}
      {...baseOptions}
      nav={{
        ...baseOptions.nav,
        mode: 'top',
        children: <TopbarPillToggle active="docs" />,
      }}
      links={[]}
      searchToggle={{ enabled: false }}
      themeSwitch={{ component: <DayNightToggle /> }}
    >
      {children}
    </DocsLayout>
  );
}
