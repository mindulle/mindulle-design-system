'use client';

import React, { useState } from 'react';
import { MdsSearchIcon } from '@mindulle/icons';
import { useLanguage } from '@/lib/i18n/context';
import { ERRATA_COPY } from '@/lib/i18n/dictionary';

type CompareKey = 'shadow' | 'emoji' | 'accent';

interface CompareRule {
  key: CompareKey;
  index: string;
  title: string;
  dontLabel: string;
  doLabel: string;
}

const RULES: CompareRule[] = [
  {
    key: 'shadow',
    index: '01',
    title: 'Drop Shadow vs 2px Flat Depth',
    dontLabel: 'Drop Shadow',
    doLabel: '2px Flat Depth',
  },
  {
    key: 'emoji',
    index: '02',
    title: 'Color Emoji vs 2px Monochrome Mds*Icon',
    dontLabel: 'Color Emoji',
    doLabel: '2px Monochrome',
  },
  {
    key: 'accent',
    index: '03',
    title: '15%+ Accent Flood vs 85:15 Restraint',
    dontLabel: '15%+ Accent Flood',
    doLabel: '85:15 Restraint',
  },
];

export function ErrataComparator() {
  const { lang } = useLanguage();
  const copy = ERRATA_COPY[lang].comparator;
  const [states, setStates] = useState<Record<CompareKey, boolean>>({
    shadow: false,
    emoji: false,
    accent: false,
  });

  const toggle = (key: CompareKey) => {
    setStates((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <section
      data-errata-comparator=""
      aria-labelledby="errata-comparator-heading"
      className="mds-errata-comparator mds-blueprint-grid relative overflow-hidden rounded-sm border-2 border-fd-border bg-fd-background p-4 text-left sm:p-5"
    >
      <div className="relative z-10 mb-4 flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <span className="block font-mono text-xs-tight font-semibold uppercase tracking-label text-brand-primary mb-1">
            Interactive Comparator · Don&apos;t ↔ Do
          </span>
          <h2
            id="errata-comparator-heading"
            className="font-cinematic text-2xl font-normal leading-tight tracking-tight text-fd-foreground m-0 break-keep"
          >
            {copy.heading}
          </h2>
        </div>
        <span className="font-mono text-xs-tight text-fd-muted-foreground">
          280ms · 85% tension
        </span>
      </div>

      <div className="relative z-10 grid grid-cols-1 gap-4 md:grid-cols-3">
        {RULES.map((rule) => {
          const isDo = states[rule.key];
          const stateLabel = isDo ? `DO · ${rule.doLabel}` : `DON'T · ${rule.dontLabel}`;
          return (
            <button
              key={rule.key}
              type="button"
              role="switch"
              aria-checked={isDo}
              aria-label={copy.buttonAria(rule.title, stateLabel)}
              data-errata-compare={rule.key}
              data-compare-state={isDo ? 'do' : 'dont'}
              onClick={() => toggle(rule.key)}
              className="mds-errata-compare mds-focus-ring relative flex flex-col gap-3 rounded-sm border-2 bg-fd-card p-4 text-left text-fd-foreground cursor-pointer"
            >
              <span className="flex items-start justify-between gap-2">
                <span className="font-mono text-xs-tight font-semibold uppercase tracking-label text-brand-primary">
                  {rule.index} · {rule.title}
                </span>
                <span aria-hidden="true" className="mds-errata-compare__switch shrink-0">
                  <span className="mds-errata-compare__thumb" />
                </span>
              </span>

              <span
                aria-hidden="true"
                className="mds-errata-compare__stage flex min-h-36 flex-1 flex-col items-center justify-center gap-2 rounded-sm border-2 border-fd-border bg-fd-muted p-4"
              >
                {rule.key === 'shadow' ? (
                  <>
                    <span className="mds-errata-shadow-card">2px</span>
                    <span className="mds-errata-stage-caption">
                      {isDo ? copy.shadowDo : copy.shadowDont}
                    </span>
                  </>
                ) : null}

                {rule.key === 'emoji' ? (
                  <>
                    <span className="mds-errata-icon-stack">
                      <span className="mds-errata-emoji" aria-hidden="true">
                        🔍
                      </span>
                      <span className="mds-errata-mono-icon">
                        <MdsSearchIcon size={34} strokeWidth={2} aria-hidden="true" />
                      </span>
                    </span>
                    <span className="mds-errata-stage-caption">
                      {isDo ? copy.emojiDo : copy.emojiDont}
                    </span>
                  </>
                ) : null}

                {rule.key === 'accent' ? (
                  <>
                    <span className="mds-errata-accent-demo">
                      <span className="mds-errata-accent-fill" />
                    </span>
                    <span className="mds-errata-stage-caption">
                      {isDo ? copy.accentDo : copy.accentDont}
                    </span>
                  </>
                ) : null}
              </span>

              <span className="flex items-center justify-between gap-2 font-mono text-xs-tight font-semibold uppercase tracking-wider">
                <span data-errata-compare-label="">{stateLabel}</span>
                <span className="mds-errata-compare__hint" aria-hidden="true">
                  ↔
                </span>
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
