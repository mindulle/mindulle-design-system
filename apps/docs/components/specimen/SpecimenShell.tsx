import React from 'react';
import Link from 'next/link';
import { MindulleLogo } from '@mindulle/ui';
import { SpecimenTopbar } from '@/components/shell/SpecimenTopbar';
import { Localized } from '@/components/i18n/LocalizedText';
import { CHROME_COPY } from '@/lib/i18n/dictionary';

export type SpecimenSection = 'specimen' | 'rules' | 'plates' | 'errata' | 'docs';

interface SpecimenShellProps {
  active?: SpecimenSection;
  children: React.ReactNode;
}

export function SpecimenShell({ active = 'specimen', children }: SpecimenShellProps) {
  const pillActive = active === 'docs' ? 'docs' : 'specimen';

  return (
    <div className="min-h-screen bg-fd-background text-fd-foreground font-sans-ui selection:bg-brand-primary selection:text-text-inverse">
      <SpecimenTopbar active={pillActive} />

      <div className="max-w-page mx-auto px-5 sm:px-8 lg:px-14 pt-6 sm:pt-8">
        <main>{children}</main>

        <footer id="colophon" className="mt-12 border-t-2 border-fd-foreground pt-6">
          <div className="grid grid-cols-1 gap-8 pb-5 md:grid-cols-[1.3fr_1fr_1fr] md:gap-9">
            <div>
              <h4 className="font-mono text-xs-tight tracking-label uppercase text-fd-muted-foreground mb-2 font-semibold">
                Colophon
              </h4>
              <p className="text-xs-tight leading-relaxed text-text-secondary m-0 break-keep">
                Cormorant Garamond · Noto Serif KR · Pretendard · 6px baseline. Tokens published as
                W3C DTCG. React 19, TypeScript, CSS custom properties.
              </p>
            </div>
            <div>
              <h4 className="font-mono text-xs-tight tracking-label uppercase text-fd-muted-foreground mb-2 font-semibold">
                Periodical Routes
              </h4>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs-tight">
                <Link
                  href="/rules"
                  className="mds-focus-ring inline-flex items-center min-h-11 sm:min-h-10 whitespace-nowrap text-fd-foreground underline underline-offset-4 hover:text-brand-primary transition-colors"
                >
                  Rules
                </Link>
                <Link
                  href="/plates"
                  className="mds-focus-ring inline-flex items-center min-h-11 sm:min-h-10 whitespace-nowrap text-fd-foreground underline underline-offset-4 hover:text-brand-primary transition-colors"
                >
                  Plates
                </Link>
                <Link
                  href="/errata"
                  className="mds-focus-ring inline-flex items-center min-h-11 sm:min-h-10 whitespace-nowrap text-fd-foreground underline underline-offset-4 hover:text-brand-primary transition-colors"
                >
                  Errata
                </Link>
                <Link
                  href="/docs"
                  className="mds-focus-ring inline-flex items-center min-h-11 sm:min-h-10 whitespace-nowrap text-fd-foreground underline underline-offset-4 hover:text-brand-primary transition-colors"
                >
                  Docs
                </Link>
              </div>
            </div>
            <div>
              <h4 className="font-mono text-xs-tight tracking-label uppercase text-fd-muted-foreground mb-2 font-semibold">
                Next edition
              </h4>
              <p className="text-xs-tight leading-relaxed text-text-secondary m-0 break-keep">
                <Localized
                  ko={CHROME_COPY.ko.footerNextEdition}
                  en={CHROME_COPY.en.footerNextEdition}
                />
              </p>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-1 text-xs-tight">
                <Link
                  href="/docs/portfolio"
                  className="mds-focus-ring inline-flex items-center min-h-11 sm:min-h-10 whitespace-nowrap text-fd-foreground underline underline-offset-4 hover:text-brand-primary transition-colors"
                >
                  <Localized
                    ko={CHROME_COPY.ko.footerCaseStudies}
                    en={CHROME_COPY.en.footerCaseStudies}
                  />
                </Link>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap justify-between items-center gap-x-4 gap-y-2 font-mono text-xs-tight tracking-wider text-fd-muted-foreground pb-4">
            <span className="inline-flex items-center gap-2">
              <MindulleLogo size={14} aria-hidden="true" />
              MINDULLE SPECIMEN — ED. 06
            </span>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="https://atelier.sonagi.space"
                target="_blank"
                rel="noopener noreferrer"
                className="mds-focus-ring inline-flex items-center min-h-11 sm:min-h-10 text-fd-muted-foreground hover:text-brand-primary underline underline-offset-4 transition-colors"
              >
                atelier.sonagi.space
              </a>
              <span aria-hidden="true">·</span>
              <a
                href="https://blog.sonagi.space"
                target="_blank"
                rel="noopener noreferrer"
                className="mds-focus-ring inline-flex items-center min-h-11 sm:min-h-10 text-fd-muted-foreground hover:text-brand-primary underline underline-offset-4 transition-colors"
              >
                blog.sonagi.space
              </a>
              <span aria-hidden="true">·</span>
              <a
                href="https://check.sonagi.space"
                target="_blank"
                rel="noopener noreferrer"
                className="mds-focus-ring inline-flex items-center min-h-11 sm:min-h-10 text-fd-muted-foreground hover:text-brand-primary underline underline-offset-4 transition-colors"
              >
                check.sonagi.space
              </a>
              <span aria-hidden="true">·</span>
              <a
                href="https://draw.sonagi.space"
                target="_blank"
                rel="noopener noreferrer"
                className="mds-focus-ring inline-flex items-center min-h-11 sm:min-h-10 text-fd-muted-foreground hover:text-brand-primary underline underline-offset-4 transition-colors"
              >
                draw.sonagi.space
              </a>
            </div>
            <span>DESIGN.SONAGI.SPACE</span>
          </div>
        </footer>
      </div>
    </div>
  );
}
