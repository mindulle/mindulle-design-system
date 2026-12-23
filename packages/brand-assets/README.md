# @mindulle/brand-assets

## Mindulle Studio & Sonagi Tooling Suite Official Brand Kit

> **"겨울 끝, 민들레."** (At Winter's End, Dandelion.)  
> 민들레 스튜디오(Mindulle Studio)와 민들레 디자인 시스템(MDS)의 공식 시각 자산 패키지입니다. 마스터 인장, 심볼(Dark/Light), 파비콘은 **Option 1 (`THE SINGLE SEED`)** 정본 기하(Open Arc + Echo + 2px Stem + Burnished Amber Seed)로 동기화되어 있습니다.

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
│   ├── favicons/               # 파비콘 (favicon.svg, favicon-32.svg, favicon-16.svg)
│   ├── motifs/                 # 보태니컬 목판 모티프
│   ├── social_cards/           # 1200x630 OG 소셜 공유 카드 (dark/light)
│   └── mobile_artboard/        # 모바일 전용 캔버스 390x844
└── 05_guidelines/              # [W3C 토큰 및 브랜드 가이드]
    └── tokens-variables.css    # 전사 공통 CSS 변수
```

---

## 주요 규격 및 헌법

1. **Option 1 (`THE SINGLE SEED`)**: 마스터 인장, 심볼, 파비콘은 Calibrated Open Arc + Inner Hairline Echo + Architectural Vertical Stem + Burnished Amber Seed 점 기하를 유지합니다.
2. **Surface Adaptation**:
   - Dark Canvas: `#090B10` Ground / `#F5F0E6` Ivory Stroke / `#FFC852` Burnished Amber Seed
   - Light Paper: `#FAF8F5` Paper / `#161616` Deep Ink Stroke / `#B4690E` Burnished Amber Seed
3. **1X Clearspace**: 로고 및 인장 사방에 최소 1X 이상의 안전 여백을 필수 확보합니다.
4. **W3C Design Tokens**: `@mindulle/tokens`의 토큰 변수를 시스템 전반에 바인딩합니다.

---

_공식 단일 진실 공급원(SSOT): `mindulle/mindulle-design-system` & `mindulle/sonagi-portfolio` (`assets/brand/`)_
