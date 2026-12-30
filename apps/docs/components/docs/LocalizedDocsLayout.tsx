'use client';

import React, { useMemo } from 'react';
import type { PageTree } from 'fumadocs-core/server';
import { DocsLayout } from 'fumadocs-ui/layouts/notebook';
import { BrandMark } from '@/components/shell/BrandMark';
import { TopbarPillToggle } from '@/components/shell/TopbarPillToggle';
import { DayNightToggle } from '@/components/shell/DayNightToggle';
import { LanguageToggle } from '@/components/shell/LanguageToggle';
import { useLanguage } from '@/lib/i18n/context';
import { DOCS_DESCRIPTIONS_EN, DOCS_SIDEBAR_SECTIONS_EN } from '@/lib/i18n/dictionary';

function localizeNodeToEn(node: PageTree.Node): PageTree.Node {
  if (node.type === 'separator') {
    if (typeof node.name === 'string' && node.name in DOCS_SIDEBAR_SECTIONS_EN) {
      return { ...node, name: DOCS_SIDEBAR_SECTIONS_EN[node.name] };
    }
    return node;
  }

  if (node.type === 'page') {
    const slugKey = node.url.replace(/^\/docs\/?/, '');
    const enDescription = DOCS_DESCRIPTIONS_EN[slugKey];
    if (enDescription && node.description !== enDescription) {
      return { ...node, description: enDescription };
    }
    return node;
  }

  if (node.type === 'folder') {
    const name =
      typeof node.name === 'string' && node.name in DOCS_SIDEBAR_SECTIONS_EN
        ? DOCS_SIDEBAR_SECTIONS_EN[node.name]
        : node.name;
    return {
      ...node,
      name,
      index: node.index ? (localizeNodeToEn(node.index) as PageTree.Item) : undefined,
      children: node.children.map(localizeNodeToEn),
    };
  }

  return node;
}

export function localizeTreeToEn(tree: PageTree.Root): PageTree.Root {
  const name =
    typeof tree.name === 'string' && tree.name in DOCS_SIDEBAR_SECTIONS_EN
      ? DOCS_SIDEBAR_SECTIONS_EN[tree.name]
      : tree.name;

  return {
    ...tree,
    // Distinct $id prevents Fumadocs PageFooter's module-level listCache from
    // serving stale Korean item descriptions after toggling KR ↔ EN.
    $id: `${tree.$id ?? 'docs'}-en`,
    name,
    children: tree.children.map(localizeNodeToEn),
  };
}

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
  const { lang } = useLanguage();
  const activeTree = useMemo(
    () => (lang === 'en' ? localizeTreeToEn(tree) : tree),
    [lang, tree]
  );

  return (
    <DocsLayout
      tree={activeTree}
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
