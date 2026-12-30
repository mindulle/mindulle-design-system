'use client';

import React, { useMemo, type ComponentProps } from 'react';
import Link from 'next/link';
import type { TOCItemType } from 'fumadocs-core/toc';
import { DocsBody, DocsDescription, DocsPage, DocsTitle } from 'fumadocs-ui/page';
import { useLanguage } from '@/lib/i18n/context';
import { DOCS_CHROME_COPY, DOCS_TOC_HEADINGS_EN } from '@/lib/i18n/dictionary';
import { LocalizedDocsDescription } from '@/components/docs/LocalizedDocsDescription';
import { QUICKSTART_EN_TOC, QuickstartEnBody } from '@/components/docs/QuickstartEnBody';
import {
  COMPONENTS_INDEX_EN_TOC,
  ComponentsIndexEnBody,
} from '@/components/docs/ComponentsIndexEnBody';

interface LocalizedDocsPageProps {
  slugKey: string;
  title: string;
  description?: string;
  toc: TOCItemType[];
  full?: boolean;
  children: React.ReactNode;
}

export function translateTocItems(toc: TOCItemType[]): TOCItemType[] {
  return toc.map((item) => {
    if (typeof item.title === 'string') {
      const translated = DOCS_TOC_HEADINGS_EN[item.title.trim()];
      if (translated) {
        return { ...item, title: translated };
      }
    }
    return item;
  });
}

/**
 * Bilingual wrapper around Fumadocs `DocsPage`.
 *
 * - Default Korean (`ko`) renders the exact SSR MDX body & TOC untouched so
 *   all visual regression baselines remain byte-identical.
 * - English (`en`) renders native English bodies + TOCs on core entry pages
 *   (`/docs` Quickstart and `/docs/components`), translates TOC headings on
 *   secondary deep docs pages, and displays a concise editorial EN notice.
 */
export function LocalizedDocsPage({
  slugKey,
  title,
  description,
  toc,
  full,
  children,
}: LocalizedDocsPageProps) {
  const { lang } = useLanguage();

  const resolvedToc = useMemo(() => {
    if (lang !== 'en') return toc;
    if (slugKey === '') return QUICKSTART_EN_TOC;
    if (slugKey === 'components') return COMPONENTS_INDEX_EN_TOC;
    return translateTocItems(toc);
  }, [lang, slugKey, toc]);

  const isEnEntryBody = lang === 'en' && (slugKey === '' || slugKey === 'components');
  const showKoreanSpecNotice = lang === 'en' && !isEnEntryBody;
  const notice = DOCS_CHROME_COPY.en;

  return (
    <DocsPage toc={resolvedToc} full={full}>
      <DocsTitle className="font-cinematic tracking-tight">{title}</DocsTitle>
      <DocsDescription>
        <LocalizedDocsDescription slugKey={slugKey} fallback={description} />
      </DocsDescription>
      {showKoreanSpecNotice ? (
        <aside
          data-docs-en-notice=""
          aria-label={notice.koreanBodyBannerKicker}
          className="not-prose mb-6 rounded-sm border-2 border-fd-border bg-fd-muted px-4 py-3 text-xs-tight leading-relaxed text-text-secondary"
        >
          <span className="font-mono uppercase tracking-label font-semibold text-brand-primary mr-2">
            {notice.koreanBodyBannerKicker}
          </span>
          <span>
            {notice.koreanBodyBannerBody}
            <Link
              href="/docs"
              className="font-semibold text-fd-foreground underline underline-offset-4 hover:text-brand-primary transition-colors"
            >
              {notice.koreanBodyBannerQuickstart}
            </Link>
            {notice.koreanBodyBannerDivider}
            <Link
              href="/plates"
              className="font-semibold text-fd-foreground underline underline-offset-4 hover:text-brand-primary transition-colors"
            >
              {notice.koreanBodyBannerPlates}
            </Link>
            {notice.koreanBodyBannerEnd}
          </span>
        </aside>
      ) : null}
      <DocsBody>
        {lang === 'en' && slugKey === '' ? (
          <QuickstartEnBody />
        ) : lang === 'en' && slugKey === 'components' ? (
          <ComponentsIndexEnBody />
        ) : (
          children
        )}
      </DocsBody>
    </DocsPage>
  );
}

/**
 * Localized wrapper for Markdown tables inside `/docs/*` so the horizontal-scroll
 * region exposes an English accessible name in EN mode while preserving identical DOM.
 */
export function LocalizedDocTable(props: ComponentProps<'table'>) {
  const { lang } = useLanguage();
  return (
    <div
      className="mds-doc-table"
      role="region"
      aria-label={DOCS_CHROME_COPY[lang].tableAriaLabel}
      tabIndex={0}
    >
      <table {...props} />
    </div>
  );
}
