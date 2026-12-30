import type { ReactNode } from 'react';
import { source } from '@/lib/source';
import { LocalizedDocsLayout } from '@/components/docs/LocalizedDocsLayout';

export default function Layout({ children }: { children: ReactNode }) {
  return <LocalizedDocsLayout tree={source.pageTree}>{children}</LocalizedDocsLayout>;
}
