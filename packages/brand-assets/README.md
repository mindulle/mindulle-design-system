# @mindulle/brand-assets

## Mindulle Studio & Sonagi Tooling Suite Official Brand Kit (Single Public SSOT)

> **"겨울 끝, 민들레."** (At Winter's End, Dandelion.)  
> `@mindulle/brand-assets`는 민들레 스튜디오(Mindulle Studio)와 민들레 디자인 시스템(MDS)의 **유일한 공개 브랜드 킷 단일 진실 공급원(Single Public Brand Kit SSOT)**입니다. 마스터 인장과 심볼(Dark/Light)은 **Option 1 (`THE SINGLE SEED`)** 정본 기하(Open Arc + Echo + Stem + Burnished Amber Seed)를 따르며, 파비콘은 **ED. 06 2-Tier Favicon Standard** (Layer 1 Mindulle Public Surfaces = **Warm-Cotton Paper Tile `#FBF9F5`** / Layer 2 Sonagi Internal Tools & Apps = **Dark-Ink Tile `#111318`**)로 관리합니다.

---

## SSOT 정책 (Single Public Brand Kit SSOT)

- **단일 공개 정본**: 공개 배포되는 모든 브랜드 벡터 자산(마스터 인장, 락업, 제품 BI, 파비콘, 모티프, 소셜 카드, 가이드라인)은 `mindulle/mindulle-design-system` 저장소의 `packages/brand-assets` (`@mindulle/brand-assets`)를 유일한 공개 SSOT로 관리합니다.
- **레거시 `mindulle-brand` 통합 및 아카이브**: 기존 독립 저장소였던 `mindulle-brand`는 아카이브되었으며, 공개 브랜드 킷 정본 자산은 모두 `@mindulle/brand-assets`로 통합되었습니다.
- **비공개 운영 기록 분리**: 비공개 운영 메모, 브랜드 의사결정 초안 및 내부 워크플로우 기록은 공개 패키지에 두지 않고 `llm-wiki`에서만 관리합니다.

---

## 디렉토리 구조 (5대 정규 디렉토리)

```text
packages/brand-assets/
├── 01_master_seal/             # [CI 마스터 인장 & 심볼 — THE SINGLE SEED]
│   ├── dark/                   # 다크 캔버스 전용 인장 및 심볼 (.svg, .png, .pdf, .vectorcraft)
│   └── light/                  # 라이트 웜 페이퍼 전용 인장 및 심볼 (.svg, .png, .vectorcraft)
├── 02_lockups/                 # [The Trinity 공식 조합형]
│   └── horizontal/             # 가로형 락업 (dark/light, .svg, .png, .pdf)
├── 03_product_bi/              # [소나기 도구군 32px 선화 BI]
│   ├── sonagi-draw/            # 협업 화이트보드 캔버스
│   ├── sonagi-anvil/           # 알고리즘 TDD 훈련 엔진
│   ├── sonagi-graph/           # AI 거버넌스 파이프라인
│   ├── sonagi-rag/             # 옵시디언 지식 검색 엔진
│   └── sonagi-bi-icons-showcase.*
├── 04_touchpoints/             # [실무 접점 템플릿]
│   ├── favicons/               # 2-Tier 파비콘 (Layer 1 정본: favicon.svg 64px, favicon-32.svg, favicon-16.svg / Layer 2 참조: favicon-dark-tile.svg)
│   ├── motifs/                 # 보태니컬 목판 모티프
│   ├── social_cards/           # 1200x630 OG 소셜 공유 카드 (dark/light)
│   └── mobile_artboard/        # 모바일 전용 캔버스 390x844
└── 05_guidelines/              # [W3C 토큰 및 브랜드 가이드]
    └── tokens-variables.css    # 전사 공통 CSS 변수
```

---

## 주요 규격 및 헌법

1. **Option 1 (`THE SINGLE SEED`)**: 마스터 인장과 심볼은 Calibrated Open Arc + Inner Hairline Echo + Architectural Vertical Stem + Burnished Amber Seed 점 기하를 유지합니다.
2. **2-Tier Favicon Standard (ED. 06)**:
   - **Layer 1 — Mindulle Public Surfaces** (`design.sonagi.space`, `atelier.sonagi.space`, `blog.sonagi.space` 등 공개 브랜드 표면): **Warm-Cotton Paper Tile** (`#FBF9F5` 둥근 사각 타일 `rx="14"`, `2.4px` `#161616` 82% 보더, `#161616` `4.2px` 오픈 아크 + 스템, `#D97706` 앰버 씨앗 도트). `04_touchpoints/favicons/favicon.svg`는 `apps/docs/public/favicon.svg`와 동일한 64×64 정본이며, `favicon-32.svg` 및 `favicon-16.svg`도 동일 규격으로 스케일링합니다.
   - **Layer 2 — Sonagi Internal Tools / Apps** (소나기 도구군 및 내부 워크벤치·앱 표면): **Dark-Ink Tile** (`#111318` 둥근 사각 타일 `rx="14"`, `1.5px` `#F5F0E6` 14% 라이트 보더, `#F5F0E6` `4.2px` 오픈 아크 + 스템, `#FFC852` 앰버 씨앗 도트). 참조 템플릿은 `04_touchpoints/favicons/favicon-dark-tile.svg`에 유지합니다.
3. **Surface Adaptation**:
   - Layer 1 Warm-Cotton Tile (Public Surfaces): `#FBF9F5` Ground (`#161616` 0.82 `2.4px` Border) / `#161616` Deep Ink Stroke / `#D97706` Amber Seed
   - Layer 2 Dark-Ink Tile (Sonagi Tools & Apps): `#111318` Ground (`#F5F0E6` 0.14 `1.5px` Hairline Border) / `#F5F0E6` Ivory Stroke / `#FFC852` Burnished Amber Seed
   - Light Paper (Master Seal / Lockups): `#FAF8F5` Paper / `#161616` Deep Ink Stroke / `#B4690E` Burnished Amber Seed
4. **1X Clearspace**: 로고 및 인장 사방에 최소 1X 이상의 안전 여백을 필수 확보합니다.
5. **W3C Design Tokens**: `@mindulle/tokens`의 토큰 변수를 시스템 전반에 바인딩합니다.

---

_공식 단일 공개 진실 공급원(Single Public Brand Kit SSOT): `mindulle/mindulle-design-system` (`packages/brand-assets`, `@mindulle/brand-assets`)_
