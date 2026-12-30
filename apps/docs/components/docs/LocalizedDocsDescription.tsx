'use client';

import React from 'react';
import { useLanguage } from '@/lib/i18n/context';
import { DOCS_DESCRIPTIONS_EN } from '@/lib/i18n/dictionary';

export function LocalizedDocsDescription({
  slugKey,
  fallback,
}: {
  slugKey: string;
  fallback?: string;
}) {
  const { lang } = useLanguage();
  if (lang === 'en' && slugKey in DOCS_DESCRIPTIONS_EN) {
    return <>{DOCS_DESCRIPTIONS_EN[slugKey]}</>;
  }
  return <>{fallback ?? null}</>;
}
