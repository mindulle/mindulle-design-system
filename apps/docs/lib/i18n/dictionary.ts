import type { MdsLang } from './lang';

export const BRAND_TITLE = {
  ko: '민들레 디자인 시스템 (MDS)',
  en: 'Mindulle Design System (MDS)',
} as const;

export const ROUTE_TITLES: Record<string, Record<MdsLang, string>> = {
  '/': {
    ko: '민들레 디자인 시스템 (MDS) — 공식 문서',
    en: 'Mindulle Design System (MDS) — Specimen & Documentation',
  },
  '/rules': {
    ko: '조형 법칙 (Rules) | 민들레 디자인 시스템 (MDS)',
    en: 'The Rules, Argued | Mindulle Design System (MDS)',
  },
  '/plates': {
    ko: '컴포넌트 도판 (Plates) | 민들레 디자인 시스템 (MDS)',
    en: 'Component Plates | Mindulle Design System (MDS)',
  },
  '/errata': {
    ko: '결정 기록 (Errata) | 민들레 디자인 시스템 (MDS)',
    en: 'Errata Ledger | Mindulle Design System (MDS)',
  },
  '/docs': {
    ko: 'Quickstart | 민들레 디자인 시스템 (MDS)',
    en: 'Quickstart | Mindulle Design System (MDS)',
  },
};

export function normalizePathname(pathname: string): string {
  return pathname.length > 1 ? pathname.replace(/\/+$/, '') : '/';
}

export function resolveDocumentTitle(
  pathname: string,
  lang: MdsLang,
  originalTitle: string
): string {
  const normalized = normalizePathname(pathname);
  const direct = ROUTE_TITLES[normalized];
  if (direct) return direct[lang];

  if (lang === 'ko') {
    return originalTitle || ROUTE_TITLES['/'].ko;
  }

  if (originalTitle.includes(BRAND_TITLE.ko)) {
    return originalTitle.replace(BRAND_TITLE.ko, BRAND_TITLE.en);
  }
  return originalTitle || ROUTE_TITLES['/'].en;
}

export const CHROME_COPY = {
  ko: {
    primaryNavLabel: 'Primary',
    langGroupLabel: '언어 선택',
    langKoLabel: '한국어로 전환',
    langEnLabel: 'Switch to English',
    themeDayLabel: 'DAY 테마 활성 — 클릭하면 NIGHT로 전환',
    themeNightLabel: 'NIGHT 테마 활성 — 클릭하면 DAY로 전환',
    footerNextEdition: 'Edition 06 — 경험으로 검증하는 표본집과 실무 레퍼런스.',
    footerCaseStudies: '케이스 스터디',
  },
  en: {
    primaryNavLabel: 'Primary navigation',
    langGroupLabel: 'Language switcher',
    langKoLabel: 'Switch to Korean',
    langEnLabel: 'Switch to English',
    themeDayLabel: 'DAY theme active — click to switch to NIGHT',
    themeNightLabel: 'NIGHT theme active — click to switch to DAY',
    footerNextEdition: 'Edition 06 — Experiential specimen book and production reference.',
    footerCaseStudies: 'Case Studies',
  },
} as const;

export const HOME_COPY = {
  ko: {
    heroSubtitle: '세 개의 조형 법칙, 22개의 컴포넌트, 293개의 토큰을 직접 만지고 체험하는 표본집.',
    livingSeedLabel: 'THE SINGLE SEED — 바람에 살랑 기울고, 클릭하면 홀씨가 흩날립니다',
    bentoHeading: '만지면 드러나는 여덟 개의 표본',
    railRules: '여섯 편의 조형 법칙 에세이',
    railPlates: '22종 라이브 컴포넌트 도판',
    railErrata: '결정과 번복의 공개 기록',
  },
  en: {
    heroSubtitle: 'Experience 3 structural laws, 22 components, and 293 W3C tokens live.',
    livingSeedLabel:
      'THE SINGLE SEED — sways gently with your pointer and releases drifting seeds on click',
    bentoHeading: 'Eight Interactive Specimens',
    railRules: 'Six essays on structural form & grammar',
    railPlates: '22 live interactive component plates',
    railErrata: 'Public ledger of architectural decisions',
  },
} as const;

export const BENTO_COPY = {
  ko: {
    copyFailed: '복사 실패',
    motionLaunchLabel: '85% 텐션 모션 발사',
    motionCompareGroupLabel: '모션 비교 전환',
    colorFlipLabel: '85:15 색 비율 DAY / NIGHT 전환',
    typeButtonLabel: (current: string, next: string) =>
      `타입 패밀리 전환 — 현재 ${current}, 다음 ${next}`,
    typeActiveSuffix: '현재',
    iconCopyLabel: (name: string) => `${name} 아이콘 이름 복사`,
    errataToggleLabel: 'Errata 교정 전후 전환',
    uiButtonLabel: '실행',
    uiInputAriaLabel: 'MDS Input 미리보기',
    uiInputPlaceholder: '토큰 입력',
    uiInputDefault: '겨울 끝, 민들레',
  },
  en: {
    copyFailed: 'Copy failed',
    motionLaunchLabel: 'Launch 85% tension motion',
    motionCompareGroupLabel: 'Toggle motion easing comparison',
    colorFlipLabel: 'Toggle 85:15 color ratio between DAY and NIGHT',
    typeButtonLabel: (current: string, next: string) =>
      `Cycle type family — current ${current}, next ${next}`,
    typeActiveSuffix: 'Active',
    iconCopyLabel: (name: string) => `Copy ${name} icon name`,
    errataToggleLabel: 'Toggle Errata anti-pattern correction',
    uiButtonLabel: 'Trigger',
    uiInputAriaLabel: 'MDS Input preview',
    uiInputPlaceholder: 'Enter token',
    uiInputDefault: 'Mindulle Specimen',
  },
} as const;

export const RULES_COPY = {
  ko: {
    introBeforeLink:
      '규칙을 스펙 표로 나열하지 않고 왜 그 값이어야만 했는지 논증하는 여섯 편의 에세이와 4대 매체 시각·모션 문법 경계. 실무 토큰 레퍼런스는 ',
    introAfterLink: '에서 이어집니다.',
    grammarHeading: '4대 매체 시각·장식·모션 경계표',
    lab: {
      heading: '2px · 4px · 6px 스트레스 테스트',
      verdictCanonical: 'CANONICAL · MDS OK',
      verdictDeviation: 'DEVIATION · 규칙 이탈',
      resetButton: '정본으로 복원 (2·4·6)',
      sliderAria: (label: string) => `${label} 단계`,
      presetGroupAria: (label: string) => `${label} 프리셋`,
      sampleBody:
        '2px 주 선, 4px 둥근 모서리, 6px 베이스라인 그리드가 같은 리듬으로 맞물립니다.',
      sampleButton: '정본 확인',
      footerHelp:
        '슬라이더나 프리셋으로 선 두께·곡률·베이스라인을 직접 망가뜨려 보세요. 2·4·6에서만 카드·버튼·배지가 같은 조형 리듬으로 정렬됩니다.',
    },
    essays: [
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
    ],
    mediumGrammar: [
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
    ],
  },
  en: {
    introBeforeLink:
      'Six argued essays explaining why each structural constant exists—rather than simply listing spec tables—alongside our 4-medium visual and motion grammar boundaries. Production token specs continue in ',
    introAfterLink: '.',
    grammarHeading: '4-Medium Visual, Ornament & Motion Matrix',
    lab: {
      heading: '2px · 4px · 6px Stress Test',
      verdictCanonical: 'CANONICAL · MDS OK',
      verdictDeviation: 'DEVIATION · Off-spec',
      resetButton: 'Reset to Canonical (2·4·6)',
      sliderAria: (label: string) => `${label} step`,
      presetGroupAria: (label: string) => `${label} presets`,
      sampleBody:
        '2px structural stems, 4px weathered radius, and a 6px baseline grid lock into a single cadence.',
      sampleButton: 'Inspect Spec',
      footerHelp:
        'Break the border width, corner radius, or baseline grid with the sliders or presets. Only 2·4·6 keeps cards, buttons, and badges locked in visual harmony.',
    },
    essays: [
      {
        id: 'law-01',
        kicker: 'Law 01 — The Stem',
        title: 'Lines are 2px; anything thinner disappears',
        lead: '1px lines vanish on a laptop at 60% brightness and vanish again inside review decks. At 3px and above, borders shout louder than the content.',
        paragraphs: [
          'From Figma to code to a conference projector, 2px was the only stroke weight that held its geometry intact. Every other decision followed the same test: does it stay legible after leaving our hands?',
          'Rules live in tokens (--mds-border-base: 2px), never prose alone. A rule written only in documentation is one the next engineer will accidentally break with good intentions.',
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
        title: '4px is the smallest softening that reads as intentional on 1x displays',
        lead: 'Neither bloated pills nor brittle 0px corners—a disciplined 4px curve balances precision and warmth.',
        paragraphs: [
          '0px corners feel rigid as interface density climbs, while radii of 12px and above soften edges so much that data cards start looking like toys.',
          'Buttons, form inputs, and cards lock to 4px, reserving 9999px pills exclusively for status badges so geometry alone distinguishes actions from metadata.',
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
        title: 'Day and Night editions map semantic roles rather than inverting colors',
        lead: 'Naive CSS inversion destroys both warm paper texture and dark-mode contrast. W3C DTCG 2-tier semantic tokens are the only reliable solution.',
        paragraphs: [
          'Day edition prints dark ink (#161616) and amber (#9e5a03) on warm paper (#FBF9F5). Night edition illuminates crisp ink (#F4F2EC) and gold amber (#EAB308) on a keyline canvas (#111318).',
          'No component ever hardcodes hex values. Every surface references semantic roles such as --mds-color-background-base and --mds-color-brand-primary.',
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
        title: 'Korean body copy never uses full justification',
        lead: 'English broadsheet justification relies on syllable hyphenation. Applying justify to phrase-based Korean tears ugly rivers across every line.',
        paragraphs: [
          'MINDULLE SPECIMEN enforces text-align: left, word-break: keep-all, and hyphens: none for Korean copy, pairing it with a generous 1.72–1.80 line height.',
          'Display serifs (Cormorant Garamond · Noto Serif KR) carry editorial voice, while geometric sans (Pretendard · Inter) handles UI precision without crossing roles.',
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
        title: 'Four public surfaces honor their own medium grammar',
        lead: 'How the Mindulle ecosystem shares one 2px stem and amber lineage while tailoring layout and typography to each product role.',
        paragraphs: [
          'design.sonagi.space is a Product UI specimen magazine showcasing 293 tokens and 22 live plates, while blog.sonagi.space is an Editorial Web broadsheet built for long-form reading.',
          'check.sonagi.space operates as a zero-ornament utilitarian workbench, and atelier.sonagi.space is a three-act digital gallery installation with zero utility chrome on stage.',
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
        title: 'Never mix Product UI, Editorial, Motion, and Game grammar',
        lead: 'Even with identical strokes and colors, mixing medium grammars immediately feels off. Lock a screen’s primary medium before writing a single line of CSS.',
        paragraphs: [
          'Product UI (design · check) uses crisp 150ms color/opacity transitions and quiet-depth badges with zero overshoot or glow. Editorial Web (blog · atelier control frames) pairs pointer/scroll lerp damping with architectural axes.',
          'Motion Graphics (atelier 3-act stage) uses 85% tension cubic-bezier(0.16, 1, 0.3, 1), 60ms stagger, and track-matte wipes driven by user input. Game UI/VFX tropes—0ms hitstop, 45° chamfers, tech brackets, additive bloom—are strictly excluded from MDS.',
        ],
        specs: [
          { k: 'Product UI', v: '150ms · no overshoot / no glow' },
          { k: 'Editorial Web', v: 'Input-scrubbed lerp · 80/20 rule' },
          { k: 'Motion Graphics', v: 'cubic-bezier(0.16,1,0.3,1) · 60ms' },
          { k: 'Game UI / VFX', v: '0ms / bloom / chamfer (excluded)' },
        ],
      },
    ],
    mediumGrammar: [
      {
        medium: '01 · Product UI',
        surfaces: 'design.sonagi.space · check.sonagi.space',
        timing: '150ms crisp deceleration (zero overshoot)',
        ornament: '1px hairline · 2px stem · 4px radius · quiet-depth 6px dot',
        forbidden: 'Hover lift/bounce · glow · excessive colored pill badges',
      },
      {
        medium: '02 · Editorial Web',
        surfaces: 'blog.sonagi.space · Atelier control frame',
        timing: 'Scroll/pointer lerp damping · 250ms transitions',
        ornament: 'Architectural axes · 01/04 stamps · FIG. captions · subtle rim light',
        forbidden: 'Forced auto-cut playback · additive bloom · HUD chrome',
      },
      {
        medium: '03 · Motion Graphics',
        surfaces: 'atelier.sonagi.space 3-act stage (80/20 pavilion)',
        timing: 'cubic-bezier(0.16, 1, 0.3, 1) 85% tension · 60ms stagger',
        ornament: 'Match cuts · track-matte wipes (0→300%) · Trim Path lines',
        forbidden: 'Dashboard badges, tooltips, or KPI boxes on the key-visual stage',
      },
      {
        medium: '04 · Game UI / VFX',
        surfaces: 'External boundary only (excluded from MDS & Editorial)',
        timing: '0ms instant trigger · 30–60ms hitstop',
        ornament: '45° chamfers · tech brackets · additive bloom · chromatic aberration',
        forbidden: 'Strictly prohibited across MDS and editorial surfaces',
      },
    ],
  },
} as const;

export const PLATES_COPY = {
  ko: {
    indexHeading: (count: number) => `전체 컴포넌트 문서 색인 (${count}종)`,
    searchAriaLabel: '도판 검색',
    searchPlaceholder: '컴포넌트 이름 · 설명 · PL. 번호 검색',
    emptyMessage: '검색어나 카테고리에 맞는 도판이 없습니다.',
    motionSectionHeading: '85% 텐션 커브와 트랙 매트 모션 도판',
    motionReducedCaption:
      '감속 모션(prefers-reduced-motion: reduce) 활성 상태입니다. 공간 이동과 마스크 슬라이드를 즉시 해제하고 상태 변화만 유지합니다.',
    motionNormalCaption:
      '트랙 매트(overflow-hidden) 기준선 위로 60ms 간격으로 순차 등장합니다. transition-all 없이 transform·opacity 속성만 제어합니다.',
    motionStaggerHeadlines: [
      '선은 2px, 그보다 얇으면 사라진다',
      '모서리 4px, 딱딱하지도 둥글지도 않은 경계',
      '85% 텐션으로 도달하고 즉시 정지한다',
    ],
  },
  en: {
    indexHeading: (count: number) => `Complete Component Documentation Index (${count})`,
    searchAriaLabel: 'Search specimen plates',
    searchPlaceholder: 'Search component name, caption, or PL. number',
    emptyMessage: 'No specimen plates match your search or category filter.',
    motionSectionHeading: '85% Tension Curve & Track-Matte Motion Plate',
    motionReducedCaption:
      'Reduced motion (prefers-reduced-motion: reduce) is active. Spatial travel and mask slides are bypassed while preserving instant state transitions.',
    motionNormalCaption:
      'Lines enter sequentially on a 60ms stagger above the track-matte baseline (overflow-hidden), animating only transform and opacity without transition-all.',
    motionStaggerHeadlines: [
      'Lines are 2px; anything thinner disappears',
      '4px corners—neither brittle nor bloated',
      'Arrive with 85% tension and stop cleanly',
    ],
  },
} as const;

export const PLATE_TITLES_EN: Record<string, string> = {
  button: 'The sole solid fill surface',
  badge: 'Quiet-depth status indicator, never an action',
  card: 'Flat hierarchy without blur shadows',
  avatar: 'Initials fallback when imagery is absent',
  'list-item': 'Structured row with title, description & slots',
  input: 'Line-framed text entry with zero shadow',
  textarea: 'Multi-line prose field framed by a 2px stem',
  select: 'Native dropdown paired with a custom chevron',
  checkbox: '2px square grammar for multi-selection',
  radio: 'Full-round grammar for mutually exclusive choices',
  tabs: 'Peer-level view switching',
  accordion: 'Editorial disclosure panels',
  pagination: 'Tabular page navigation controls',
  'top-bar': 'Shared 3-zone desktop header',
  'mobile-header': '56px mobile title bar with menu trigger',
  'table-of-contents': 'Editorial section outline with amber active rail',
  modal: 'Focus-trapped dialog with Escape dismissal',
  toast: 'Non-blocking status notification',
  tooltip: 'Inverted micro-surface for brief hints',
  'hover-preview': 'Inline wiki-note preview without losing context',
  'mindulle-logo': 'Option 1 · THE SINGLE SEED / PARASOL master symbol',
  'sonagi-logo': 'Tier 3 editorial wordmark',
};

export const ERRATA_COPY = {
  ko: {
    introBeforeLink: '시스템의 결정과 번복은 삭제하지 않고 공개 기록에 남깁니다. 시각적 검증 이력은 ',
    introAfterLink: '에서 이어집니다.',
    comparator: {
      heading: '금지안을 누르면 정본으로 스냅됩니다',
      buttonAria: (title: string, stateLabel: string) => `${title} — 현재 ${stateLabel}, 클릭해 전환`,
      shadowDo: '2px 주선 · 그림자 0',
      shadowDont: 'Blur · 18px · 28px',
      emojiDo: '2px monochrome · currentColor',
      emojiDont: 'Color emoji · 플랫폼 가변',
      accentDo: '85 : 15 · 절제된 앰버',
      accentDont: '80 : 20 · 앰버 범람',
    },
    decisions: [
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
    ],
  },
  en: {
    introBeforeLink:
      'Architectural decisions and reversals are never erased—they remain in this public ledger. Visual verification logs continue in ',
    introAfterLink: '.',
    comparator: {
      heading: 'Click any anti-pattern to snap to the canonical rule',
      buttonAria: (title: string, stateLabel: string) =>
        `${title} — currently ${stateLabel}, click to toggle`,
      shadowDo: '2px stem · zero shadow',
      shadowDont: 'Blur · 18px · 28px',
      emojiDo: '2px monochrome · currentColor',
      emojiDont: 'Color emoji · OS-dependent',
      accentDo: '85 : 15 · restrained amber',
      accentDont: '80 : 20 · amber flood',
    },
    decisions: [
      {
        id: '0020',
        date: '2026-12',
        title: 'MDS v0.3 Experiential — 2-Pill IA · DAY/NIGHT Keyline Blueprint · 85% Tension Motion',
        status: 'ACCEPTED',
        summary:
          'Rebuilt design.sonagi.space as the ED. 06 experiential specimen book with a Specimen ↔ Docs 2-pill topbar and one-click DAY (#FBF9F5) / NIGHT (#111318 / #F4F2EC / #EAB308 keyline grid) switch. Added the 8-tile interactive bento, live /docs visual index, and 404 wind-seed page while unifying 2px stems, 4px radius, and 6px baseline tokens.',
      },
      {
        id: '0019',
        date: '2026-12',
        title: 'Atelier 3-Act Digital Gallery Lock & Canonical Figma Variables JSON',
        status: 'ACCEPTED',
        summary:
          'Locked atelier.sonagi.space as a three-act digital gallery installation with zero utility chrome on stage and integrated deterministic 293-token Figma Variables JSON generation into the @mindulle/tokens build.',
      },
      {
        id: '0018',
        date: '2026-12',
        title: '4-Surface Role Separation & 4-Medium Visual/Motion Grammar Boundaries',
        status: 'ACCEPTED',
        summary:
          'Separated visual and motion grammar across design (Product UI · 150ms), blog (Editorial Broadsheet), check (Zero-AI Workbench), and atelier (Motion Graphics · 85% tension), while blocking Game UI/VFX tropes.',
      },
      {
        id: '0017',
        date: '2026-12',
        title: 'Canonical Symbol & Seal Unification — Option 1 (THE SINGLE SEED) & Option 2 (OPEN DIAL)',
        status: 'ACCEPTED',
        summary:
          'Retired legacy marks and unified @mindulle/ui, favicons, and masthead branding around Option 1 (dome arc, 2px stem, warm amber seed dot) and Option 2 (8-axis Open Dial seal).',
      },
      {
        id: '0016',
        date: '2026-11',
        title: 'Separation of Brand Studio and Design System Documentation',
        status: 'ACCEPTED',
        summary:
          'Operates design system documentation as a magazine-archetype publication (MINDULLE SPECIMEN) under the brand archetype contract.',
      },
      {
        id: '0013',
        date: '2026-10',
        title: 'Mindulle Design System (MDS) Rebranding',
        status: 'ACCEPTED',
        summary:
          'Migrated CSS token prefixes from --sng- to --mds- while preserving backward-compatible aliases.',
      },
      {
        id: '0010',
        date: '2026-09',
        title: 'Unified GitHub Packages Release Pipeline',
        status: 'ACCEPTED',
        summary:
          'Consolidated token builds and releases for @mindulle/tokens, @mindulle/ui, and @mindulle/icons into a single CI/CD workflow.',
      },
      {
        id: '0006',
        date: '2026-08',
        title: 'Night Edition Slate Dark Palette Lock',
        status: 'ACCEPTED',
        summary:
          'Adopted slate charcoal (#12151d) and dandelion gold (#ffc837) over pure black to guarantee WCAG AA legibility.',
      },
      {
        id: '0003',
        date: '2026-08',
        title: 'Drop Shadow Retirement & 2px Border Hierarchy',
        status: 'ACCEPTED',
        summary:
          'Removed soft blur shadows that vanish in dark mode and replaced elevation with 2px borders and stepped surface luminance.',
      },
      {
        id: '0002',
        date: '2026-08',
        title: 'Typography Scale Redefinition',
        status: 'ACCEPTED',
        summary:
          'Separated display serifs (Cormorant Garamond · Noto Serif KR) from functional UI sans-serifs (Pretendard · Inter).',
      },
      {
        id: '0001',
        date: '2026-08',
        title: 'Color Architecture Pivot (Warm Stone & Amber Gold)',
        status: 'ACCEPTED',
        summary:
          'Retired early blue accents and converged on warm paper (#fbfbfa) with a single amber-gold brand axis (#9e5a03 / #ffc837).',
      },
    ],
  },
} as const;

export const NOT_FOUND_COPY = {
  ko: {
    quote: '“이 페이지는 바람에 날아가고 없습니다.”',
    body: 'THE SINGLE SEED 홀씨가 바람 궤적을 따라 흩어졌습니다. 주소를 확인하거나 표본집으로 돌아가 다시 탐색해 보세요.',
    backCta: '← Specimen 으로 돌아가기',
    windAria: '바람을 불어 홀씨 날리기',
    svgAria: '점선 바람 궤적을 따라 날아가는 THE SINGLE SEED 민들레 홀씨',
  },
  en: {
    quote: '“This page drifted away in the wind.”',
    body: 'The Single Seed pappus scattered along the wind arc. Check the URL or return to the specimen book to continue exploring.',
    backCta: '← Back to Specimen',
    windAria: 'Blow wind to launch dandelion seeds',
    svgAria: 'THE SINGLE SEED dandelion seeds drifting along a dotted wind arc',
  },
} as const;

export const DOCS_SIDEBAR_SECTIONS_EN: Record<string, string> = {
  '민들레 문서': 'Mindulle Docs',
  개요: 'Overview',
  '스튜디오 & 마스터 브랜드 북': 'Studio & Brand Book',
  포트폴리오: 'Portfolio',
  파운데이션: 'Foundations',
  '파운데이션 (Foundations)': 'Foundations',
  '컴포넌트 (Components)': 'Components',
  '기본 컴포넌트': 'Core Components',
  '입력 폼': 'Form Inputs',
  내비게이션: 'Navigation',
  '오버레이 및 표시': 'Overlays & Display',
};

export const PLATE_STAGE_COPY = {
  ko: {
    cardHeadline: '선으로만 층위를 만든다',
    listItemFirstTitle: '민들레 스튜디오 코어',
    listItemSecondTitle: 'W3C 시맨틱 토큰',
    textareaLabel: '변경 사유',
    textareaError: '필수 입력입니다.',
    textareaDescription: '릴리즈 노트에 그대로 반영됩니다.',
    textareaPlaceholder: '이번 변경의 이유를 적어 주세요.',
    selectLabel: '표면 단계',
    selectError: '유효하지 않은 값입니다.',
    selectDescription: '기본 표면은 Surface 입니다.',
    selectPlaceholder: '옵션을 선택하세요',
    checkboxLabel: '2px 획 기준 통과',
    checkboxDescription: '감사 루브릭 R8을 만족합니다.',
    checkboxDisabled: '비활성 상태',
    radioMagazine: '매거진 아키타입',
    radioBroadsheet: '브로드시트 아키타입',
    tabsOverview: '전체보기',
    tabsFoundations: '파운데이션',
    tabsComponents: '컴포넌트',
    accordionQ1: '민들레 디자인 시스템이란?',
    accordionA1: '2px 획과 4px 곡률을 헌법으로 삼는 실무 디자인 시스템입니다.',
    accordionQ2: 'W3C 토큰은 어떻게 공급되나요?',
    accordionA2: '@mindulle/tokens 패키지가 CSS Custom Properties로 주입합니다.',
    mobileHeaderTitle: '민들레 정원',
    mobileHeaderMenuLabel: '메뉴 열기',
    tocAriaLabel: '목차',
    tocItem1: '1. 디자인 철학',
    tocItem2: '2. 색상 시스템',
    tocItem3: '3. 타이포그래피',
    modalOpenButton: '모달 열기',
    modalHelper: 'Tab / Shift+Tab · Esc 로 닫힙니다',
    modalTitle: 'MDS 표준 모달',
    modalDescription: '백드롭·포커스 트랩·Escape 닫기가 기본 내장됩니다.',
    modalCancel: '취소',
    modalConfirm: '확인',
    modalBodyBeforeCode: '모달 본문은 ',
    modalBodyAfterCode: ' 슬롯에 들어갑니다.',
    toastTitle: '저장 완료',
    toastDescription: '변경 사항이 반영되었습니다.',
    tooltipContent: '검색',
    tooltipButton: '검색 (호버)',
    hoverBeforeLink: '자세한 내용은 ',
    hoverLinkText: 'MDS 공식 문서',
    hoverAfterLink: '에서 확인하세요.',
    hoverNoteTitle: '민들레 디자인 시스템',
    hoverNoteExcerpt: 'The True 2px Stem과 4px Weathered Radius가 적용된 공식 포털입니다.',
  },
  en: {
    cardHeadline: 'Hierarchy through lines alone',
    listItemFirstTitle: 'Mindulle Studio Core',
    listItemSecondTitle: 'W3C Semantic Tokens',
    textareaLabel: 'Reason for change',
    textareaError: 'This field is required.',
    textareaDescription: 'Published verbatim in release notes.',
    textareaPlaceholder: 'Describe why this change is needed.',
    selectLabel: 'Surface level',
    selectError: 'Invalid selection.',
    selectDescription: 'Default elevation is Surface.',
    selectPlaceholder: 'Choose an option',
    checkboxLabel: 'Passes 2px stem rule',
    checkboxDescription: 'Satisfies audit rubric R8.',
    checkboxDisabled: 'Disabled state',
    radioMagazine: 'Magazine archetype',
    radioBroadsheet: 'Broadsheet archetype',
    tabsOverview: 'Overview',
    tabsFoundations: 'Foundations',
    tabsComponents: 'Components',
    accordionQ1: 'What is Mindulle Design System?',
    accordionA1: 'A production design system anchored by 2px stems and 4px corners.',
    accordionQ2: 'How are W3C tokens delivered?',
    accordionA2: '@mindulle/tokens distributes them as CSS Custom Properties.',
    mobileHeaderTitle: 'Mindulle Garden',
    mobileHeaderMenuLabel: 'Open menu',
    tocAriaLabel: 'Table of contents',
    tocItem1: '1. Design Philosophy',
    tocItem2: '2. Color System',
    tocItem3: '3. Typography',
    modalOpenButton: 'Open modal',
    modalHelper: 'Tab / Shift+Tab · Press Esc to close',
    modalTitle: 'MDS Standard Modal',
    modalDescription: 'Includes backdrop, focus trap, and Escape dismissal out of the box.',
    modalCancel: 'Cancel',
    modalConfirm: 'Confirm',
    modalBodyBeforeCode: 'Modal body content renders inside the ',
    modalBodyAfterCode: ' slot.',
    toastTitle: 'Saved',
    toastDescription: 'Your changes have been applied.',
    tooltipContent: 'Search',
    tooltipButton: 'Search (hover)',
    hoverBeforeLink: 'See the ',
    hoverLinkText: 'MDS Documentation',
    hoverAfterLink: ' for full details.',
    hoverNoteTitle: 'Mindulle Design System',
    hoverNoteExcerpt: 'Official portal built with The True 2px Stem and 4px Weathered Radius.',
  },
} as const;

export const DOCS_TOC_HEADINGS_EN: Record<string, string> = {
  // Quickstart (/docs)
  '1. 패키지 설치': '1. Install Packages',
  '2. 글로벌 스타일 주입': '2. Import Global Styles',
  '3. 컴포넌트 사용': '3. Use Components',
  '4. 라이트 / 다크 모드 전환': '4. Day / Night Theme Switching',
  '다음 단계': 'Next Steps',
  // Components index (/docs/components)
  '기본 컴포넌트 (5)': 'Core Components (5)',
  '입력 폼 (5)': 'Form Inputs (5)',
  '내비게이션 (6)': 'Navigation (6)',
  '오버레이 및 표시 (6)': 'Overlays & Display (6)',
  // Shared component spec headings
  'Props 명세': 'Props Specification',
  '상태·사이즈': 'States & Sizes',
  토큰: 'Tokens',
  '사용 규칙': 'Usage Guidelines',
  "사용 규칙 (Do / Don't)": "Usage Guidelines (Do / Don't)",
  접근성: 'Accessibility',
  '변경 이력': 'Changelog',
  '슬롯 구조': 'Slot Structure',
  '조형 요소 구조 (Option 1 · THE SINGLE SEED Anatomy)':
    'Symbol Anatomy (Option 1 · THE SINGLE SEED)',
  '하위 호환성 (Backward Compatibility)': 'Backward Compatibility',
  // Foundations headings
  '색상 토큰': 'Color Tokens',
  '깊이 토큰': 'Elevation Tokens',
  '간격 토큰': 'Spacing Tokens',
  '모티프 토큰': 'Motif Tokens',
  '토큰 표': 'Token Table',
  '시각 표본': 'Visual Specimen',
  '시각 표본 — 인터랙티브 모션 도판': 'Visual Specimen — Interactive Motion Plate',
  '숫자 스케일': 'Numeric Scale',
  '코드 사용법': 'Code Usage',
  '기준 문서': 'Reference Documents',
  '역할별 조합': 'Role Combinations',
  상태: 'States',
  금지: 'Prohibited',
  예: 'Examples',
  'Core 25 네이밍 manifest': 'Core 25 Naming Manifest',
  '조형 헌법 (The 2px Icon Rules)': 'Form Constitution (The 2px Icon Rules)',
  '접근성 사용 규칙': 'Accessibility Guidelines',
  '1. Tailwind CSS 유틸리티 클래스': '1. Tailwind CSS Utility Classes',
  '2. CSS 변수 직접 호출': '2. Direct CSS Custom Properties',
  'Figma SSOT 동기화 현황': 'Figma SSOT Sync Status',
  // Brand & Portfolio headings
  '자산 선택표': 'Asset Selection Matrix',
  '최소 크기와 안전 여백': 'Minimum Size & Clear Space',
  '배경과 출력': 'Backgrounds & Output',
  'Figma Core Kit 변수 동기화 (Option B — Lightweight Master Kit)':
    'Figma Core Kit Variables Sync (Option B — Lightweight Master Kit)',
  '다운로드와 버전 고정': 'Downloads & Version Pinning',
  '허용되는 기본 사용': 'Permitted Standard Usage',
  '사전 승인이 필요한 사용': 'Usage Requiring Prior Approval',
  '표기와 전달': 'Attribution & Delivery',
  '승인 요청에 포함할 내용': 'What to Include in Approval Requests',
  'Chapter 01. 브랜드 영혼 & 상위 조형 언어 (House Style)':
    'Chapter 01. Brand Spirit & House Style',
  '1.1. 우리의 본질 (Core Manifesto)': '1.1. Core Manifesto',
  '1.2. 85:15 조형 헌법 (The 85:15 Rule)': '1.2. The 85:15 Rule',
  'Chapter 02. 보이스 & 톤앤매너 (Voice & Tone)': 'Chapter 02. Voice & Tone',
  '2.1. 정중한 경어체 원칙 (Respectful & Grounded)': '2.1. Respectful & Grounded',
  '2.2. 매체별 정보 밀도 원칙 (Medium-Specific Density)': '2.2. Medium-Specific Density',
  'Chapter 03. 블로그 전용 브로드시트 조판 규격 (Blog Archetype Spec)':
    'Chapter 03. Blog Broadsheet Archetype Spec',
  'Chapter 04. 마스터 심볼 & 인장 규격 (Option 1 + Option 2)':
    'Chapter 04. Master Symbol & Seal Spec (Option 1 + Option 2)',
  '3대 아키타입 비교 매트릭스': 'Three-Archetype Comparison Matrix',
  '아키타입이 쓰는 공통 토큰': 'Shared Archetype Tokens',
  '4-Surface 역할 분리 및 아키타입 적용 기준': '4-Surface Role Separation & Archetype Criteria',
  '한눈에 보는 결과': 'Results at a Glance',
  '1. 문제: 예쁜 화면을 넘어서는 일관성': '1. Problem: Consistency Beyond Visual Polish',
  '2. 원칙: 조형 헌법을 토큰과 컴포넌트에 연결': '2. Principles: Linking Form Laws to Tokens & UI',
  '3. 구현 사례': '3. Implementation Case Studies',
  '4. 결과와 공개 계약': '4. Outcomes & Public Contract',
  '검증 매트릭스': 'Verification Matrix',
  '상태별 점검': 'State-by-State Checks',
  '기본 상태': 'Default State',
  '좁은 화면': 'Narrow Viewports',
  '다크 모드': 'Dark Mode',
  '검증 요약': 'Verification Summary',
  '최종 브라우저 증거': 'Final Browser Evidence',
};

export const DOCS_CHROME_COPY = {
  ko: {
    tableAriaLabel: '문서 표',
  },
  en: {
    tableAriaLabel: 'Documentation table',
    koreanBodyBannerKicker: 'English Overview',
    koreanBodyBannerBody:
      'This detailed specification body is currently authored in Korean. Navigation, summaries, table of contents, and interactive previews are localized in English — or explore the English ',
    koreanBodyBannerQuickstart: 'Quickstart',
    koreanBodyBannerDivider: ' and ',
    koreanBodyBannerPlates: 'Component Plates',
    koreanBodyBannerEnd: '.',
  },
} as const;

export const DOCS_DESCRIPTIONS_EN: Record<string, string> = {
  '': 'Install and configure Mindulle Design System (MDS ED. 06 · v0.3.0) in your project.',
  brand: 'Unified visual constitution, editorial typography, tone, optical lockups, and print engineering.',
  'brand/assets': 'Official logos, lockups, product marks, and downloadable print/digital brand kits.',
  'brand/commercial-usage': 'Permitted, prohibited, approval, and attribution rules for Mindulle and Sonagi assets.',
  'brand/publication-archetypes': 'Editorial rules distinguishing Core, Magazine (Docs), and Broadsheet (Blog) layouts.',
  portfolio: 'End-to-end case study from design problem to production Mindulle Design System.',
  'portfolio/visual-qa': 'Public verification records across breakpoints, light/dark themes, typography, and accessibility.',
  'foundations/colors': 'W3C DTCG semantic color tokens and Day/Night dual contrast matrix.',
  'foundations/typography': 'Cinematic display serif pairing and The True 2px Stem typographic guidelines.',
  'foundations/spacing': '4px spatial grid, 6px baseline cadence, and semantic spacing tokens.',
  'foundations/radius': '4px weathered corner radius scale and component-level application rules.',
  'foundations/elevation': 'Three-level flat hierarchy built with 2px borders and surface luminance—zero blur shadows.',
  'foundations/motion': '100/150/250ms duration scale, 85% tension easing, and medium-specific motion rules.',
  'foundations/motifs': 'Botanical etching motifs, golden seed mark, and 2px architectural axis system.',
  'foundations/iconography': 'Interactive gallery of 25 monoline icons built on The True 2px Stem rule.',
  components: 'Complete index of all 22 production React components in @mindulle/ui.',
  'components/accordion': 'Disclosure panels for expanding and collapsing structured content.',
  'components/avatar': 'User profile thumbnail with automatic initials fallback.',
  'components/badge': 'Compact quiet-depth indicator for status and metadata tags.',
  'components/button': 'Primary, secondary, and danger interactive action triggers.',
  'components/card': 'Flat 2px-bordered container for grouping structured information.',
  'components/checkbox': 'Multi-selection control with checked and indeterminate states.',
  'components/hover-preview': 'Contextual wiki-note preview popover on link hover or focus.',
  'components/input': 'Single-line form text field with 2px border and error state.',
  'components/list-item': 'Structured list row with title, description, and leading/trailing slots.',
  'components/mindulle-logo': 'Official Option 1 (THE SINGLE SEED) master vector symbol.',
  'components/mobile-header': 'Compact 56px mobile header bar with title and menu button.',
  'components/modal': 'Accessible top-layer dialog with backdrop, focus trap, and Escape dismissal.',
  'components/pagination': 'Page navigator with tabular numerals and 40px tap targets.',
  'components/radio': 'Mutually exclusive single-choice option control.',
  'components/select': 'Native dropdown selector styled with 2px stem and custom chevron.',
  'components/sonagi-logo': 'Tier 3 editorial wordmark for tooling and infrastructure surfaces.',
  'components/table-of-contents': 'Section outline with active amber indicator rail.',
  'components/tabs': 'Peer-level view switcher with active bottom indicator.',
  'components/textarea': 'Multi-line text input with label, description, and error state.',
  'components/toast': 'Non-blocking status notification banner for feedback.',
  'components/tooltip': 'High-contrast hover/focus hint for compact controls.',
  'components/top-bar': 'Shared 3-zone desktop navigation bar (brand, nav, actions).',
};

export const VISUAL_INDEX_COPY = {
  ko: {
    componentsHeading: '라이브 컴포넌트 카드',
    foundationsHeading: '라이브 파운데이션 카드',
    viewDocsAria: (title: string) => `${title} 문서 보기`,
    openDialog: 'Dialog 열기',
    dialogDescription: '2px Stem과 4px Radius, 포커스 트랩을 갖춘 대화상자입니다.',
    dialogConfirm: '확인',
    dialogPreview: '라이브 미리보기',
    inputAria: 'Input 미리보기',
    inputPlaceholder: '입력값',
    inputDefault: '겨울 끝, 민들레',
    textareaAria: 'Textarea 미리보기',
    textareaDefault: '여러 줄 텍스트',
    selectAria: 'Select 미리보기',
    tabsAria: 'Tabs 미리보기',
    hoverExcerpt: 'W3C DTCG 기반 시맨틱 토큰 노트 미리보기',
    checkboxLabel: '토큰 동기화',
    toastTitle: '저장 완료',
    toastDescription: '토큰이 동기화되었습니다.',
    mobileMenuLabel: '메뉴 열기',
    tocAriaLabel: '목차',
    mindulleLogoAria: 'MindulleLogo 미리보기',
    sonagiLogoAria: 'SonagiLogo 미리보기',
  },
  en: {
    componentsHeading: 'Live Component Cards',
    foundationsHeading: 'Live Foundation Cards',
    viewDocsAria: (title: string) => `View ${title} documentation`,
    openDialog: 'Open Dialog',
    dialogDescription: 'Accessible dialog with 2px stem, 4px radius, and focus trap.',
    dialogConfirm: 'Confirm',
    dialogPreview: 'Live preview',
    inputAria: 'Input preview',
    inputPlaceholder: 'Enter value',
    inputDefault: 'Mindulle Specimen',
    textareaAria: 'Textarea preview',
    textareaDefault: 'Multi-line text specimen',
    selectAria: 'Select preview',
    tabsAria: 'Tabs preview',
    hoverExcerpt: 'W3C DTCG semantic token note preview',
    checkboxLabel: 'Sync tokens',
    toastTitle: 'Saved',
    toastDescription: 'Design tokens have been synchronized.',
    mobileMenuLabel: 'Open menu',
    tocAriaLabel: 'Table of contents',
    mindulleLogoAria: 'MindulleLogo preview',
    sonagiLogoAria: 'SonagiLogo preview',
  },
} as const;
