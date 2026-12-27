import Link from 'next/link';
import { SpecimenShell } from '@/components/specimen/SpecimenShell';
import { ErrataComparator } from '@/components/errata/ErrataComparator';

const DECISIONS = [
  {
    id: '0020',
    date: '2026-12',
    title: 'MDS v0.3 Experiential — 2-Pill IA · DAY/NIGHT 키라인 도면 · 85% 텐션 모션 문법',
    status: 'ACCEPTED',
    summary:
      'design.sonagi.space를 ED. 06 체험형 표본집으로 개편하고 상단 IA를 Specimen ↔ Docs 2-필 토글과 DAY(#FBF9F5)·NIGHT(#111318 / #F4F2EC / #EAB308 키라인 그리드) 1클릭 전환으로 압축했다. 4×2 인터랙티브 벤토 8계, /docs 라이브 컴포넌트·파운데이션 시각 색인, 404 홀씨 정원을 추가하고 2px 주 선·1px 헤어라인·4px 곡률·6px 베이스라인·#9e5a03/#EAB308 앰버 규격을 토큰과 문서에 통일했다.',
  },
  {
    id: '0019',
    date: '2026-12',
    title: 'Atelier 3막 디지털 갤러리 설치 확정 및 Figma Core Kit 변수 JSON 정본화',
    status: 'ACCEPTED',
    summary:
      'atelier.sonagi.space를 Sonagi Parasol · Wind Flip · 14° Crescent / Montgolfier Balloon 3막 순수 디지털 갤러리 설치(무대 유틸리티 크롬 0%, 파빌리온 80/20 입력축 제어)로 잠그고, Sonagi Design System V3를 Mindulle Design System Core Kit로 동기화하기 위한 결정론적 293개 토큰 Figma Variables JSON(packages/tokens/dist/figma-variables.json)을 @mindulle/tokens 빌드에 편입했다.',
  },
  {
    id: '0018',
    date: '2026-12',
    title: '4-Surface 역할 분리 및 4대 매체 시각·모션 문법 경계 수립',
    status: 'ACCEPTED',
    summary:
      'design(Product UI · 150ms), blog(Editorial Web Broadsheet), check(Zero-AI Utilitarian Workbench), atelier(Motion Graphics 85% 텐션 · 60ms 스태거 + 웹 20% 입력축) 4개 표면의 역할과 장식·모션 문법을 분리하고, Game UI/VFX 문법(가산 블룸·45° 모따기·테크 브래킷)의 유입을 전면 차단했다.',
  },
  {
    id: '0017',
    date: '2026-12',
    title: 'Option 1 (THE SINGLE SEED / PARASOL) + Option 2 (OPEN DIAL) 정본 심볼·인장 통일',
    status: 'ACCEPTED',
    summary:
      '기존 Floating Pappus 파비콘과 비대칭 돛 MindulleLogo를 폐기하고, mindulle-brand 정본인 Option 1(외부 돔 아크 + 내부 헤어라인 에코 + 2px 수직 줄기 + 웜 앰버 씨앗 도트)과 Option 2(OPEN DIAL 8축 인장)로 @mindulle/ui, 파비콘, 마스트헤드(ED. 05 · v0.2.0)를 통일했다.',
  },
  {
    id: '0016',
    date: '2026-11',
    title: '브랜드 스튜디오와 디자인 시스템 문서의 분리',
    status: 'ACCEPTED',
    summary:
      'docs/brand 아키타입 규정에 따라 디자인 시스템 문서는 매거진 아키타입 간행물(MINDULLE SPECIMEN)로 운영한다.',
  },
  {
    id: '0013',
    date: '2026-10',
    title: '민들레 디자인 시스템(MDS) 리브랜딩',
    status: 'ACCEPTED',
    summary: '브랜드 접두어를 --sng-에서 --mds-로 이관하되 하위 호환 alias를 유지한다.',
  },
  {
    id: '0010',
    date: '2026-09',
    title: 'GitHub Packages 기반 단일 배포 파이프라인 통합',
    status: 'ACCEPTED',
    summary:
      '@mindulle/tokens, @mindulle/ui, @mindulle/icons의 토큰 빌드와 릴리스를 단일 워크플로로 통합했다.',
  },
  {
    id: '0006',
    date: '2026-08',
    title: '야간판(Night edition) 회색돌 다크 팔레트 확정',
    status: 'ACCEPTED',
    summary:
      '순수 검정(#000000) 대신 청회색 돌(#12151d)과 민들레 골드(#ffc837)를 적용해 WCAG AA 대비를 확보했다.',
  },
  {
    id: '0003',
    date: '2026-08',
    title: '블러 그림자 폐기 및 2px 보더 위계',
    status: 'ACCEPTED',
    summary:
      '다크 모드(#12151d)에서 인지되지 않는 소프트 섀도우를 제거하고 2px 실선과 표면 명도 차이로 층위를 표현한다.',
  },
  {
    id: '0002',
    date: '2026-08',
    title: '타이포그래피 스케일 재정의',
    status: 'ACCEPTED',
    summary:
      '전시용 세리프(Cormorant Garamond · Noto Serif KR)와 실무 UI 산세리프(Pretendard · Inter)의 역할을 분리했다.',
  },
  {
    id: '0001',
    date: '2026-08',
    title: '색상 체계 재정의 (웜 스톤 & 앰버 골드)',
    status: 'ACCEPTED',
    summary:
      '초기 블루 계열을 폐기하고 웜 스톤(#fbfbfa) 바탕에 앰버 골드(#9e5a03 / #ffc837) 단일 브랜드 축으로 수렴했다.',
  },
];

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
          시스템의 결정과 번복은 삭제하지 않고 공개 기록에 남깁니다. 시각적 검증 이력은{' '}
          <Link
            href="/docs/portfolio/visual-qa"
            className="text-[var(--color-fd-foreground)] underline underline-offset-4"
          >
            Visual QA
          </Link>
          에서 이어집니다.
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
          {DECISIONS.map((d) => (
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
                  {d.title}
                </h2>
                <p className="text-sm-tight leading-[1.72] text-[var(--mds-color-text-secondary)] m-0 break-keep">
                  {d.summary}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </SpecimenShell>
  );
}
