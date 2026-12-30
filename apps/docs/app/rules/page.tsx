import Link from 'next/link';
import { SpecimenShell } from '@/components/specimen/SpecimenShell';
import { LawStressLab } from '@/components/rules/LawStressLab';
import { Localized } from '@/components/i18n/LocalizedText';
import { RULES_COPY } from '@/lib/i18n/dictionary';

const ESSAYS = RULES_COPY.ko.essays;
const MEDIUM_GRAMMAR = RULES_COPY.ko.mediumGrammar;

export default function RulesPage() {
  return (
    <SpecimenShell active="rules">
      <section className="mds-blueprint-grid py-10 border-b border-[var(--color-fd-border)] text-left">
        <div className="font-mono text-xs-tight tracking-display uppercase text-[var(--mds-color-brand-primary)] mb-4">
          Edition 06 — Rules &amp; Essays
        </div>
        <h1 className="font-cinematic font-normal text-4xl sm:text-[56px] leading-[1.02] tracking-tight m-0 mb-4">
          The Rules, <em className="italic text-[var(--mds-color-brand-primary)]">Argued</em>
        </h1>
        <p className="text-[15.5px] leading-[1.75] text-[var(--mds-color-text-secondary)] max-w-[52ch] m-0 break-keep">
          <Localized
            ko={RULES_COPY.ko.introBeforeLink}
            en={RULES_COPY.en.introBeforeLink}
          />
          <Link
            href="/docs/foundations/colors"
            className="text-[var(--color-fd-foreground)] underline underline-offset-4"
          >
            /docs/foundations
          </Link>
          <Localized ko={RULES_COPY.ko.introAfterLink} en={RULES_COPY.en.introAfterLink} />
        </p>
      </section>

      <section
        aria-label="Law Stress-Test Playground"
        className="py-8 border-b border-fd-border text-left"
      >
        <LawStressLab />
      </section>

      <div className="divide-y divide-[var(--color-fd-border)]">
        {ESSAYS.map((essay, essayIdx) => {
          const essayEn = RULES_COPY.en.essays[essayIdx];
          return (
            <article
              key={essay.id}
              id={essay.id}
              className="grid grid-cols-1 lg:grid-cols-[1.6fr_0.9fr] gap-10 lg:gap-[56px] py-10 text-left"
            >
              <div>
                <div className="font-mono text-xs-tight tracking-label uppercase text-[var(--mds-color-brand-primary)] mb-3.5">
                  {essay.kicker}
                </div>
                <h2 className="font-cinematic font-normal text-3xl sm:text-[36px] leading-[1.18] tracking-tight m-0 mb-5 break-keep">
                  <Localized ko={essay.title} en={essayEn.title} />
                </h2>
                <p className="text-[16px] leading-[1.75] text-[var(--color-fd-foreground)] max-w-[46ch] m-0 mb-4 font-medium break-keep">
                  <Localized ko={essay.lead} en={essayEn.lead} />
                </p>
                <div className="text-sm-tight leading-[1.8] text-[var(--mds-color-text-secondary)] max-w-[48ch] space-y-3 break-keep [hyphens:none]">
                  {essay.paragraphs.map((p, idx) => (
                    <p key={idx} className="m-0">
                      <Localized ko={p} en={essayEn.paragraphs[idx]} />
                    </p>
                  ))}
                </div>
              </div>

              <aside className="border-t lg:border-t-0 lg:border-l border-[var(--color-fd-border)] pt-6 lg:pt-0 lg:pl-6">
                <div className="font-mono text-xs-tight tracking-label uppercase text-[var(--color-fd-muted-foreground)] mb-3">
                  Specification
                </div>
                <dl className="m-0">
                  {essay.specs.map((spec) => (
                    <div key={spec.k} className="mb-3.5">
                      <dt className="text-xs-tight text-[var(--color-fd-muted-foreground)] mb-[2px]">
                        {spec.k}
                      </dt>
                      <dd className="m-0 font-mono text-sm-tight text-[var(--color-fd-foreground)]">
                        {spec.v}
                      </dd>
                    </div>
                  ))}
                </dl>
              </aside>
            </article>
          );
        })}
      </div>

      {/* 4-Medium Visual & Motion Grammar Matrix */}
      <section
        id="four-medium-grammar"
        aria-labelledby="four-medium-heading"
        className="py-10 border-t border-fd-border text-left"
      >
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-6">
          <div>
            <div className="font-mono text-xs-tight tracking-label uppercase text-brand-primary mb-2">
              4-Medium Visual &amp; Motion Grammar · ED. 06
            </div>
            <h2
              id="four-medium-heading"
              className="font-cinematic font-normal text-3xl leading-tight tracking-tight m-0 break-keep text-fd-foreground"
            >
              <Localized ko={RULES_COPY.ko.grammarHeading} en={RULES_COPY.en.grammarHeading} />
            </h2>
          </div>
          <Link
            href="/docs/foundations/motion"
            className="inline-flex items-center min-h-11 sm:min-h-10 font-mono text-xs-tight tracking-wider uppercase text-brand-primary underline underline-offset-4 hover:text-fd-foreground transition-colors"
          >
            Motion Foundation Spec →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {MEDIUM_GRAMMAR.map((row, rowIdx) => {
            const rowEn = RULES_COPY.en.mediumGrammar[rowIdx];
            return (
              <div
                key={row.medium}
                className="rounded-sm border-2 border-fd-border bg-fd-background p-5 flex flex-col gap-3"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-fd-border pb-2.5">
                  <h3 className="font-mono text-sm-tight font-semibold text-brand-primary m-0">
                    {row.medium}
                  </h3>
                  <span className="font-mono text-xs-tight text-fd-muted-foreground">
                    <Localized ko={row.surfaces} en={rowEn.surfaces} />
                  </span>
                </div>
                <dl className="m-0 space-y-2.5 text-sm-tight">
                  <div>
                    <dt className="font-mono text-xs-tight uppercase tracking-wider text-fd-muted-foreground mb-0.5">
                      Timing &amp; Easing
                    </dt>
                    <dd className="m-0 font-mono text-xs-tight text-fd-foreground break-keep">
                      <Localized ko={row.timing} en={rowEn.timing} />
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-xs-tight uppercase tracking-wider text-fd-muted-foreground mb-0.5">
                      Allowed Ornament
                    </dt>
                    <dd className="m-0 text-xs-tight leading-relaxed text-text-secondary break-keep">
                      <Localized ko={row.ornament} en={rowEn.ornament} />
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-xs-tight uppercase tracking-wider text-fd-muted-foreground mb-0.5">
                      Strict Boundary (Forbidden)
                    </dt>
                    <dd className="m-0 text-xs-tight leading-relaxed text-text-secondary break-keep">
                      <Localized ko={row.forbidden} en={rowEn.forbidden} />
                    </dd>
                  </div>
                </dl>
              </div>
            );
          })}
        </div>
      </section>
    </SpecimenShell>
  );
}
