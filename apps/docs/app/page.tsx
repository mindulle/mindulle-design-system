import Link from 'next/link';
import { Button } from '@mindulle/ui';
import { SpecimenShell } from '@/components/specimen/SpecimenShell';
import { InstrumentWorkbench } from '@/components/specimen/InstrumentWorkbench';
import { MotionChoreographyPlate } from '@/components/specimen/MotionChoreographyPlate';
import { getSystemMetrics } from '@/lib/metrics';

const SECTION_INDEX = [
  { n: '01', t: 'The three laws', d: '왜 2px·4px·이중 매트릭스인가', href: '#laws' },
  { n: '02', t: 'Specimen plates', d: '라이브 빌드에서 렌더한 도판', href: '#plates' },
  { n: '03', t: 'Instrument', d: '값을 직접 바꾸는 작업대', href: '#instrument' },
  { n: '04', t: 'Motion plate', d: '85% 텐션·60ms 스태거 도판', href: '#motion' },
  { n: '05', t: 'Errata', d: '결정과 번복의 기록', href: '#errata' },
];

const ERRATA_HIGHLIGHTS = [
  {
    id: 'ADR-0019',
    date: '2026-12',
    title: '4대 매체 시각·모션 문법 및 4-Surface 역할 분리 확정',
    note: 'design(프로덕트 UI), blog(에디토리얼 신문), check(Zero-AI 워크벤치), atelier(3막 갤러리 설치 — 무대 유틸리티 크롬 0%)의 문법 경계를 잠그고, Figma Core Kit용 293개 변수 JSON을 정본 산출물로 편입했다.',
  },
  {
    id: 'ADR-0017',
    date: '2026-12',
    title: '마스터 심볼 Option 1(THE SINGLE SEED / PARASOL) + Option 2(OPEN DIAL) 통일',
    note: '기존 Floating Pappus 파비콘과 비대칭 돛 심볼을 폐기하고, 소나기 파라솔과 민들레 홀씨의 이중 은유를 담은 Option 1 단일 기하와 Option 2 오픈 다이얼 인장으로 전 표면을 통일했다.',
  },
  {
    id: 'ADR-0016',
    date: '2026-11',
    title: '브랜드 스튜디오와 디자인 시스템의 분리',
    note: '문서 사이트(design.sonagi.space)는 제품이 아니라 매거진 아키타입 간행물(MINDULLE SPECIMEN)로 재정의했다.',
  },
];

export default function HomePage() {
  const { tokenCount, componentCount } = getSystemMetrics();

  return (
    <SpecimenShell active="specimen">
      {/* Cover: asymmetric title + 2:1 specimen field */}
      <section className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-10 lg:gap-[54px] py-9 sm:py-10 pb-10 items-end">
        <div className="pb-1.5 text-left">
          <div className="font-mono text-xs-tight tracking-display uppercase text-brand-primary mb-5">
            A specimen of one design system
          </div>
          <h1 className="font-cinematic font-normal text-5xl sm:text-[64px] lg:text-[78px] leading-[0.94] tracking-tight text-fd-foreground m-0 mb-4">
            Mindulle
            <br />
            <em className="italic text-brand-primary">Specimen</em>
          </h1>
          <p className="text-[15.5px] leading-[1.72] text-text-secondary max-w-[38ch] m-0 mb-6 break-keep text-left [hyphens:none]">
            세 개의 조형 법칙, {componentCount}개의 컴포넌트, {tokenCount}개의 디자인 토큰. 이 문서는
            시스템을 설명하지 않고 전시합니다.
          </p>
          <dl className="grid grid-cols-2 sm:flex sm:flex-wrap gap-x-6 gap-y-4 font-mono text-xs-tight tracking-wider text-fd-muted-foreground border-t border-fd-border pt-3.5 max-w-[420px] m-0">
            <div>
              <dt className="font-normal">LAWS</dt>
              <dd className="m-0 mt-1 text-xs-tight font-semibold tracking-wide text-fd-foreground">
                03
              </dd>
            </div>
            <div>
              <dt className="font-normal">COMPONENTS</dt>
              <dd className="m-0 mt-1 text-xs-tight font-semibold tracking-wide text-fd-foreground">
                {componentCount}
              </dd>
            </div>
            <div>
              <dt className="font-normal">TOKENS</dt>
              <dd className="m-0 mt-1 text-xs-tight font-semibold tracking-wide text-fd-foreground">
                {tokenCount}
              </dd>
            </div>
            <div>
              <dt className="font-normal">BASELINE</dt>
              <dd className="m-0 mt-1 text-xs-tight font-semibold tracking-wide text-fd-foreground">
                6px
              </dd>
            </div>
          </dl>
        </div>

        {/* Specimen field (2:1 ratio per Magazine archetype) */}
        <div
          aria-label="SPECIMEN 01 — TYPE & SURFACE"
          className="bg-fd-muted border border-fd-border sm:aspect-[2/1] relative flex flex-col justify-center px-6 py-10 sm:px-10 sm:py-0"
        >
          <span className="sm:absolute sm:top-3 sm:left-3.5 font-mono text-xs-tight tracking-wider text-fd-muted-foreground mb-4 sm:mb-0">
            SPECIMEN 01 — TYPE &amp; SURFACE
          </span>
          <span
            aria-hidden="true"
            className="hidden sm:block absolute top-[10px] right-[10px] w-[14px] h-[14px] border-t border-r border-brand-primary"
          />
          <span
            aria-hidden="true"
            className="hidden sm:block absolute bottom-[10px] right-[10px] w-[14px] h-[14px] border-b border-r border-brand-primary"
          />

          <div className="flex flex-wrap items-baseline gap-x-6 gap-y-1 py-3.5 border-b border-fd-border">
            <span className="font-cinematic text-4xl sm:text-[56px] leading-none tracking-tight">
              획
            </span>
            <span className="font-cinematic text-2xl sm:text-[34px] leading-none tracking-tight">
              2px
            </span>
            <span className="font-mono text-sm-tight text-text-secondary">
              stem · solid · no gradient
            </span>
          </div>
          <div className="flex flex-wrap items-baseline gap-x-6 gap-y-1 py-3.5 border-b border-fd-border">
            <span className="font-cinematic text-2xl sm:text-[34px] leading-none tracking-tight">
              곡률 4px
            </span>
            <span className="font-mono text-sm-tight text-text-secondary">
              radius · weathered · 1x legible
            </span>
          </div>
          <div className="flex flex-wrap items-baseline gap-x-6 gap-y-1 py-3.5">
            <span className="text-[18px] sm:text-[21px] font-medium">Primary action</span>
            <span className="text-[18px] sm:text-[21px] font-medium text-brand-primary">
              Amber #9e5a03
            </span>
          </div>
        </div>
      </section>

      {/* Section index: horizontal, no leaders */}
      <nav
        aria-label="Edition 05 contents"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border-y border-fd-border divide-y sm:divide-y-0 sm:divide-x divide-[var(--color-fd-border)]"
      >
        {SECTION_INDEX.map((item) => (
          <a
            key={item.n}
            href={item.href}
            className="py-4 sm:px-5 lg:first:pl-0 lg:last:pr-0 no-underline text-inherit hover:bg-fd-muted/60 transition-colors block"
          >
            <span className="font-mono text-xs-tight text-brand-primary tracking-wider block mb-2">
              {item.n}
            </span>
            <span className="text-[14.5px] font-semibold block mb-[5px] text-fd-foreground">
              {item.t}
            </span>
            <span className="text-xs-tight text-fd-muted-foreground leading-[1.5] break-keep block">
              {item.d}
            </span>
          </a>
        ))}
      </nav>

      {/* Feature Essay: big statement + specification rail */}
      <section
        id="laws"
        aria-labelledby="law-01-heading"
        className="grid grid-cols-1 lg:grid-cols-[1.6fr_0.9fr] gap-10 lg:gap-[56px] py-10 sm:py-[44px] pb-10 border-b border-fd-border text-left"
      >
        <div>
          <div className="font-mono text-xs-tight tracking-label uppercase text-brand-primary mb-4">
            Law 01 — the stem
          </div>
          <h2
            id="law-01-heading"
            className="font-cinematic font-normal text-3xl sm:text-[44px] leading-[1.14] tracking-tight m-0 mb-6 break-keep text-fd-foreground"
          >
            선은 <em className="italic">2px</em>, 그보다 얇으면 사라진다
          </h2>
          <p className="text-[16px] leading-[1.75] text-fd-foreground max-w-[44ch] m-0 mb-4 break-keep text-left [hyphens:none]">
            <strong className="font-semibold">1px는 사라진다.</strong> 밝기 60%의 노트북에서
            사라지고, 검토용 덱에 들어가며 한 번 더 사라진다. 3px부터는 선이 정보보다 먼저
            튀어나온다.
          </p>
          <div className="text-sm-tight leading-[1.8] text-text-secondary max-w-[46ch] break-keep text-left [hyphens:none] space-y-3">
            <p className="m-0">
              그래서 선의 두께를 먼저 고정했다. 피그마에서 코드로, 코드에서 프로젝터로 옮겨가는
              동안 형태를 유지하는 값은 2px뿐이었다. 나머지 결정도 같은 기준을 따랐다 — 작업이
              우리 손을 떠난 뒤에도 읽히는가.
            </p>
            <p className="m-0">
              곡률이 4px인 이유도 같다. 1x로 렌더링했을 때 의도적으로 보이는 가장 작은 부드러움이다.
              규칙은 문서가 아니라 토큰에 산다. 산문으로만 존재하는 규칙은 다음 개발자가 선의를
              가지고 어기는 규칙이다.
            </p>
          </div>
          <div className="mt-4">
            <Link
              href="/rules"
              className="inline-flex items-center min-h-11 sm:min-h-10 font-mono text-xs-tight tracking-wider uppercase text-brand-primary underline underline-offset-4 hover:text-fd-foreground transition-colors"
            >
              Read all 6 essays in Rules →
            </Link>
          </div>
        </div>

        <aside className="border-t lg:border-t-0 lg:border-l border-fd-border pt-6 lg:pt-0 lg:pl-6">
          <div className="font-mono text-xs-tight tracking-label uppercase text-fd-muted-foreground mb-3">
            Specification
          </div>
          <dl className="m-0 mb-6">
            <dt className="text-xs-tight text-fd-muted-foreground mb-1">Stem</dt>
            <dd className="m-0 mb-4 font-mono text-sm-tight text-fd-foreground">
              2px solid
            </dd>
            <dt className="text-xs-tight text-fd-muted-foreground mb-1">
              Radius
            </dt>
            <dd className="m-0 mb-4 font-mono text-sm-tight text-fd-foreground">
              4px weathered
            </dd>
            <dt className="text-xs-tight text-fd-muted-foreground mb-1">
              Baseline
            </dt>
            <dd className="m-0 mb-4 font-mono text-sm-tight text-fd-foreground">
              6px
            </dd>
            <dt className="text-xs-tight text-fd-muted-foreground mb-1">
              Accent
            </dt>
            <dd className="m-0 mb-4 font-mono text-sm-tight text-fd-foreground">
              one per screen
            </dd>
          </dl>
          <div className="font-mono text-xs-tight tracking-label uppercase text-fd-muted-foreground mb-3">
            From the editor
          </div>
          <blockquote className="font-cinematic text-[21px] leading-[1.55] italic m-0 text-fd-foreground break-keep">
            “시스템은 그리는 것이 아니다. 지켜보지 않아도 남는 것이다.”
            <cite className="block mt-2.5 font-mono text-xs-tight not-italic tracking-wider text-fd-muted-foreground">
              편집자의 글
            </cite>
          </blockquote>
        </aside>
      </section>

      {/* Editorial Archetypes & Botanical Surface Context Showcase */}
      <section
        id="surface-context"
        aria-labelledby="surface-context-heading"
        className="py-10 border-b border-fd-border text-left"
      >
        <div className="flex flex-wrap justify-between items-baseline gap-2 mb-6">
          <div>
            <span className="font-mono text-xs-tight tracking-label uppercase text-brand-primary block mb-1.5">
              Atelier Surface · Materiality &amp; Woodcut
            </span>
            <h3 id="surface-context-heading" className="text-base font-semibold m-0 break-keep">
              종이의 물성과 1도 목판 선화의 85:15 균형
            </h3>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="/docs/brand"
              className="inline-flex items-center min-h-11 sm:min-h-10 font-mono text-xs-tight tracking-wider uppercase text-brand-primary underline underline-offset-4 transition-colors"
            >
              Master Brand Book →
            </Link>
            <Link
              href="/docs/foundations/motifs"
              className="inline-flex items-center min-h-11 sm:min-h-10 font-mono text-xs-tight tracking-wider uppercase text-fd-muted-foreground hover:text-fd-foreground underline underline-offset-4 transition-colors"
            >
              Woodcut Motifs →
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 border-2 border-fd-border rounded-sm overflow-hidden bg-fd-card divide-y-2 lg:divide-y-0 lg:divide-x-2 divide-fd-border">
          {/* Studio Desk Still Life */}
          <figure className="lg:col-span-5 m-0 flex flex-col justify-between bg-fd-background">
            <div className="overflow-hidden bg-fd-muted h-72 sm:h-80">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/specimen/editorial-desk-specimen.webp"
                alt="민들레 아틀리에 작업대 — 미색 종이 그리드 시트, 스케치북, 만년필과 건조 식물 표본"
                className="w-full h-full object-cover object-center"
              />
            </div>
            <figcaption className="px-4 py-3 border-t border-fd-border flex items-center justify-between gap-2">
              <div>
                <b className="block text-xs-tight font-semibold text-fd-foreground">
                  85% 조판 골격 — 아틀리에 지면
                </b>
                <span className="font-mono text-xs-tight text-fd-muted-foreground">
                  Newsprint #FBF9F5 · Night #12151D · 6px grid
                </span>
              </div>
              <span className="font-mono text-xs-tight text-brand-primary shrink-0">FIG. 01</span>
            </figcaption>
          </figure>

          {/* 3-Stage Botanical Woodcut Etching */}
          <figure className="lg:col-span-7 m-0 flex flex-col justify-between bg-fd-background">
            <div className="p-6 sm:p-8 flex items-center justify-center bg-fd-muted h-72 sm:h-80">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/brand-assets/garden-botanical-etching.svg"
                alt="민들레 정원 3단계 보태니컬 목판 에칭 — 발아(Sprout), 홀씨(Clock), 비상하는 깃털(Pappus)"
                className="max-h-full max-w-full object-contain dark:invert dark:opacity-90"
              />
            </div>
            <figcaption className="px-4 py-3 border-t border-fd-border flex items-center justify-between gap-2">
              <div>
                <b className="block text-xs-tight font-semibold text-fd-foreground">
                  15% 보태니컬 목판 에칭 — 발아 · 홀씨 · 비상
                </b>
                <span className="font-mono text-xs-tight text-fd-muted-foreground">
                  Sprout → Clock → Pappus · 1-color woodcut currentColor
                </span>
              </div>
              <span className="font-mono text-xs-tight text-brand-primary shrink-0">FIG. 02</span>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Specimen Plates: catalogue row with 2px divider */}
      <section
        id="plates"
        aria-labelledby="plates-heading"
        className="py-10 pb-8 border-b border-fd-border text-left"
      >
        <div className="flex flex-wrap justify-between items-baseline gap-2 mb-6">
          <h3 id="plates-heading" className="text-[15px] font-semibold m-0">
            Specimen plates
          </h3>
          <div className="flex flex-wrap items-center gap-4">
            <span className="font-mono text-xs-tight tracking-wider text-fd-muted-foreground">
              PL. 01–04 (of 09 curated) · rendered from the live build
            </span>
            <Link
              href="/plates"
              className="inline-flex items-center min-h-11 sm:min-h-10 font-mono text-xs-tight tracking-wider uppercase text-brand-primary underline underline-offset-4 transition-colors"
            >
              All Plates →
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[2px] bg-fd-border border border-fd-border">
          <div className="bg-fd-background">
            <div className="bg-fd-muted h-[150px] grid place-items-center relative">
              <span className="absolute top-2 left-[10px] font-mono text-xs-tight text-fd-muted-foreground tracking-wider">
                PL. 01
              </span>
              <Button variant="primary" size="md">
                Primary action
              </Button>
            </div>
            <div className="px-3 py-3 pb-3">
              <b className="block text-xs-tight font-semibold mb-1">유일한 채움면</b>
              <span className="font-mono text-xs-tight text-fd-muted-foreground tracking-wide">
                radius 4 · ink on paper
              </span>
            </div>
          </div>

          <div className="bg-fd-background">
            <div className="bg-fd-muted h-[150px] grid place-items-center relative">
              <span className="absolute top-2 left-[10px] font-mono text-xs-tight text-fd-muted-foreground tracking-wider">
                PL. 02
              </span>
              <Button variant="secondary" size="md">
                Secondary
              </Button>
            </div>
            <div className="px-3 py-3 pb-3">
              <b className="block text-xs-tight font-semibold mb-1">되돌릴 수 있는 행동</b>
              <span className="font-mono text-xs-tight text-fd-muted-foreground tracking-wide">
                2px stem · no fill
              </span>
            </div>
          </div>

          <div className="bg-fd-background">
            <div className="bg-fd-muted h-[150px] grid place-items-center relative">
              <span className="absolute top-2 left-[10px] font-mono text-xs-tight text-fd-muted-foreground tracking-wider">
                PL. 03
              </span>
              <div className="flex gap-1" aria-label="Semantic color swatches">
                <i className="w-5 h-[42px] block border border-fd-border bg-[var(--mds-primitive-neutral-900)]" />
                <i className="w-5 h-[42px] block border border-fd-border bg-[var(--mds-primitive-gold-700)]" />
                <i className="w-5 h-[42px] block border border-fd-border bg-[var(--mds-primitive-yellow-500)]" />
                <i className="w-5 h-[42px] block border border-fd-border bg-[var(--mds-primitive-neutral-500)]" />
              </div>
            </div>
            <div className="px-3 py-3 pb-3">
              <b className="block text-xs-tight font-semibold mb-1">네 개의 의미 역할</b>
              <span className="font-mono text-xs-tight text-fd-muted-foreground tracking-wide">
                ink · brand · accent · muted
              </span>
            </div>
          </div>

          <div className="bg-fd-background">
            <div className="bg-fd-muted h-[150px] grid place-items-center relative">
              <span className="absolute top-2 left-[10px] font-mono text-xs-tight text-fd-muted-foreground tracking-wider">
                PL. 04
              </span>
              <span className="font-cinematic text-[28px] leading-none">가Aa</span>
            </div>
            <div className="px-3 py-3 pb-3">
              <b className="block text-xs-tight font-semibold mb-1">전시 64 / 본문 14</b>
              <span className="font-mono text-xs-tight text-fd-muted-foreground tracking-wide">
                serif display · sans UI
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Instrument: Live Component & Token Workbench */}
      <InstrumentWorkbench />

      {/* Motion Choreography: Live 2D Editorial Cadence Plate */}
      <MotionChoreographyPlate />

      {/* Errata: Architectural Decisions Summary */}
      <section
        id="errata"
        aria-labelledby="errata-heading"
        className="py-10 text-left"
      >
        <div className="flex flex-wrap justify-between items-baseline gap-2 mb-6">
          <div>
            <span className="font-mono text-xs-tight tracking-label uppercase text-brand-primary block mb-1.5">
              05 · Errata
            </span>
            <h3 id="errata-heading" className="text-[15px] font-semibold m-0 break-keep">
              결정과 번복의 기록
            </h3>
          </div>
          <Link
            href="/errata"
            className="inline-flex items-center min-h-11 sm:min-h-10 font-mono text-xs-tight tracking-wider uppercase text-brand-primary underline underline-offset-4 transition-colors"
          >
            Full Errata Ledger →
          </Link>
        </div>

        <div className="divide-y divide-[var(--color-fd-border)] border-y border-fd-border">
          {ERRATA_HIGHLIGHTS.map((item) => (
            <div
              key={item.id}
              className="py-4 grid grid-cols-1 md:grid-cols-[140px_1fr] gap-2 md:gap-6 items-baseline"
            >
              <div className="font-mono text-xs-tight text-fd-muted-foreground">
                <span className="text-brand-primary font-semibold">
                  {item.id}
                </span>{' '}
                · {item.date}
              </div>
              <div>
                <div className="text-sm-tight font-semibold text-fd-foreground mb-1">
                  {item.title}
                </div>
                <p className="text-sm-tight leading-[1.7] text-text-secondary m-0 break-keep">
                  {item.note}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </SpecimenShell>
  );
}
