import '@fontsource/cormorant-garamond/400.css';
import '@fontsource/cormorant-garamond/400-italic.css';
import '@fontsource/cormorant-garamond/500.css';
import '@fontsource/cormorant-garamond/600.css';
import '@fontsource/cormorant-garamond/700.css';
import '@fontsource/cormorant-garamond/700-italic.css';
import '@fontsource/noto-serif-kr/latin-500.css';
import '@fontsource/noto-serif-kr/korean-500.css';
import '@fontsource/noto-serif-kr/latin-600.css';
import '@fontsource/noto-serif-kr/korean-600.css';
import '@fontsource/noto-serif-kr/latin-700.css';
import '@fontsource/noto-serif-kr/korean-700.css';
import '@fontsource/noto-serif-kr/latin-900.css';
import '@fontsource/noto-serif-kr/korean-900.css';
import '@fontsource/pretendard/400.css';
import '@fontsource/pretendard/500.css';
import '@fontsource/pretendard/600.css';
import '@fontsource/pretendard/700.css';
import '@fontsource/pretendard/800.css';
import './global.css';
import { RootProvider } from 'fumadocs-ui/provider';
import type { ReactNode } from 'react';
import { THEME_INIT_SCRIPT } from '@/lib/theme';
import { LANG_INIT_SCRIPT } from '@/lib/i18n/lang';
import { LanguageProvider } from '@/lib/i18n/context';
import { VIEW_TRANSITION_INIT_SCRIPT } from '@/lib/view-transition';

export const metadata = {
  title: {
    template: '%s | 민들레 디자인 시스템 (MDS)',
    default: '민들레 디자인 시스템 (MDS) — 공식 문서',
  },
  description:
    '민들레 디자인 시스템(MDS ED. 06 · v0.3.0) Experiential Design System — 체험형 Specimen과 실무 컴포넌트·토큰 문서',
  icons: [{ rel: 'icon', url: '/favicon.svg?v=3', type: 'image/svg+xml' }],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ko" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        <script dangerouslySetInnerHTML={{ __html: LANG_INIT_SCRIPT }} />
        <script dangerouslySetInnerHTML={{ __html: VIEW_TRANSITION_INIT_SCRIPT }} />
      </head>
      <body className="flex flex-col min-h-screen bg-fd-background text-fd-foreground antialiased selection:bg-brand-primary selection:text-text-inverse">
        <span className="mds-vt-hairline" aria-hidden="true" />
        <LanguageProvider>
          <RootProvider theme={{ enabled: false }}>{children}</RootProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
