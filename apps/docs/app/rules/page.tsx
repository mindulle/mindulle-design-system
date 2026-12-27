import Link from 'next/link';
import { SpecimenShell } from '@/components/specimen/SpecimenShell';
import { LawStressLab } from '@/components/rules/LawStressLab';

const ESSAYS = [
  {
    id: 'law-01',
    kicker: 'Law 01 — The Stem',
    title: '선은 2px, 그보다 얇으면 사라진다',
    lead: '1px는 사라진다. 밝기 60%의 노트북에서 사라지고, 검토용 덱에 들어가며 한 번 더 사라진다. 3px부터는 선이 정보보다 먼저 튀어나온다.',
    paragraphs: [
      '피그마에서 코드로, 코드에서 프로젝터로 옮겨가는 동안 형태를 유지하는 선 두께는 2px뿐이었다. 나머지 결정도 같은 기준을 따랐다 — 작업이 우리 손을 떠난 뒤에도 읽히는가.',
      '규칙은 문서가 아니라 토큰(--mds-border-base: 2px)에 산다. 산문으로만 존재하는 규칙은 다음 개발자가 선의를 가지고 어기는 규칙이다.',
    ],
    specs: [
      { k: 'Token', v: '--mds-border-base' },
      { k: 'Value', v: '2px solid' },
      { k: 'Divider', v: '1px subtle hairline' },
      { k: 'Counter-example', v: 'shadow-sm / blur' },
    ],
  },
  {
    id: 'law-02',
    kicker: 'Law 02 — Weathered Radius',
    title: '4px는 1x 화면에서 의도적으로 보이는 최소의 부드러움이다',
    lead: '과도한 알약(Pill)이나 인위적 직각이 아니라, 0px의 날카로움과 12px의 둥글림 사이를 잡은 단정한 4px 곡률.',
    paragraphs: [
      '0px 직각은 화면 밀도가 높아질수록 경직되어 보이고, 12px 이상의 큰 라운드는 정보의 모서리를 뭉개 카드를 장난감처럼 만든다.',
      '버튼과 입력 필드, 카드의 기본 곡률을 4px로 고정하되 상태 배지(Pill)에만 9999px를 허용한다. 형태만으로 행동과 상태 메타데이터를 구별하기 위함이다.',
    ],
    specs: [
      { k: 'Default', v: '4px (--mds-radius-sm)' },
      { k: 'Container max', v: '6px (--mds-radius-base)' },
      { k: 'Forbidden', v: '>= 8px on cards' },
      { k: 'Pill exception', v: 'Badge status only' },
    ],
  },
  {
    id: 'law-03',
    kicker: 'Law 03 — Dual Matrix',
    title: '주간판과 야간판은 색을 반전하지 않고 역할을 매핑한다',
    lead: '단순한 CSS invert는 종이의 따뜻함과 야간판의 대비를 동시에 망가뜨린다. W3C DTCG 2-Tier 토큰이 유일한 해법이다.',
    paragraphs: [
      '주간판(Day edition)은 웜 페이퍼(#FBF9F5) 위에서 잉크(#161616)와 앰버(#9e5a03)로 인쇄된다. 야간판(Night edition)은 키라인 캔버스(#111318) 위에서 크리스프 잉크(#F4F2EC)와 앰버(#EAB308)로 발광한다.',
      '모든 컴포넌트는 hex 값을 직접 알지 못한다. 오직 --mds-color-background-base와 --mds-color-brand-primary 같은 의미 역할만 참조한다.',
    ],
    specs: [
      { k: 'Day base', v: '#FBF9F5 / #161616' },
      { k: 'Night base', v: '#111318 / #F4F2EC' },
      { k: 'Amber (Day/Night)', v: '#9e5a03 / #EAB308' },
      { k: 'Contrast floor', v: 'WCAG AA (>= 4.5:1)' },
    ],
  },
  {
    id: 'law-04',
    kicker: 'Typography — Korean Editorial Setting',
    title: '한글 본문은 양끝 정렬을 금지한다',
    lead: '영문 브로드시트의 justify는 음절과 하이픈을 전제로 작동한다. 어절 단위인 한국어에 justify를 걸면 강물이 터진 듯 자간이 벌어진다.',
    paragraphs: [
      'MINDULLE SPECIMEN의 한국어 본문은 text-align: left, word-break: keep-all, hyphens: none을 강제한다. 행간은 영문(1.66)보다 넓은 1.72~1.80을 쓴다.',
      '제목과 전시 활자는 세리프(Cormorant Garamond · Noto Serif KR)가 맡고, UI와 본문은 산세리프(Pretendard · Inter)가 맡아 역할이 섞이지 않게 분리한다.',
    ],
    specs: [
      { k: 'Alignment', v: 'text-align: left' },
      { k: 'Line break', v: 'word-break: keep-all' },
      { k: 'Line height', v: '1.72 – 1.80' },
      { k: 'Drop cap', v: 'Forbidden in Magazine' },
    ],
  },
  {
    id: 'law-05',
    kicker: 'Archetype — 4-Surface Role Separation',
    title: '네 개의 표면은 각자의 매체 문법을 지킨다',
    lead: '민들레 생태계의 네 공개 표면이 같은 2px 줄기와 앰버 혈통을 공유하되 판형과 문법을 달리하는 이유.',
    paragraphs: [
      '디자인 시스템(design.sonagi.space)은 293개 토큰과 22종 도판을 전시하는 Product UI / Specimen 매거진이고, 블로그(blog.sonagi.space)는 긴 글을 읽는 Editorial Web 신문(Broadsheet)이다.',
      '팩트체크 도구(check.sonagi.space)는 AI 장식 없는 Zero-AI 실용 워크벤치이며, 아틀리에(atelier.sonagi.space)는 Sonagi Parasol · Wind Flip · 14° Crescent / Montgolfier Balloon 3막으로 구성된 순수 디지털 갤러리 설치(무대 유틸리티 크롬 0%)다.',
    ],
    specs: [
      { k: 'design.sonagi.space', v: 'Product UI · 293 tokens · 22 plates' },
      { k: 'blog.sonagi.space', v: 'Editorial Web · Broadsheet' },
      { k: 'check.sonagi.space', v: 'Zero-AI Utilitarian Workbench' },
      { k: 'atelier.sonagi.space', v: '3-Act Gallery · 0% stage chrome' },
    ],
  },
  {
    id: 'law-06',
    kicker: 'Grammar — 4-Medium Visual & Motion Boundaries',
    title: '프로덕트 UI, 에디토리얼, 모션, 게임의 문법을 섞지 않는다',
    lead: '같은 선·빛·배지·전환이라도 매체 문법이 섞이는 순간 어색하고 촌스러운 인상이 생긴다. 구현 전 화면의 1순위 매체를 먼저 잠근다.',
    paragraphs: [
      '프로덕트 UI(design · check)는 150ms 단발 색·투명도 전환과 Quiet depth 배지를 쓰며 오버슈트와 발광을 금지한다. 에디토리얼 웹(blog · 파빌리온 관제 프레임)은 스크롤·포인터 입력축(lerp)과 건축 축선, 70% 이상 어둠 밀도를 지킨다.',
      '모션그래픽(atelier 3막 무대)은 cubic-bezier(0.16, 1, 0.3, 1) 85% 텐션과 60ms 스태거, 매치컷·트랙매트 와이프를 쓰되 타임라인 강제 재생 대신 사용자 입력축으로 제어한다. 게임 UI/VFX의 0ms 히트스톱·45° 모따기·테크 브래킷·가산 블룸은 MDS와 에디토리얼 표면에 유입을 금지한다.',
    ],
    specs: [
      { k: 'Product UI', v: '150ms · no overshoot / no glow' },
      { k: 'Editorial Web', v: 'Input-scrubbed lerp · 80/20 rule' },
      { k: 'Motion Graphics', v: 'cubic-bezier(0.16,1,0.3,1) · 60ms' },
      { k: 'Game UI / VFX', v: '0ms / bloom / chamfer (excluded)' },
    ],
  },
];

const MEDIUM_GRAMMAR = [
  {
    medium: '01 · Product UI',
    surfaces: 'design.sonagi.space · check.sonagi.space',
    timing: '150ms 단발 감속 (오버슈트 금지)',
    ornament: '1px 헤어라인 · 2px 스템 · 4px 곡률 · Quiet depth 6px 도트',
    forbidden: '호버 이동·바운스 · 발광(Glow) · 컬러 알약 배지 남발',
  },
  {
    medium: '02 · Editorial Web',
    surfaces: 'blog.sonagi.space · 아틀리에 관제 프레임',
    timing: '스크롤·포인터 lerp 감쇠 · 250ms 전환',
    ornament: '건축 축선 · 01/04 스탬프 · FIG. 캡션 · 미세 림라이트',
    forbidden: '자동 강제 컷 전환 · 가산 블룸 뭉침 · HUD 프레임',
  },
  {
    medium: '03 · Motion Graphics',
    surfaces: 'atelier.sonagi.space 3막 무대 (파빌리온 80/20)',
    timing: 'cubic-bezier(0.16, 1, 0.3, 1) 85% 텐션 · 60ms 스태거',
    ornament: '매치컷 · 트랙매트 와이프(0→300%) · Trim Path 궤적선',
    forbidden: '키비주얼 무대 위 대시보드 배지·툴팁·KPI 박스',
  },
  {
    medium: '04 · Game UI / VFX',
    surfaces: '외부 전용 경계 (MDS·에디토리얼 제외)',
    timing: '0ms 즉발 트리거 · 히트스톱 30–60ms',
    ornament: '45° 모따기(chamfer) · 테크 브래킷 · 가산 블룸 · 색수차',
    forbidden: '민들레 디자인 시스템 및 에디토리얼 표면 유입 전면 금지',
  },
];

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
          규칙을 스펙 표로 나열하지 않고 왜 그 값이어야만 했는지 논증하는 여섯 편의 에세이와 4대
          매체 시각·모션 문법 경계. 실무 토큰 레퍼런스는{' '}
          <Link
            href="/docs/foundations/colors"
            className="text-[var(--color-fd-foreground)] underline underline-offset-4"
          >
            /docs/foundations
          </Link>
          에서 이어집니다.
        </p>
      </section>

      <section
        aria-label="Law Stress-Test Playground"
        className="py-8 border-b border-fd-border text-left"
      >
        <LawStressLab />
      </section>

      <div className="divide-y divide-[var(--color-fd-border)]">
        {ESSAYS.map((essay) => (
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
                {essay.title}
              </h2>
              <p className="text-[16px] leading-[1.75] text-[var(--color-fd-foreground)] max-w-[46ch] m-0 mb-4 font-medium break-keep">
                {essay.lead}
              </p>
              <div className="text-sm-tight leading-[1.8] text-[var(--mds-color-text-secondary)] max-w-[48ch] space-y-3 break-keep [hyphens:none]">
                {essay.paragraphs.map((p, idx) => (
                  <p key={idx} className="m-0">
                    {p}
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
        ))}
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
              4대 매체 시각·장식·모션 경계표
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
          {MEDIUM_GRAMMAR.map((row) => (
            <div
              key={row.medium}
              className="rounded-sm border-2 border-fd-border bg-fd-background p-5 flex flex-col gap-3"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-fd-border pb-2.5">
                <h3 className="font-mono text-sm-tight font-semibold text-brand-primary m-0">
                  {row.medium}
                </h3>
                <span className="font-mono text-xs-tight text-fd-muted-foreground">
                  {row.surfaces}
                </span>
              </div>
              <dl className="m-0 space-y-2.5 text-sm-tight">
                <div>
                  <dt className="font-mono text-xs-tight uppercase tracking-wider text-fd-muted-foreground mb-0.5">
                    Timing &amp; Easing
                  </dt>
                  <dd className="m-0 font-mono text-xs-tight text-fd-foreground break-keep">
                    {row.timing}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-xs-tight uppercase tracking-wider text-fd-muted-foreground mb-0.5">
                    Allowed Ornament
                  </dt>
                  <dd className="m-0 text-xs-tight leading-relaxed text-text-secondary break-keep">
                    {row.ornament}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-xs-tight uppercase tracking-wider text-fd-muted-foreground mb-0.5">
                    Strict Boundary (Forbidden)
                  </dt>
                  <dd className="m-0 text-xs-tight leading-relaxed text-text-secondary break-keep">
                    {row.forbidden}
                  </dd>
                </div>
              </dl>
            </div>
          ))}
        </div>
      </section>
    </SpecimenShell>
  );
}
