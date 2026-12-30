import Link from 'next/link';
import { SpecimenShell } from '@/components/specimen/SpecimenShell';
import { ErrataComparator } from '@/components/errata/ErrataComparator';
import { Localized } from '@/components/i18n/LocalizedText';
import { ERRATA_COPY } from '@/lib/i18n/dictionary';

const DECISIONS = ERRATA_COPY.ko.decisions;

export default function ErrataPage() {
  return (
    <SpecimenShell active="errata">
      <section className="mds-blueprint-grid py-10 border-b border-[var(--color-fd-border)] text-left">
        <div className="font-mono text-xs-tight tracking-display uppercase text-[var(--mds-color-brand-primary)] mb-4">
          Edition 06 — Errata &amp; Decisions
        </div>
        <h1 className="font-cinematic font-normal text-4xl sm:text-[56px] leading-[1.02] tracking-tight m-0 mb-4">
          Errata <em className="italic text-[var(--mds-color-brand-primary)]">Ledger</em>
        </h1>
        <p className="text-[15.5px] leading-[1.75] text-[var(--mds-color-text-secondary)] max-w-[54ch] m-0 break-keep">
          <Localized
            ko={ERRATA_COPY.ko.introBeforeLink}
            en={ERRATA_COPY.en.introBeforeLink}
          />
          <Link
            href="/docs/portfolio/visual-qa"
            className="text-[var(--color-fd-foreground)] underline underline-offset-4"
          >
            Visual QA
          </Link>
          <Localized ko={ERRATA_COPY.ko.introAfterLink} en={ERRATA_COPY.en.introAfterLink} />
        </p>
      </section>

      <section
        aria-label="Don't ↔ Do Live Specimen Comparator"
        className="py-8 border-b border-fd-border text-left"
      >
        <ErrataComparator />
      </section>

      <section className="py-6 text-left">
        <div className="divide-y divide-[var(--color-fd-border)] border-b border-[var(--color-fd-border)]">
          {DECISIONS.map((d, idx) => {
            const dEn = ERRATA_COPY.en.decisions[idx];
            return (
              <article
                key={d.id}
                className="py-5 grid grid-cols-1 md:grid-cols-[160px_1fr] gap-2 md:gap-8 items-baseline"
              >
                <div className="font-mono text-xs-tight text-[var(--color-fd-muted-foreground)]">
                  <span className="text-[var(--mds-color-brand-primary)] font-semibold">
                    ADR-{d.id}
                  </span>{' '}
                  · {d.date} · {d.status}
                </div>
                <div>
                  <h2 className="text-[15px] font-semibold text-[var(--color-fd-foreground)] m-0 mb-1.5 break-keep">
                    <Localized ko={d.title} en={dEn.title} />
                  </h2>
                  <p className="text-sm-tight leading-[1.72] text-[var(--mds-color-text-secondary)] m-0 break-keep">
                    <Localized ko={d.summary} en={dEn.summary} />
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </SpecimenShell>
  );
}
