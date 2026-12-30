'use client';

import React from 'react';
import type { PageTree } from 'fumadocs-core/server';
import { DocsLayout } from 'fumadocs-ui/layouts/notebook';
import { BrandMark } from '@/components/shell/BrandMark';
import { TopbarPillToggle } from '@/components/shell/TopbarPillToggle';
import { DayNightToggle } from '@/components/shell/DayNightToggle';
import { LanguageToggle } from '@/components/shell/LanguageToggle';
import { useLanguage } from '@/lib/i18n/context';
import { DOCS_SIDEBAR_SECTIONS_EN } from '@/lib/i18n/dictionary';

function LocalizedSidebarSeparator({ item }: { item: PageTree.Separator }) {
  const { lang } = useLanguage();
  const label =
    lang === 'en' && typeof item.name === 'string'
      ? (DOCS_SIDEBAR_SECTIONS_EN[item.name] ?? item.name)
      : item.name;

  return (
    <p className="inline-flex items-center gap-2 mb-1.5 px-2 empty:mb-0">
      {item.icon}
      {label}
    </p>
  );
}

export function LocalizedDocsLayout({
  tree,
  children,
}: {
  tree: PageTree.Root;
  children: React.ReactNode;
}) {
  return (
    <DocsLayout
      tree={tree}
      nav={{
        title: <BrandMark compact />,
        mode: 'top',
        children: <TopbarPillToggle active="docs" />,
      }}
      sidebar={{
        components: {
          Separator: LocalizedSidebarSeparator,
        },
      }}
      links={[]}
      searchToggle={{ enabled: false }}
      themeSwitch={{
        component: (
          <div className="flex items-center gap-2">
            <LanguageToggle />
            <DayNightToggle />
          </div>
        ),
      }}
    >
      {children}
    </DocsLayout>
  );
}
