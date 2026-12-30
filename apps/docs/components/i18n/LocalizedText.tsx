'use client';

import type { ReactNode } from 'react';
import { useLanguage } from '@/lib/i18n/context';

interface LocalizedProps {
  ko: ReactNode;
  en: ReactNode;
}

/**
 * Renders Korean or English content inline with zero extra DOM wrapper,
 * preserving SSR default Korean markup and layout geometry.
 */
export function Localized({ ko, en }: LocalizedProps) {
  const { lang } = useLanguage();
  return <>{lang === 'en' ? en : ko}</>;
}
