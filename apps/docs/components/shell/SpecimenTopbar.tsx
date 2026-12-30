import React from 'react';
import Link from 'next/link';
import { BrandMark } from '@/components/shell/BrandMark';
import { TopbarPillToggle } from '@/components/shell/TopbarPillToggle';
import { DayNightToggle } from '@/components/shell/DayNightToggle';
import { LanguageToggle } from '@/components/shell/LanguageToggle';

export function SpecimenTopbar({ active }: { active: 'specimen' | 'docs' }) {
  return (
    <header
      data-specimen-topbar=""
      className="mds-topbar sticky top-0 z-20 w-full border-b-2 border-fd-border bg-fd-background md:h-16"
    >
      <div className="relative mx-auto flex max-w-page flex-wrap items-center justify-between gap-x-2 gap-y-3 px-4 py-3 sm:gap-3 sm:px-8 md:h-full md:flex-nowrap md:py-0 lg:px-14">
        <Link
          href="/"
          aria-label="Mindulle Specimen home"
          className="mds-focus-ring order-1 inline-flex min-h-11 items-center justify-self-start no-underline md:min-h-10"
        >
          <BrandMark />
        </Link>

        <div className="order-3 flex w-full justify-center md:order-2 md:absolute md:left-1/2 md:top-1/2 md:w-auto md:-translate-x-1/2 md:-translate-y-1/2">
          <TopbarPillToggle active={active} />
        </div>

        <div className="order-2 flex items-center gap-2 md:order-3">
          <LanguageToggle />
          <DayNightToggle />
        </div>
      </div>
    </header>
  );
}
