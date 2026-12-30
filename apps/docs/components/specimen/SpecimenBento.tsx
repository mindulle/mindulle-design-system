'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { Badge, Button, Input } from '@mindulle/ui';
import {
  MdsAddIcon,
  MdsArrowRightIcon,
  MdsCheckIcon,
  MdsCloseIcon,
  MdsDocumentIcon,
  MdsHomeIcon,
  MdsMenuIcon,
  MdsSearchIcon,
  MdsUserIcon,
  MdsCheckCircleIcon,
  MdsAlertTriangleIcon,
  MdsXCircleIcon,
  MdsInfoIcon,
  MdsLayersIcon,
  MdsImageIcon,
  MdsShapesIcon,
  MdsPaletteIcon,
  MdsBookmarkIcon,
  MdsLinkIcon,
  MdsFilterIcon,
  MdsCopyIcon,
  MdsTrashIcon,
  MdsDownloadIcon,
  MdsUploadIcon,
  MdsExternalLinkIcon,
} from '@mindulle/icons';
import { copyTextToClipboard } from '@/lib/clipboard';
import { useLanguage } from '@/lib/i18n/context';
import { BENTO_COPY } from '@/lib/i18n/dictionary';

const ICON_LIST: { name: string; Icon: React.ElementType }[] = [
  { name: 'MdsAddIcon', Icon: MdsAddIcon },
  { name: 'MdsArrowRightIcon', Icon: MdsArrowRightIcon },
  { name: 'MdsCheckIcon', Icon: MdsCheckIcon },
  { name: 'MdsCloseIcon', Icon: MdsCloseIcon },
  { name: 'MdsDocumentIcon', Icon: MdsDocumentIcon },
  { name: 'MdsHomeIcon', Icon: MdsHomeIcon },
  { name: 'MdsMenuIcon', Icon: MdsMenuIcon },
  { name: 'MdsSearchIcon', Icon: MdsSearchIcon },
  { name: 'MdsUserIcon', Icon: MdsUserIcon },
  { name: 'MdsCheckCircleIcon', Icon: MdsCheckCircleIcon },
  { name: 'MdsAlertTriangleIcon', Icon: MdsAlertTriangleIcon },
  { name: 'MdsXCircleIcon', Icon: MdsXCircleIcon },
  { name: 'MdsInfoIcon', Icon: MdsInfoIcon },
  { name: 'MdsLayersIcon', Icon: MdsLayersIcon },
  { name: 'MdsImageIcon', Icon: MdsImageIcon },
  { name: 'MdsShapesIcon', Icon: MdsShapesIcon },
  { name: 'MdsPaletteIcon', Icon: MdsPaletteIcon },
  { name: 'MdsBookmarkIcon', Icon: MdsBookmarkIcon },
  { name: 'MdsLinkIcon', Icon: MdsLinkIcon },
  { name: 'MdsFilterIcon', Icon: MdsFilterIcon },
  { name: 'MdsCopyIcon', Icon: MdsCopyIcon },
  { name: 'MdsTrashIcon', Icon: MdsTrashIcon },
  { name: 'MdsDownloadIcon', Icon: MdsDownloadIcon },
  { name: 'MdsUploadIcon', Icon: MdsUploadIcon },
  { name: 'MdsExternalLinkIcon', Icon: MdsExternalLinkIcon },
];

const TYPE_FAMILIES = [
  { key: 'serif', label: 'Editorial Serif', className: 'font-cinematic' },
  { key: 'sans', label: 'UI Sans', className: 'font-sans-ui' },
  { key: 'mono', label: 'Technical Mono', className: 'font-mono' },
] as const;

/** Public ecosystem surfaces only — internal lab subdomains are never exposed. */
const SURFACES = [
  {
    name: 'design',
    domain: 'design.sonagi.space',
    namespace: '--mds-*',
    href: 'https://design.sonagi.space',
  },
  {
    name: 'atelier',
    domain: 'atelier.sonagi.space',
    namespace: '--mds-*',
    href: 'https://atelier.sonagi.space',
  },
  {
    name: 'blog',
    domain: 'blog.sonagi.space',
    namespace: '--sng-*',
    href: 'https://blog.sonagi.space',
  },
  {
    name: 'check',
    domain: 'check.sonagi.space',
    namespace: '--mds-*',
    href: 'https://check.sonagi.space',
  },
  {
    name: 'draw',
    domain: 'draw.sonagi.space',
    namespace: '--mds-*',
    href: 'https://draw.sonagi.space',
  },
  {
    name: 'demo',
    domain: 'demo.sonagi.space',
    namespace: '--mds-*',
    href: 'https://demo.sonagi.space',
  },
] as const;

const COLOR_TOKEN_SNIPPETS = {
  day: '--mds-color-background-base: #FBF9F5;\n--mds-color-brand-primary: #9e5a03;',
  night: '--mds-color-background-base: #111318;\n--mds-color-brand-primary: #EAB308;',
} as const;

type CopyStatus = 'idle' | 'success' | 'error';

function useCopyFeedback(errorLabel: string) {
  const [feedback, setFeedback] = useState<{ status: CopyStatus; label: string }>({
    status: 'idle',
    label: '',
  });
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  const copy = async (text: string, successLabel: string) => {
    const ok = await copyTextToClipboard(text);
    setFeedback(
      ok ? { status: 'success', label: successLabel } : { status: 'error', label: errorLabel }
    );
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setFeedback({ status: 'idle', label: '' }), ok ? 1800 : 2400);
  };

  return { feedback, copy };
}

const TILE =
  'group relative flex flex-col overflow-hidden rounded-sm border-2 p-5 text-left transition-colors';
const KICKER = 'font-mono text-xs-tight font-semibold uppercase tracking-label';
const FOOTER_LINK =
  'mds-focus-ring inline-flex items-center min-h-10 font-mono text-xs-tight font-semibold uppercase tracking-wider text-brand-primary hover:text-fd-foreground transition-colors';
const INHERIT_LINK =
  'mds-focus-ring inline-flex items-center min-h-10 font-mono text-xs-tight font-semibold uppercase tracking-wider underline underline-offset-4 text-current transition-opacity hover:opacity-100';

function TileHeader({
  index,
  name,
  value,
  inherit = false,
}: {
  index: string;
  name: string;
  value: string;
  inherit?: boolean;
}) {
  return (
    <div className="relative z-10 flex items-baseline justify-between gap-2">
      <span className={`${KICKER} ${inherit ? 'text-current' : 'text-brand-primary'}`}>
        {index} · {name}
      </span>
      <span
        className={`mds-tile-reveal inline-block font-mono text-sm-tight font-semibold tracking-wide ${
          inherit ? 'text-current' : 'text-brand-primary'
        }`}
      >
        {value}
      </span>
    </div>
  );
}

export function SpecimenBento() {
  const { lang } = useLanguage();
  const copy = BENTO_COPY[lang];

  // 01 Laws: interaction parity for keyboard/touch as well as hover/focus.
  const [lawsDrawn, setLawsDrawn] = useState(false);

  // 02 Color
  const [colorNight, setColorNight] = useState(false);
  const colorFeedback = useCopyFeedback(copy.copyFailed);
  const colorCopyLabel =
    colorFeedback.feedback.status === 'success'
      ? 'Copied'
      : colorFeedback.feedback.status === 'error'
        ? copy.copyFailed
        : 'Copy token';

  // 03 Type — explicit click/keyboard only; no onMouseEnter mutation.
  const [typeIndex, setTypeIndex] = useState(0);
  const [typeRevealed, setTypeRevealed] = useState(false);
  const type = TYPE_FAMILIES[typeIndex];
  const nextType = TYPE_FAMILIES[(typeIndex + 1) % TYPE_FAMILIES.length];
  const cycleType = () => {
    setTypeIndex((i) => (i + 1) % TYPE_FAMILIES.length);
    setTypeRevealed(true);
  };

  // 04 Icons
  const iconFeedback = useCopyFeedback(copy.copyFailed);

  // 05 Motion
  const [motionMode, setMotionMode] = useState<'85' | 'linear'>('85');
  const [launchKey, setLaunchKey] = useState(0);
  const launchMotion = () => setLaunchKey((k) => k + 1);

  // 06 UI Studio
  const [customInput, setCustomInput] = useState<string | null>(null);
  const inputValue = customInput ?? copy.uiInputDefault;
  const [actionCount, setActionCount] = useState(0);

  // 07 Errata
  const [errataHovered, setErrataHovered] = useState(false);
  const [errataPinned, setErrataPinned] = useState(false);
  const errataCorrected = errataHovered || errataPinned;

  // 08 Surfaces (public six)
  const [activeSurface, setActiveSurface] = useState<string>(SURFACES[0].name);
  const surface = SURFACES.find((item) => item.name === activeSurface) ?? SURFACES[0];

  return (
    <section
      aria-label="Mindulle Specimen interactive bento directory"
      data-bento-grid=""
      className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12"
    >
      {/* 05 · MOTION — wide dark ink hero tile (row 1: 6 cols) */}
      <div
        data-bento-tile="motion"
        className="mds-night-surface group relative flex min-h-80 flex-col justify-between gap-4 overflow-hidden rounded-sm border-2 p-5 text-left sm:col-span-1 lg:col-span-6"
      >
        <TileHeader index="05" name="Motion" value="85%" />

        <button
          type="button"
          aria-label={copy.motionLaunchLabel}
          data-motion-mode={motionMode}
          data-motion-launch={launchKey}
          onClick={launchMotion}
          onMouseEnter={launchMotion}
          className="mds-focus-ring relative flex flex-1 flex-col justify-center border-0 bg-transparent p-0 text-left cursor-pointer"
        >
          <div className="relative flex flex-1 items-center justify-center">
            <svg
              viewBox="0 0 520 180"
              className="h-44 w-full"
              role="img"
              aria-label="85% tension cubic-bezier curve versus linear easing"
            >
              <line
                x1="24"
                y1="150"
                x2="496"
                y2="150"
                stroke="currentColor"
                strokeOpacity="0.22"
                strokeWidth="1"
              />
              <line
                x1="24"
                y1="92"
                x2="496"
                y2="92"
                stroke="currentColor"
                strokeOpacity="0.14"
                strokeWidth="1"
                strokeDasharray="3 4"
              />
              <line
                x1="24"
                y1="34"
                x2="496"
                y2="34"
                stroke="currentColor"
                strokeOpacity="0.22"
                strokeWidth="1"
              />
              <line
                x1="24"
                y1="34"
                x2="24"
                y2="150"
                stroke="currentColor"
                strokeOpacity="0.22"
                strokeWidth="1"
              />
              <line
                x1="496"
                y1="34"
                x2="496"
                y2="150"
                stroke="currentColor"
                strokeOpacity="0.22"
                strokeWidth="1"
              />
              <path
                d="M 24 150 L 496 34"
                fill="none"
                stroke="currentColor"
                strokeOpacity={motionMode === 'linear' ? 0.9 : 0.28}
                strokeWidth="1"
                strokeDasharray="5 5"
              />
              <path
                d="M 24 150 C 160 150 300 34 496 34"
                fill="none"
                stroke="var(--mds-color-brand-primary)"
                strokeOpacity={motionMode === '85' ? 1 : 0.4}
                strokeWidth="2"
              />
              <circle
                key={`${launchKey}-${motionMode}`}
                cx="0"
                cy="0"
                r="6"
                fill="var(--mds-color-brand-primary)"
                className={`mds-motion-dot ${
                  launchKey > 0
                    ? `mds-motion-dot--run ${motionMode === 'linear' ? 'mds-motion-dot--linear' : ''}`
                    : ''
                }`}
              />
            </svg>
          </div>
          <span className="mds-tile-reveal mt-1 block font-mono text-xs-tight tracking-wide text-night-ink">
            Click or hover to launch · {motionMode === '85' ? '85% tension' : 'linear'} · 280ms
          </span>
        </button>

        <div className="mds-tile-reveal flex flex-wrap items-center justify-between gap-2">
          <div
            className="inline-flex items-center gap-1 rounded-sm border-2 border-night-amber p-1"
            role="group"
            aria-label={copy.motionCompareGroupLabel}
          >
            <button
              type="button"
              aria-pressed={motionMode === '85'}
              data-motion-compare="85"
              onClick={() => setMotionMode('85')}
              className={`mds-focus-ring inline-flex min-h-10 items-center rounded-sm px-3 font-mono text-xs-tight font-semibold ${
                motionMode === '85' ? 'bg-night-amber text-night-canvas' : 'text-night-ink'
              }`}
            >
              85%
            </button>
            <button
              type="button"
              aria-pressed={motionMode === 'linear'}
              data-motion-compare="linear"
              onClick={() => setMotionMode('linear')}
              className={`mds-focus-ring inline-flex min-h-10 items-center rounded-sm px-3 font-mono text-xs-tight font-semibold ${
                motionMode === 'linear' ? 'bg-night-amber text-night-canvas' : 'text-night-ink'
              }`}
            >
              Linear
            </button>
          </div>

          <span
            data-motion-readout=""
            data-motion-status={launchKey > 0 ? 'running' : 'ready'}
            className="font-mono text-xs-tight font-semibold tracking-wide text-night-amber"
          >
            {motionMode === '85' ? '85% tension · 280ms' : 'Linear · 280ms'}
          </span>

          <Link
            href="/docs/foundations/motion"
            className="mds-focus-ring inline-flex items-center min-h-10 font-mono text-xs-tight font-semibold uppercase tracking-wider text-night-amber hover:text-night-ink transition-colors"
          >
            Motion →
          </Link>
        </div>
      </div>

      {/* 01 · LAWS — 3 cols, full tile surface inversion on hover/focus */}
      <Link
        href="/rules"
        data-bento-tile="laws"
        onMouseEnter={() => setLawsDrawn(true)}
        onFocus={() => setLawsDrawn(true)}
        className="mds-laws-tile mds-focus-ring group relative flex min-h-80 flex-col justify-between overflow-hidden rounded-sm border-2 p-5 no-underline sm:col-span-1 lg:col-span-3"
      >
        <TileHeader index="01" name="Laws" value="2 · 4 · 6" />

        <div className="relative flex flex-1 items-center justify-center py-2" aria-hidden="true">
          <span className="mds-laws-baseline pointer-events-none absolute inset-x-5 inset-y-3" />
          <svg viewBox="0 0 200 120" className="relative h-32 w-full">
            <rect
              className="mds-laws-frame"
              x="10"
              y="12"
              width="180"
              height="96"
              rx="0"
              ry="0"
              fill="none"
              stroke="currentColor"
              strokeOpacity="0.65"
              strokeWidth={2}
            />
            <text
              data-laws-spec-mark=""
              x="100"
              y="63"
              textAnchor="middle"
              dominantBaseline="central"
              fontSize="20"
              letterSpacing="2"
              fontFamily="var(--mds-font-mono)"
              fontWeight="600"
              fill="currentColor"
            >
              2·4·6
            </text>
            <path
              d="M 10 108 L 10 12"
              pathLength={1}
              fill="none"
              stroke="var(--mds-color-brand-primary)"
              strokeWidth="2"
              className={`mds-trim-path mds-delay-0 ${lawsDrawn ? 'is-drawn' : ''}`}
            />
            <path
              d="M 190 38 Q 190 12 164 12"
              pathLength={1}
              fill="none"
              stroke="var(--mds-color-brand-primary)"
              strokeWidth="2"
              className={`mds-trim-path mds-delay-60 ${lawsDrawn ? 'is-drawn' : ''}`}
            />
            <path
              d="M 10 108 L 190 108"
              pathLength={1}
              fill="none"
              stroke="var(--mds-color-brand-primary)"
              strokeWidth="2"
              className={`mds-trim-path mds-delay-120 ${lawsDrawn ? 'is-drawn' : ''}`}
            />
            <line
              className="mds-laws-grid-line mds-delay-0"
              x1="10"
              y1="98"
              x2="190"
              y2="98"
              stroke="currentColor"
              strokeOpacity="0.65"
              strokeWidth="1"
              strokeDasharray="2 4"
            />
            <line
              className="mds-laws-grid-line mds-delay-60"
              x1="10"
              y1="92"
              x2="190"
              y2="92"
              stroke="currentColor"
              strokeOpacity="0.65"
              strokeWidth="1"
              strokeDasharray="2 4"
            />
            <line
              className="mds-laws-grid-line mds-delay-120"
              x1="10"
              y1="86"
              x2="190"
              y2="86"
              stroke="currentColor"
              strokeOpacity="0.65"
              strokeWidth="1"
              strokeDasharray="2 4"
            />
          </svg>
        </div>

        <div className="mds-tile-reveal">
          <div className="mb-2 flex flex-wrap items-center gap-2">
            {['2px', '4px', '6px'].map((label, i) => (
              <span
                key={label}
                className={`mds-law-label mds-delay-${i * 60} ${lawsDrawn ? 'is-lit' : ''} rounded-sm border border-current px-2 py-1 font-mono text-xs-tight font-semibold`}
              >
                {label}
              </span>
            ))}
          </div>
          <span className={INHERIT_LINK}>Open Rules →</span>
        </div>
      </Link>

      {/* 02 · COLOR — full-bleed 85/15 split, 3 cols */}
      <div
        data-bento-tile="color"
        data-color-mode={colorNight ? 'night' : 'day'}
        className={`group relative flex min-h-80 flex-col overflow-hidden rounded-sm border-2 text-left transition-colors sm:col-span-1 lg:col-span-3 ${
          colorNight ? 'border-night-amber' : 'border-day-amber'
        }`}
      >
        <button
          type="button"
          aria-label={copy.colorFlipLabel}
          aria-pressed={colorNight}
          onClick={() => setColorNight((v) => !v)}
          className="mds-focus-ring mds-focus-ring--inset absolute inset-0 z-0 cursor-pointer border-0 bg-transparent"
        />

        <div
          className={`pointer-events-none relative z-10 flex flex-1 flex-col justify-between p-5 transition-colors ${
            colorNight ? 'bg-night-canvas text-night-ink' : 'bg-day-paper text-ink'
          }`}
        >
          <div className="flex items-baseline justify-between gap-2">
            <span
              className={`font-mono text-xs-tight font-semibold uppercase tracking-label ${
                colorNight ? 'text-night-amber' : 'text-day-amber'
              }`}
            >
              02 · Color
            </span>
            <span
              className={`font-mono text-sm-tight font-semibold tracking-wide ${
                colorNight ? 'text-night-amber' : 'text-day-amber'
              }`}
            >
              85 : 15
            </span>
          </div>

          <div className="flex items-end justify-between gap-2">
            <span className="font-cinematic text-7xl leading-none tracking-tight">
              85<span className="text-4xl">%</span>
            </span>
            <span className="font-mono text-xs-tight leading-relaxed">
              <span className="block">{colorNight ? '#111318' : '#FBF9F5'}</span>
              <span className={`block ${colorNight ? 'text-night-amber' : 'text-day-amber'}`}>
                {colorNight ? 'NIGHT' : 'DAY'}
              </span>
            </span>
          </div>

          <div className="mds-tile-reveal flex flex-wrap items-center justify-between gap-2">
            <span role="status" className="font-mono text-xs-tight uppercase tracking-wider">
              {colorFeedback.feedback.status === 'idle'
                ? 'Click to flip'
                : colorFeedback.feedback.label}
            </span>
            <Link
              href="/docs/foundations/colors"
              className={`mds-focus-ring pointer-events-auto inline-flex min-h-10 items-center font-mono text-xs-tight font-semibold uppercase tracking-wider underline underline-offset-4 ${
                colorNight ? 'text-night-amber' : 'text-day-amber'
              }`}
            >
              Colors →
            </Link>
          </div>
        </div>

        <div
          className={`pointer-events-auto relative z-10 flex min-h-16 items-center justify-between gap-2 px-4 py-2 transition-colors ${
            colorNight ? 'bg-night-amber text-night-canvas' : 'bg-day-amber text-white'
          }`}
        >
          <span className="mds-tile-reveal flex w-full flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-xs-tight font-semibold tracking-wide">
              15% {colorNight ? '#EAB308' : '#9e5a03'}
            </span>
            <button
              type="button"
              onClick={() =>
                colorFeedback.copy(
                  colorNight ? COLOR_TOKEN_SNIPPETS.night : COLOR_TOKEN_SNIPPETS.day,
                  colorNight ? 'NIGHT token copied' : 'DAY token copied'
                )
              }
              className="mds-focus-ring inline-flex min-h-10 items-center rounded-sm border-2 border-current bg-transparent px-2 font-mono text-xs-tight font-semibold uppercase tracking-wider cursor-pointer"
            >
              {colorCopyLabel}
            </button>
          </span>
        </div>
      </div>

      {/* 03 · TYPE — 4 cols, oversized sculptural specimen, click-only cycle */}
      <div
        data-bento-tile="type"
        data-type-family={type.key}
        className="mds-type-tile group relative flex min-h-72 flex-col justify-between overflow-hidden rounded-sm border-2 border-fd-border p-5 text-left transition-colors sm:col-span-1 lg:col-span-4"
      >
        <TileHeader index="03" name="Type" value="Aa 가나다" inherit />

        <button
          type="button"
          aria-label={copy.typeButtonLabel(type.label, nextType.label)}
          data-type-family={type.key}
          onClick={cycleType}
          className="mds-focus-ring relative flex flex-1 flex-col justify-center overflow-hidden rounded-sm border-0 bg-transparent p-0 text-left cursor-pointer"
        >
          <span
            aria-hidden="true"
            className={`mds-baseline-grid pointer-events-none absolute inset-0 ${typeRevealed ? 'is-revealed' : ''}`}
          />
          <span
            className={`relative block text-6xl leading-none tracking-tight sm:text-7xl ${type.className}`}
          >
            Aa 가나다
          </span>
          <span
            data-type-state=""
            aria-live="polite"
            className="mds-tile-reveal relative mt-3 block font-mono text-xs-tight uppercase tracking-wider"
          >
            {type.label} · {copy.typeActiveSuffix}
          </span>
        </button>

        <div className="mds-tile-reveal flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-xs-tight uppercase tracking-wider">
            Click to swap → {nextType.label}
          </span>
          <Link href="/docs/foundations/typography" className={INHERIT_LINK}>
            Typography →
          </Link>
        </div>
      </div>

      {/* 04 · ICONS — 5 cols, open gallery of 25 monoline glyphs */}
      <div
        data-bento-tile="icons"
        className={`${TILE} min-h-72 border-fd-border bg-fd-card p-5 text-fd-foreground sm:col-span-1 lg:col-span-5`}
      >
        <TileHeader index="04" name="Icons" value="25 Monoline" />

        <div
          className="grid flex-1 grid-cols-5 items-center gap-1 py-2"
          aria-label="Mds monoline icons"
        >
          {ICON_LIST.map(({ name, Icon }) => (
            <button
              key={name}
              type="button"
              aria-label={copy.iconCopyLabel(name)}
              title={name}
              data-icon-name={name}
              onClick={() => iconFeedback.copy(name, name)}
              className="mds-icon-cell mds-focus-ring inline-flex h-11 w-full items-center justify-center rounded-sm border-0 bg-transparent text-current transition-colors cursor-pointer"
            >
              <Icon size={22} strokeWidth={2} aria-hidden="true" />
            </button>
          ))}
        </div>

        <div className="mds-tile-reveal flex items-center justify-between gap-2">
          <span role="status" className="font-mono text-xs-tight text-brand-primary">
            {iconFeedback.feedback.status === 'success'
              ? `Copied · ${iconFeedback.feedback.label}`
              : iconFeedback.feedback.status === 'error'
                ? copy.copyFailed
                : 'Click an icon to copy'}
          </span>
          <Link href="/docs/foundations/iconography" className={FOOTER_LINK}>
            Icons →
          </Link>
        </div>
      </div>

      {/* 07 · ERRATA — 3 cols, full-bleed anti-pattern → inverted flat correction */}
      <div
        data-bento-tile="errata"
        data-corrected={errataCorrected ? 'true' : 'false'}
        data-errata-card=""
        className="mds-errata-tile group relative flex min-h-72 flex-col justify-between overflow-hidden rounded-sm border-2 bg-fd-card p-5 text-left text-fd-foreground sm:col-span-1 lg:col-span-3"
        onMouseEnter={() => setErrataHovered(true)}
        onMouseLeave={() => setErrataHovered(false)}
        onFocus={() => setErrataHovered(true)}
        onBlur={() => setErrataHovered(false)}
      >
        <TileHeader index="07" name="Errata" value="Do / Don't" inherit />

        <button
          type="button"
          data-errata-toggle=""
          aria-label={copy.errataToggleLabel}
          aria-pressed={errataPinned}
          onClick={() => setErrataPinned((p) => !p)}
          className="mds-focus-ring relative flex flex-1 flex-col justify-center gap-2 overflow-hidden border-0 bg-transparent p-0 text-left cursor-pointer"
        >
          <span
            aria-hidden="true"
            className="mds-errata-cross pointer-events-none absolute inset-0 flex items-center justify-center"
          >
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="h-full w-full">
              <line
                x1="0"
                y1="0"
                x2="100"
                y2="100"
                stroke="var(--mds-color-state-danger)"
                strokeWidth="2"
                vectorEffect="non-scaling-stroke"
              />
              <line
                x1="100"
                y1="0"
                x2="0"
                y2="100"
                stroke="var(--mds-color-state-danger)"
                strokeWidth="2"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
          </span>
          <span className="relative block font-cinematic text-4xl leading-none tracking-tight">
            {errataCorrected ? 'DO' : "DON'T"}
          </span>
          <span className="relative block font-mono text-sm-tight font-semibold uppercase tracking-wider">
            {errataCorrected ? '· 2PX FLAT' : '· SHADOW'}
          </span>
          <span className="relative block font-mono text-xs-tight uppercase tracking-wider">
            {errataCorrected ? 'Corrected · 2px flat' : 'Anti-pattern specimen'}
          </span>
        </button>

        <div className="mds-tile-reveal flex items-center justify-between gap-2">
          <span className="font-mono text-xs-tight uppercase tracking-wider">
            {errataCorrected ? 'Corrected' : 'Hover / Click'}
          </span>
          <Link href="/errata" className={INHERIT_LINK}>
            Errata →
          </Link>
        </div>
      </div>

      {/* 06 · UI STUDIO — 6 cols, spacious live @mindulle/ui strip */}
      <div
        data-bento-tile="ui"
        className={`${TILE} min-h-60 border-fd-border bg-fd-card p-5 text-fd-foreground sm:col-span-1 lg:col-span-6`}
      >
        <TileHeader index="06" name="UI Studio" value="22" />

        <div className="flex flex-1 flex-col justify-center gap-3 py-2">
          <div className="flex flex-wrap items-center gap-3">
            <Button
              variant="primary"
              size="sm"
              data-ui-demo="button"
              onClick={() => setActionCount((c) => c + 1)}
            >
              {copy.uiButtonLabel}
            </Button>
            <Badge variant="pill" tone="hairline" color="neutral" data-ui-demo="badge">
              Live
            </Badge>
            <span className="font-mono text-xs-tight text-fd-muted-foreground">×{actionCount}</span>
          </div>
          <Input
            aria-label={copy.uiInputAriaLabel}
            data-ui-demo="input"
            value={inputValue}
            onChange={(event) => setCustomInput(event.target.value)}
            placeholder={copy.uiInputPlaceholder}
          />
        </div>

        <div className="mds-tile-reveal flex flex-wrap items-center justify-between gap-2">
          <Link href="/docs/components" className={FOOTER_LINK}>
            Components →
          </Link>
          <Link href="/plates" className={FOOTER_LINK}>
            Plates →
          </Link>
        </div>
      </div>

      {/* 08 · SURFACES — 6 cols, 6 public ecosystem surfaces only */}
      <div
        data-bento-tile="surfaces"
        className={`${TILE} min-h-60 border-fd-border bg-fd-card p-5 text-fd-foreground sm:col-span-1 lg:col-span-6`}
      >
        <TileHeader index="08" name="Surfaces" value="6 Public" />

        <ul
          className="grid grid-cols-2 gap-2 py-2 sm:grid-cols-3"
          aria-label="Mindulle public ecosystem surfaces"
        >
          {SURFACES.map((item) => {
            const active = item.name === activeSurface;
            return (
              <li key={item.name}>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${item.name} — ${item.domain} (${item.namespace})`}
                  onMouseEnter={() => setActiveSurface(item.name)}
                  onFocus={() => setActiveSurface(item.name)}
                  data-surface-block={item.name}
                  className={`mds-focus-ring inline-flex h-10 w-full items-center justify-center rounded-sm border-2 px-2 font-mono text-xs-tight no-underline transition-colors ${
                    active
                      ? 'border-brand-primary bg-fd-muted font-semibold text-brand-primary'
                      : 'border-fd-border bg-fd-background text-fd-foreground hover:border-brand-primary'
                  }`}
                >
                  {item.name}
                </a>
              </li>
            );
          })}
        </ul>

        <div
          data-active-surface={surface.name}
          className="mds-tile-reveal flex flex-wrap items-center justify-between gap-2 font-mono text-xs-tight"
        >
          <span className="font-semibold text-fd-foreground">{surface.domain}</span>
          <span className="text-fd-muted-foreground">{surface.namespace}</span>
          <span className="text-brand-primary">Live</span>
        </div>
      </div>
    </section>
  );
}
