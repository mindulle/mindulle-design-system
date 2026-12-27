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

const SURFACES = [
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
    name: 'draw',
    domain: 'draw.sonagi.space',
    namespace: '--mds-*',
    href: 'https://draw.sonagi.space',
  },
  {
    name: 'check',
    domain: 'check.sonagi.space',
    namespace: '--mds-*',
    href: 'https://check.sonagi.space',
  },
  {
    name: 'lab',
    domain: 'lab.sonagi.space',
    namespace: '--mds-*',
    href: 'https://lab.sonagi.space',
  },
  {
    name: 'wiki',
    domain: 'wiki.lab.sonagi.space',
    namespace: '--mds-*',
    href: 'https://wiki.lab.sonagi.space',
  },
  {
    name: 'decisions',
    domain: 'decisions.lab.sonagi.space',
    namespace: '--mds-*',
    href: 'https://decisions.lab.sonagi.space',
  },
  {
    name: 'design',
    domain: 'design.sonagi.space',
    namespace: '--mds-*',
    href: 'https://design.sonagi.space',
  },
] as const;

function useCopyFeedback() {
  const [copied, setCopied] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  const copy = (text: string, label: string) => {
    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard) {
        void navigator.clipboard.writeText(text);
      }
    } catch {
      // clipboard may be unavailable in restricted contexts
    }
    setCopied(label);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(null), 1600);
  };

  return { copied, copy };
}

const TILE_BASE =
  'group relative flex min-h-80 flex-col justify-between gap-4 overflow-hidden rounded-sm border-2 p-5 text-left transition-colors';
const TILE_LIGHT = `${TILE_BASE} border-fd-border bg-fd-card text-fd-foreground`;
const KICKER = 'font-mono text-xs-tight font-semibold uppercase tracking-label text-brand-primary';
const META = 'font-mono text-xs-tight uppercase tracking-wider text-fd-muted-foreground';
const FOOTER_LINK =
  'mds-focus-ring inline-flex items-center min-h-10 font-mono text-xs-tight font-semibold uppercase tracking-wider text-brand-primary hover:text-fd-foreground transition-colors';

function TileHeader({ index, name, value }: { index: string; name: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-2">
      <span className={KICKER}>
        {index} · {name}
      </span>
      <span className="font-mono text-sm-tight font-semibold tracking-wide text-brand-primary">
        {value}
      </span>
    </div>
  );
}

export function SpecimenBento() {
  // 01 Laws: also force drawn state once user interacts for keyboard/touch parity.
  const [lawsDrawn, setLawsDrawn] = useState(false);

  // 02 Color
  const [colorNight, setColorNight] = useState(false);
  const colorFeedback = useCopyFeedback();

  // 03 Type
  const [typeIndex, setTypeIndex] = useState(0);
  const type = TYPE_FAMILIES[typeIndex];

  // 04 Icons
  const iconFeedback = useCopyFeedback();

  // 05 Motion
  const [motionMode, setMotionMode] = useState<'85' | 'linear'>('85');
  const [launchKey, setLaunchKey] = useState(0);
  const launchMotion = () => setLaunchKey((k) => k + 1);

  // 06 UI
  const [inputValue, setInputValue] = useState('겨울 끝, 민들레');
  const [actionCount, setActionCount] = useState(0);

  // 07 Errata
  const [errataHovered, setErrataHovered] = useState(false);
  const [errataPinned, setErrataPinned] = useState(false);
  const errataCorrected = errataHovered || errataPinned;

  // 08 Surfaces
  const [activeSurface, setActiveSurface] = useState<string>(SURFACES[0].name);
  const surface = SURFACES.find((item) => item.name === activeSurface) ?? SURFACES[0];

  return (
    <section
      aria-label="Mindulle Specimen interactive bento directory"
      data-bento-grid=""
      className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4"
    >
      {/* 01 Laws */}
      <Link
        href="/rules"
        data-bento-tile="laws"
        onMouseEnter={() => setLawsDrawn(true)}
        onFocus={() => setLawsDrawn(true)}
        className={`${TILE_LIGHT} mds-focus-ring no-underline hover:border-brand-primary`}
      >
        <TileHeader index="01" name="Laws" value="2·4·6" />
        <div className="relative flex flex-1 items-center justify-center py-2" aria-hidden="true">
          <svg viewBox="0 0 200 120" className="h-28 w-full">
            <rect
              x="32"
              y="18"
              width="136"
              height="84"
              fill="none"
              stroke="currentColor"
              strokeOpacity="0.18"
              strokeWidth="1"
            />
            <path
              d="M 32 102 L 32 18"
              pathLength={1}
              stroke="var(--mds-color-brand-primary)"
              strokeWidth="2"
              className={`mds-trim-path mds-delay-0 ${lawsDrawn ? 'is-drawn' : ''}`}
            />
            <path
              d="M 168 42 Q 168 18 144 18"
              pathLength={1}
              fill="none"
              stroke="var(--mds-color-brand-primary)"
              strokeWidth="2"
              className={`mds-trim-path mds-delay-60 ${lawsDrawn ? 'is-drawn' : ''}`}
            />
            <path
              d="M 32 102 L 168 102"
              pathLength={1}
              stroke="var(--mds-color-brand-primary)"
              strokeWidth="2"
              strokeDasharray="1"
              className={`mds-trim-path mds-delay-120 ${lawsDrawn ? 'is-drawn' : ''}`}
            />
            <line
              x1="32"
              y1="96"
              x2="168"
              y2="96"
              stroke="currentColor"
              strokeOpacity="0.25"
              strokeWidth="1"
              strokeDasharray="2 4"
            />
            <line
              x1="32"
              y1="90"
              x2="168"
              y2="90"
              stroke="currentColor"
              strokeOpacity="0.25"
              strokeWidth="1"
              strokeDasharray="2 4"
            />
          </svg>
        </div>
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-2">
            {['2px', '4px', '6px'].map((label, i) => (
              <span
                key={label}
                className={`mds-law-label mds-delay-${i * 60} ${lawsDrawn ? 'is-lit' : ''} rounded-sm border border-fd-border px-2 py-1 font-mono text-xs-tight font-semibold text-fd-foreground`}
              >
                {label}
              </span>
            ))}
          </div>
          <span className={FOOTER_LINK}>Open Rules →</span>
        </div>
      </Link>

      {/* 02 Color */}
      <div data-bento-tile="color" className={TILE_LIGHT}>
        <TileHeader index="02" name="Color" value="85 : 15" />
        <button
          type="button"
          aria-label="85:15 색 비율 DAY / NIGHT 전환"
          aria-pressed={colorNight}
          data-color-mode={colorNight ? 'night' : 'day'}
          onClick={() => setColorNight((v) => !v)}
          className={`mds-focus-ring flex flex-1 flex-col justify-between rounded-sm border-2 p-3 text-left cursor-pointer transition-colors ${
            colorNight
              ? 'bg-night-canvas border-night-amber text-night-ink'
              : 'bg-day-paper border-day-amber text-ink'
          }`}
        >
          <span
            className={`font-mono text-xs-tight uppercase tracking-wider ${colorNight ? 'text-night-amber' : 'text-day-amber'}`}
          >
            {colorNight ? 'NIGHT' : 'DAY'} · Click to flip
          </span>
          <div className="flex items-end justify-between gap-3">
            <span className="font-mono text-xs-tight leading-relaxed">
              <span className="block">{colorNight ? '#111318' : '#FBF9F5'}</span>
              <span className={`block ${colorNight ? 'text-night-amber' : 'text-day-amber'}`}>
                {colorNight ? '#EAB308' : '#9e5a03'}
              </span>
            </span>
            <span
              aria-hidden="true"
              className={`block h-14 w-4 rounded-sm ${colorNight ? 'bg-night-amber' : 'bg-day-amber'}`}
            />
          </div>
        </button>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={() =>
              colorFeedback.copy(
                colorNight ? '--mds-night: #111318 #EAB308' : '--mds-day: #FBF9F5 #9e5a03',
                colorNight ? 'NIGHT token copied' : 'DAY token copied'
              )
            }
            className="mds-focus-ring inline-flex items-center min-h-10 rounded-sm border-2 border-fd-border px-3 font-mono text-xs-tight font-semibold uppercase tracking-wider text-fd-foreground hover:border-brand-primary transition-colors cursor-pointer bg-fd-background"
          >
            {colorFeedback.copied ? 'Copied' : 'Copy token'}
          </button>
          {colorFeedback.copied && (
            <span role="status" className="font-mono text-xs-tight text-brand-primary">
              {colorFeedback.copied}
            </span>
          )}
          <Link href="/docs/foundations/colors" className={FOOTER_LINK}>
            Colors →
          </Link>
        </div>
      </div>

      {/* 03 Type */}
      <div data-bento-tile="type" className={TILE_LIGHT}>
        <TileHeader index="03" name="Type" value="Aa 가나다" />
        <button
          type="button"
          aria-label="타입 패밀리 전환"
          aria-pressed={typeIndex > 0}
          data-type-family={type.key}
          onClick={() => setTypeIndex((i) => (i + 1) % TYPE_FAMILIES.length)}
          onMouseEnter={() => setTypeIndex((i) => (i + 1) % TYPE_FAMILIES.length)}
          className="mds-focus-ring relative flex flex-1 flex-col justify-center overflow-hidden rounded-sm border border-fd-border bg-fd-muted p-3 text-left cursor-pointer"
        >
          <span aria-hidden="true" className="mds-baseline-grid absolute inset-0" />
          <span className={`relative text-4xl leading-tight text-fd-foreground ${type.className}`}>
            Aa 가나다
          </span>
          <span
            className={`relative mt-2 font-mono text-xs-tight uppercase tracking-wider ${META}`}
          >
            {type.label}
          </span>
        </button>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className={META}>Click to swap</span>
          <Link href="/docs/foundations/typography" className={FOOTER_LINK}>
            Typography →
          </Link>
        </div>
      </div>

      {/* 04 Icons */}
      <div data-bento-tile="icons" className={TILE_LIGHT}>
        <TileHeader index="04" name="Icons" value="25 Monoline" />
        <div className="grid grid-cols-5 gap-1.5" aria-label="Mds monoline icons">
          {ICON_LIST.map(({ name, Icon }) => (
            <button
              key={name}
              type="button"
              aria-label={`${name} 아이콘 이름 복사`}
              title={name}
              data-icon-name={name}
              onClick={() => iconFeedback.copy(name, name)}
              className="mds-icon-cell mds-focus-ring inline-flex h-9 w-full items-center justify-center rounded-sm border border-fd-border bg-fd-background text-fd-foreground hover:border-brand-primary transition-colors cursor-pointer"
            >
              <Icon size={18} strokeWidth={2} aria-hidden="true" />
            </button>
          ))}
        </div>
        <div className="flex items-center justify-between gap-2">
          <span role="status" className="font-mono text-xs-tight text-brand-primary">
            {iconFeedback.copied ? `Copied · ${iconFeedback.copied}` : 'Click an icon to copy'}
          </span>
          <Link href="/docs/foundations/iconography" className={FOOTER_LINK}>
            Icons →
          </Link>
        </div>
      </div>

      {/* 05 Motion — dark Wise homage */}
      <div
        data-bento-tile="motion"
        className="mds-night-surface relative flex min-h-80 flex-col justify-between gap-4 overflow-hidden rounded-sm border-2 p-5 text-left"
      >
        <div className="flex items-baseline justify-between gap-2">
          <span className="font-mono text-xs-tight font-semibold uppercase tracking-label text-night-amber">
            05 · Motion
          </span>
          <span className="font-mono text-sm-tight font-semibold tracking-wide text-night-amber">
            85%
          </span>
        </div>

        <button
          type="button"
          aria-label="85% 텐션 모션 발사"
          data-motion-mode={motionMode}
          data-motion-launch={launchKey}
          onClick={launchMotion}
          onMouseEnter={launchMotion}
          className="mds-focus-ring relative flex flex-1 flex-col justify-center rounded-sm border-2 border-night-amber bg-night-canvas p-3 text-left cursor-pointer"
        >
          <div className="relative h-28 w-60 max-w-full">
            <svg viewBox="0 0 240 108" className="absolute inset-0 h-full w-full">
              <line
                x1="16"
                y1="88"
                x2="224"
                y2="88"
                stroke="currentColor"
                strokeOpacity="0.2"
                strokeWidth="1"
              />
              <line
                x1="16"
                y1="48"
                x2="224"
                y2="48"
                stroke="currentColor"
                strokeOpacity="0.12"
                strokeWidth="1"
                strokeDasharray="3 4"
              />
              <line
                x1="16"
                y1="16"
                x2="16"
                y2="88"
                stroke="currentColor"
                strokeOpacity="0.2"
                strokeWidth="1"
              />
              <path
                d="M 16 88 L 224 16"
                fill="none"
                stroke="currentColor"
                strokeOpacity={motionMode === 'linear' ? 0.9 : 0.3}
                strokeWidth="1"
                strokeDasharray="4 4"
              />
              <path
                d="M 16 88 C 68 88 112 16 224 16"
                fill="none"
                stroke="#EAB308"
                strokeOpacity={motionMode === '85' ? 1 : 0.35}
                strokeWidth="2"
              />
            </svg>
            <span
              key={`${launchKey}-${motionMode}`}
              aria-hidden="true"
              className={`absolute left-0 top-0 block h-2.5 w-2.5 rounded-full bg-night-amber ${
                launchKey > 0
                  ? `mds-motion-dot mds-motion-dot--run ${motionMode === 'linear' ? 'mds-motion-dot--linear' : ''}`
                  : 'mds-motion-dot'
              }`}
            />
          </div>
          <span className="mt-2 font-mono text-xs-tight tracking-wide text-night-ink">
            cubic-bezier(0.15, 0.85, 0.25, 1) · 280ms
          </span>
        </button>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <div
            className="inline-flex items-center gap-1 rounded-sm border border-night-amber p-1"
            role="group"
            aria-label="모션 비교 전환"
          >
            <button
              type="button"
              aria-pressed={motionMode === '85'}
              data-motion-compare="85"
              onClick={() => setMotionMode('85')}
              className={`mds-focus-ring inline-flex min-h-10 items-center rounded-sm px-2 font-mono text-xs-tight font-semibold ${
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
              className={`mds-focus-ring inline-flex min-h-10 items-center rounded-sm px-2 font-mono text-xs-tight font-semibold ${
                motionMode === 'linear' ? 'bg-night-amber text-night-canvas' : 'text-night-ink'
              }`}
            >
              Linear
            </button>
          </div>
          <Link
            href="/docs/foundations/motion"
            className="mds-focus-ring inline-flex items-center min-h-10 font-mono text-xs-tight font-semibold uppercase tracking-wider text-night-amber hover:text-night-ink transition-colors"
          >
            Motion →
          </Link>
        </div>
      </div>

      {/* 06 UI */}
      <div data-bento-tile="ui" className={TILE_LIGHT}>
        <TileHeader index="06" name="UI" value="22" />
        <div className="flex flex-1 flex-col justify-center gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <Button
              variant="primary"
              size="sm"
              data-ui-demo="button"
              onClick={() => setActionCount((c) => c + 1)}
            >
              실행
            </Button>
            <Badge variant="pill" tone="hairline" color="neutral" data-ui-demo="badge">
              Live
            </Badge>
            <span className="font-mono text-xs-tight text-fd-muted-foreground">×{actionCount}</span>
          </div>
          <Input
            aria-label="MDS Input 미리보기"
            data-ui-demo="input"
            value={inputValue}
            onChange={(event) => setInputValue(event.target.value)}
            placeholder="토큰 입력"
          />
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Link href="/docs/components" className={FOOTER_LINK}>
            Components →
          </Link>
          <Link href="/plates" className={FOOTER_LINK}>
            Plates →
          </Link>
        </div>
      </div>

      {/* 07 Errata */}
      <div
        data-bento-tile="errata"
        className={TILE_LIGHT}
        onMouseEnter={() => setErrataHovered(true)}
        onMouseLeave={() => setErrataHovered(false)}
        onFocus={() => setErrataHovered(true)}
        onBlur={() => setErrataHovered(false)}
      >
        <TileHeader index="07" name="Errata" value="Do / Don't" />
        <button
          type="button"
          data-errata-toggle=""
          aria-label="Errata 교정 전후 전환"
          aria-pressed={errataPinned}
          onClick={() => setErrataPinned((p) => !p)}
          className="mds-focus-ring flex flex-1 items-center justify-center rounded-sm bg-fd-muted p-3 cursor-pointer border-0"
        >
          <span
            data-corrected={errataCorrected ? 'true' : 'false'}
            data-errata-card=""
            className="mds-errata-card relative flex w-full flex-col gap-2 rounded-sm border-2 bg-fd-card p-3 text-left"
          >
            <span className="flex items-center justify-between gap-2">
              <span className="font-mono text-xs-tight font-semibold uppercase tracking-wider text-brand-primary">
                {errataCorrected ? 'Do · 2px flat' : "Don't · shadow + X"}
              </span>
              <span
                aria-hidden="true"
                className="mds-errata-cross inline-flex h-5 w-5 items-center justify-center text-state-danger"
              >
                <svg viewBox="0 0 20 20" className="h-5 w-5" fill="none">
                  <path
                    d="M 4 4 L 16 16 M 16 4 L 4 16"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </span>
            <span className="block h-2 w-full rounded-full bg-fd-border" aria-hidden="true" />
            <span className="block h-2 w-3/4 rounded-full bg-fd-border" aria-hidden="true" />
          </span>
        </button>
        <div className="flex items-center justify-between gap-2">
          <span className={META}>{errataCorrected ? 'Corrected' : 'Hover / Click'}</span>
          <Link href="/errata" className={FOOTER_LINK}>
            Errata →
          </Link>
        </div>
      </div>

      {/* 08 Surfaces */}
      <div data-bento-tile="surfaces" className={TILE_LIGHT}>
        <TileHeader index="08" name="Surfaces" value="8 Live" />
        <div
          className="grid grid-cols-4 gap-1.5"
          role="list"
          aria-label="Mindulle ecosystem surfaces"
        >
          {SURFACES.map((item) => {
            const active = item.name === activeSurface;
            return (
              <a
                key={item.name}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                role="listitem"
                aria-label={`${item.name} — ${item.domain} (${item.namespace})`}
                onMouseEnter={() => setActiveSurface(item.name)}
                onFocus={() => setActiveSurface(item.name)}
                data-surface-block={item.name}
                className={`mds-focus-ring inline-flex h-10 items-center justify-center rounded-sm border px-1 font-mono text-xs-tight no-underline transition-colors ${
                  active
                    ? 'border-brand-primary bg-fd-muted text-brand-primary font-semibold'
                    : 'border-fd-border bg-fd-background text-fd-foreground hover:border-brand-primary'
                }`}
              >
                {item.name}
              </a>
            );
          })}
        </div>
        <div
          data-active-surface={surface.name}
          className="rounded-sm border border-fd-border bg-fd-background px-3 py-2"
        >
          <div className="font-mono text-xs-tight font-semibold text-fd-foreground">
            {surface.domain}
          </div>
          <div className="mt-1 flex items-center justify-between gap-2 font-mono text-xs-tight text-fd-muted-foreground">
            <span>{surface.namespace}</span>
            <span className="text-brand-primary">Live</span>
          </div>
        </div>
      </div>
    </section>
  );
}
