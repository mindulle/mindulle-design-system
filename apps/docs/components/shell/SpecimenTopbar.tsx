import React from 'react';
import Link from 'next/link';
import { BrandMark } from '@/components/shell/BrandMark';
import { TopbarPillToggle } from '@/components/shell/TopbarPillToggle';
import { DayNightToggle } from '@/components/shell/DayNightToggle';

export function SpecimenTopbar({ active }: { active: 'specimen' | 'docs' }) {
  return (
    <header className="relative flex flex-wrap items-center justify-between gap-3 border-b border-fd-border pb-3.5">
      <Link
        href="/"
        aria-label="Mindulle Specimen home"
        className="mds-focus-ring order-1 inline-flex min-h-11 items-center justify-self-start no-underline sm:min-h-10"
      >
        <BrandMark />
      </Link>

      <div className="order-3 flex w-full justify-center sm:order-2 sm:absolute sm:left-1/2 sm:top-1/2 sm:w-auto sm:-translate-x-1/2 sm:-translate-y-1/2">
        <TopbarPillToggle active={active} />
      </div>

      <div className="order-2 sm:order-3">
        <DayNightToggle />
      </div>
    </header>
  );
}
