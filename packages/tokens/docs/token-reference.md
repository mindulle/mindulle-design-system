# MDS Token Reference

토큰의 정본은 `tokens/*.json`이고, `tokens/variables.css`·`dist/variables.css`는 `scripts/build.js`가 만드는 생성물입니다. 색·타이포·간격의 전체 표는 문서 사이트의 Foundations가 정본입니다.

| 영역   | 정본                                                                                                              |
| :----- | :---------------------------------------------------------------------------------------------------------------- |
| 색상   | [`apps/docs/content/docs/foundations/colors.mdx`](../../../apps/docs/content/docs/foundations/colors.mdx)         |
| 타이포 | [`apps/docs/content/docs/foundations/typography.mdx`](../../../apps/docs/content/docs/foundations/typography.mdx) |
| 간격   | [`apps/docs/content/docs/foundations/spacing.mdx`](../../../apps/docs/content/docs/foundations/spacing.mdx)       |
| 곡률   | [`apps/docs/content/docs/foundations/radius.mdx`](../../../apps/docs/content/docs/foundations/radius.mdx)         |
| 깊이   | [`apps/docs/content/docs/foundations/elevation.mdx`](../../../apps/docs/content/docs/foundations/elevation.mdx)   |
| 모션   | [`apps/docs/content/docs/foundations/motion.mdx`](../../../apps/docs/content/docs/foundations/motion.mdx)         |

## 1. 계층

- **Primitive** (`--mds-primitive-*`): 원시 값. UI에서 직접 참조하지 않습니다.
- **Semantic** (`--mds-color-*`, `--mds-space-*`): 의미 기반. 컴포넌트는 이 계층을 씁니다.
- **Component** (`--mds-component-*`): Semantic을 alias한 컴포넌트 전용 값.

`raw hex`는 Primitive에서만 허용합니다. Component는 반드시 Semantic을 거칩니다.

## 2. 모션 토큰

| 변수                  |                                  값 | 용도                         |
| :-------------------- | ----------------------------------: | :--------------------------- |
| `--mds-duration-fast` |                             `100ms` | 포커스·눌림 같은 즉각 피드백 |
| `--mds-duration-base` |                             `150ms` | 색·불투명도·테두리           |
| `--mds-duration-slow` |                             `250ms` | 이동·확대                    |
| `--mds-ease-default`  |      `cubic-bezier(0.4, 0, 0.2, 1)` | 색·불투명도 기본             |
| `--mds-ease-out`      |        `cubic-bezier(0, 0, 0.2, 1)` | 등장                         |
| `--mds-ease-in`       |        `cubic-bezier(0.4, 0, 1, 1)` | 퇴장                         |
| `--mds-ease-golden`   | `cubic-bezier(0.15, 0.85, 0.35, 1)` | 이동·확대(골든스냅)          |

- 이동은 `slow + golden`, 색·불투명도는 `base + default`, 등장은 `base + out`.
- 스케일 밖 지속시간과 `transition-all`은 금지합니다.

## 3. 깊이

- 깊이는 `bg-base` → `bg-surface` → `bg-elevated`와 보더 굵기로 표현합니다.
- 블러가 있는 `box-shadow`는 금지합니다(L-002). `--mds-shadow-*` 토큰은 미정리 부채이며 사용하지 않습니다.
- 포커스 링만 `0 0 0 3px` 스프레드(블러 0)를 예외로 씁니다.

## 4. 변경 절차

```bash
# 1) tokens/primitives.json 또는 semantics.json 수정
pnpm --filter @mindulle/tokens build
pnpm --filter @mindulle/tokens test
# 2) 생성된 variables.css 변경분을 함께 커밋
```

색상 변경은 라이트/다크 대응값을 모두 확인합니다. 데이터 속성(`data-theme`)만 쓰고 `.dark` 클래스는 쓰지 않습니다.
