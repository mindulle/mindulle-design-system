import React from 'react';
import Link from 'next/link';
import { SpecimenShell } from '@/components/specimen/SpecimenShell';
import { SpecimenBento } from '@/components/specimen/SpecimenBento';
import { SingleSeedMark } from '@/components/specimen/SingleSeedMark';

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
            세 개의 조형 법칙, 22개의 컴포넌트, 293개의 토큰을 직접 만지고 체험하는 표본집.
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
          <div className="relative flex aspect-square w-56 items-center justify-center rounded-sm border-2 border-fd-border bg-fd-background sm:w-64">
            <span
              aria-hidden="true"
              className="absolute top-2 left-2 h-4 w-4 border-t-2 border-l-2 border-brand-primary"
            />
            <span
              aria-hidden="true"
              className="absolute top-2 right-2 h-4 w-4 border-t-2 border-r-2 border-brand-primary"
            />
            <span
              aria-hidden="true"
              className="absolute bottom-2 left-2 h-4 w-4 border-b-2 border-l-2 border-brand-primary"
            />
            <span
              aria-hidden="true"
              className="absolute bottom-2 right-2 h-4 w-4 border-b-2 border-r-2 border-brand-primary"
            />
            <SingleSeedMark className="h-36 w-36 text-fd-foreground sm:h-44 sm:w-44" />
            <span className="absolute bottom-3 left-3 right-3 text-center font-mono text-xs-tight uppercase tracking-wider text-fd-muted-foreground">
              The Single Seed · Option 01
            </span>
          </div>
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
              만지면 드러나는 여덟 개의 표본
            </h2>
          </div>
          <span className="font-mono text-xs-tight uppercase tracking-wider text-fd-muted-foreground">
            4 × 2 · hover / focus / click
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
            여섯 편의 조형 법칙 에세이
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
            22종 라이브 컴포넌트 도판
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
            결정과 번복의 공개 기록
          </span>
        </Link>
      </nav>
    </SpecimenShell>
  );
}
