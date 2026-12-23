import React from 'react';
import Link from 'next/link';
import { MindulleLogo } from '@mindulle/ui';
import { NightEditionToggle } from './NightEditionToggle';

export type SpecimenSection = 'specimen' | 'rules' | 'plates' | 'errata' | 'docs';

interface SpecimenShellProps {
  active?: SpecimenSection;
  children: React.ReactNode;
}

const NAV_ITEMS: { key: SpecimenSection; label: string; href: string }[] = [
  { key: 'specimen', label: 'Specimen', href: '/' },
  { key: 'rules', label: 'Rules', href: '/rules' },
  { key: 'plates', label: 'Plates', href: '/plates' },
  { key: 'errata', label: 'Errata', href: '/errata' },
  { key: 'docs', label: 'Docs', href: '/docs' },
];

export function SpecimenShell({ active = 'specimen', children }: SpecimenShellProps) {
  return (
    <div className="min-h-screen bg-[var(--color-fd-background)] text-[var(--color-fd-foreground)] font-sans-ui selection:bg-[var(--mds-color-brand-primary)] selection:text-[var(--color-fd-primary-foreground)]">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-[56px] pt-6 sm:pt-[34px]">
        {/* Top strip: magazine issue line, left aligned */}
        <header className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b border-[var(--color-fd-border)] pb-[11px]">
          <Link href="/" className="inline-flex items-center gap-2.5 min-h-11 sm:min-h-10 pt-1 no-underline group">
            <MindulleLogo size={20} aria-hidden="true" className="shrink-0 text-fd-foreground" />
            <span className="font-mono text-xs-tight tracking-wider text-[var(--mds-color-brand-primary)] font-semibold">
              ED. 05
            </span>
            <span className="text-xs-tight tracking-wide text-[var(--mds-color-text-secondary)] group-hover:text-[var(--color-fd-foreground)] transition-colors">
              Mindulle Specimen · v0.2.0 · Dec 2026
            </span>
          </Link>

          <nav aria-label="Primary periodical navigation" className="flex flex-wrap items-center gap-1 sm:gap-3 text-xs-tight">
            {NAV_ITEMS.map((item) => {
              const isActive = item.key === active;
              return (
                <Link
                  key={item.key}
                  href={item.href}
                  aria-current={isActive ? 'page' : undefined}
                  className={
                    isActive
                      ? 'inline-flex items-center justify-center min-h-11 sm:min-h-10 min-w-11 sm:min-w-0 px-2 font-semibold text-[var(--color-fd-foreground)] no-underline'
                      : 'inline-flex items-center justify-center min-h-11 sm:min-h-10 min-w-11 sm:min-w-0 px-2 text-[var(--mds-color-text-secondary)] hover:text-[var(--color-fd-foreground)] no-underline transition-colors'
                  }
                >
                  {item.label}
                </Link>
              );
            })}
            <span className="text-[var(--color-fd-border)] px-1" aria-hidden="true">
              |
            </span>
            <NightEditionToggle />
          </nav>
        </header>

        <main>{children}</main>

        {/* Colophon + 2-part Folio */}
        <footer
          id="colophon"
          className="mt-9 border-t-2 border-[var(--color-fd-foreground)] pt-[22px]"
        >
          <div className="grid grid-cols-1 md:grid-cols-[1.3fr_1fr_1fr] gap-8 md:gap-9 pb-4">
            <div>
              <h4 className="font-mono text-xs-tight tracking-label uppercase text-[var(--color-fd-muted-foreground)] mb-2 font-semibold">
                Colophon
              </h4>
              <p className="text-xs-tight leading-[1.65] text-[var(--mds-color-text-secondary)] m-0 break-keep">
                Cormorant Garamond · Noto Serif KR · Pretendard · 6px baseline. Tokens published as
                W3C DTCG. React 19, TypeScript, CSS custom properties.
              </p>
            </div>
            <div>
              <h4 className="font-mono text-xs-tight tracking-label uppercase text-[var(--color-fd-muted-foreground)] mb-2 font-semibold">
                Correspondence
              </h4>
              <p className="text-xs-tight leading-[1.65] text-[var(--mds-color-text-secondary)] m-0 break-keep">
                결정과 번복은 공개 기록에 남는다. 전체 이력은 아래에서 확인할 수 있다.
              </p>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-1 text-xs-tight">
                <Link
                  href="/errata"
                  className="inline-flex items-center min-h-11 sm:min-h-10 whitespace-nowrap text-[var(--color-fd-foreground)] underline underline-offset-4 hover:text-[var(--mds-color-brand-primary)] transition-colors"
                >
                  정오표(Errata)
                </Link>
                <Link
                  href="/docs/portfolio"
                  className="inline-flex items-center min-h-11 sm:min-h-10 whitespace-nowrap text-[var(--color-fd-foreground)] underline underline-offset-4 hover:text-[var(--mds-color-brand-primary)] transition-colors"
                >
                  케이스 스터디
                </Link>
              </div>
            </div>
            <div>
              <h4 className="font-mono text-xs-tight tracking-label uppercase text-[var(--color-fd-muted-foreground)] mb-2 font-semibold">
                Next edition
              </h4>
              <p className="text-xs-tight leading-[1.65] text-[var(--mds-color-text-secondary)] m-0 break-keep">
                Edition 06 — 폼, 검증, 그리고 빨간 별표의 비용.
              </p>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-1 text-xs-tight">
                <Link
                  href="/docs"
                  className="inline-flex items-center min-h-11 sm:min-h-10 whitespace-nowrap text-[var(--color-fd-foreground)] underline underline-offset-4 hover:text-[var(--mds-color-brand-primary)] transition-colors"
                >
                  실무 레퍼런스
                </Link>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap justify-between items-center gap-x-4 gap-y-2 font-mono text-xs-tight tracking-wider text-[var(--color-fd-muted-foreground)] pb-4">
            <span>MINDULLE SPECIMEN — ED. 05</span>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="https://atelier.sonagi.space"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center min-h-11 sm:min-h-10 text-fd-muted-foreground hover:text-brand-primary underline underline-offset-4 transition-colors"
              >
                atelier.sonagi.space
              </a>
              <span aria-hidden="true">·</span>
              <a
                href="https://blog.sonagi.space"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center min-h-11 sm:min-h-10 text-fd-muted-foreground hover:text-brand-primary underline underline-offset-4 transition-colors"
              >
                blog.sonagi.space
              </a>
              <span aria-hidden="true">·</span>
              <a
                href="https://check.sonagi.space"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center min-h-11 sm:min-h-10 text-fd-muted-foreground hover:text-brand-primary underline underline-offset-4 transition-colors"
              >
                check.sonagi.space
              </a>
              <span aria-hidden="true">·</span>
              <a
                href="https://code.sonagi.space"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center min-h-11 sm:min-h-10 text-fd-muted-foreground hover:text-brand-primary underline underline-offset-4 transition-colors"
              >
                code.sonagi.space
              </a>
            </div>
            <span>DESIGN.SONAGI.SPACE</span>
          </div>
        </footer>
      </div>
    </div>
  );
}
