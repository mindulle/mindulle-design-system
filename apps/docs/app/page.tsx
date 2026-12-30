import React from 'react';
import Link from 'next/link';
import { SpecimenShell } from '@/components/specimen/SpecimenShell';
import { SpecimenBento } from '@/components/specimen/SpecimenBento';
import { LivingSeed } from '@/components/specimen/LivingSeed';
import { Localized } from '@/components/i18n/LocalizedText';
import { HOME_COPY } from '@/lib/i18n/dictionary';

const SPEC_STRIP = [
  { label: 'Stem', value: '2px' },
  { label: 'Radius', value: '4px' },
  { label: 'Baseline', value: '6px' },
  { label: 'Amber', value: '85:15' },
];

export default function HomePage() {
  return (
    <SpecimenShell active="specimen">
      {/* ED. 06 editorial hero — Stripe Press restraint + NIGHT keyline blueprint */}
      <section
        aria-labelledby="specimen-hero-heading"
        className="mds-blueprint-grid relative grid grid-cols-1 items-center gap-10 border-b border-fd-border py-10 text-left sm:py-14 lg:grid-cols-4"
      >
        <div className="relative z-10 lg:col-span-3">
          <div className="font-mono text-xs-tight font-semibold uppercase tracking-display text-brand-primary mb-5">
            ED. 06 · Experiential Design System
          </div>
          <h1
            id="specimen-hero-heading"
            className="font-cinematic text-6xl font-normal leading-none tracking-tight text-fd-foreground m-0 mb-5 sm:text-7xl"
          >
            Mindulle <em className="italic text-brand-primary">Specimen</em>
          </h1>
          <p className="text-lg leading-relaxed text-text-secondary max-w-2xl m-0 mb-7 break-keep">
            <Localized ko={HOME_COPY.ko.heroSubtitle} en={HOME_COPY.en.heroSubtitle} />
          </p>
          <dl className="grid max-w-3xl grid-cols-2 border-t border-fd-border font-mono text-xs-tight sm:grid-cols-4">
            {SPEC_STRIP.map((item) => (
              <div
                key={item.label}
                className="border-b border-fd-border py-3 sm:border-b-0 sm:pr-4"
              >
                <dt className="uppercase tracking-wider text-fd-muted-foreground">{item.label}</dt>
                <dd className="m-0 mt-1 text-sm-tight font-semibold tracking-wide text-fd-foreground">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative z-10 flex items-center justify-center lg:col-span-1">
          <LivingSeed />
        </div>
      </section>

      {/* 4×2 interactive visual bento directory */}
      <section aria-labelledby="bento-heading" className="py-10 text-left">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <span className="block font-mono text-xs-tight font-semibold uppercase tracking-label text-brand-primary mb-1.5">
              Directory · 08 Interactive Panels
            </span>
            <h2
              id="bento-heading"
              className="font-cinematic text-3xl font-normal tracking-tight text-fd-foreground m-0"
            >
              <Localized ko={HOME_COPY.ko.bentoHeading} en={HOME_COPY.en.bentoHeading} />
            </h2>
          </div>
          <span className="font-mono text-xs-tight uppercase tracking-wider text-fd-muted-foreground">
            12-COL BENTO · HOVER / FOCUS / CLICK
          </span>
        </div>

        <SpecimenBento />
      </section>

      {/* Backward-compatible periodical rail */}
      <nav
        aria-label="Periodical routes"
        className="grid grid-cols-1 border-y border-fd-border sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-fd-border"
      >
        <Link
          href="/rules"
          className="mds-focus-ring block py-4 text-left no-underline text-inherit hover:bg-fd-muted transition-colors sm:px-4 first:pl-0"
        >
          <span className="block font-mono text-xs-tight font-semibold uppercase tracking-wider text-brand-primary mb-1">
            Rules
          </span>
          <span className="block text-sm-tight font-semibold text-fd-foreground">
            <Localized ko={HOME_COPY.ko.railRules} en={HOME_COPY.en.railRules} />
          </span>
        </Link>
        <Link
          href="/plates"
          className="mds-focus-ring block py-4 text-left no-underline text-inherit hover:bg-fd-muted transition-colors sm:px-4"
        >
          <span className="block font-mono text-xs-tight font-semibold uppercase tracking-wider text-brand-primary mb-1">
            Plates
          </span>
          <span className="block text-sm-tight font-semibold text-fd-foreground">
            <Localized ko={HOME_COPY.ko.railPlates} en={HOME_COPY.en.railPlates} />
          </span>
        </Link>
        <Link
          href="/errata"
          className="mds-focus-ring block py-4 text-left no-underline text-inherit hover:bg-fd-muted transition-colors sm:px-4 last:pr-0"
        >
          <span className="block font-mono text-xs-tight font-semibold uppercase tracking-wider text-brand-primary mb-1">
            Errata
          </span>
          <span className="block text-sm-tight font-semibold text-fd-foreground">
            <Localized ko={HOME_COPY.ko.railErrata} en={HOME_COPY.en.railErrata} />
          </span>
        </Link>
      </nav>
    </SpecimenShell>
  );
}
