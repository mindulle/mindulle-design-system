## [1.13.1](https://github.com/mindulle/sonagi-design-system/compare/tokens-v1.13.0...tokens-v1.13.1) (2026-08-31)

## 1.20.0

### Minor Changes

- e5c52ea: Add Tier 3 `badge` component tokens (`bg/border/text` for neutral, hairline, and semantic states with automatic `[data-surface="editorial"]` paper/ink remapping) and refactor `Badge` for Quiet-depth & Editorial usage (`variant="label" | "pill" | "spec"`, `tone="neutral" | "hairline" | "tinted"`, `size="sm" | "md"`, optional 6px `statusDot`, and `BadgeGroup` helper).
- 605208a: Add the `--mds-ease-golden` easing token, document a motion foundation (100/150/250ms, role matrix, reduced motion), align Card/Elevation docs with L-002 (no blurred shadows), and replace `transition-all` and off-scale durations in `@mindulle/ui` with named properties and the 100/150/250ms scale.

### Patch Changes

- 438052c: Fix dark-mode `text.muted` contrast to WCAG AA, standardize `--mds-color-background-*` as the surface SSOT (with a `--mds-color-bg-*` compatibility alias), expand the token contrast validator to 28 pairs, and align UI radii, 2px stems, and tap targets (Checkbox `rounded-sm`, Button `sm` `min-h-10`, Modal Escape/focus-trap, HoverPreview keyboard focus).

## 1.19.1

### Patch Changes

- b671e36: 합성 타이포 11건과 `state.error` 4건의 참조를 DTCG 경로로 바로잡는다 (MDS-71).
  `build.js` 산출물은 동일하고, 해석기·트랜스파일러가 합성 타이포를 unresolved로
  떨어뜨리던 문제만 사라진다.

## 1.19.0

### Minor Changes

- 66a0065: Update light-mode brand primary (`#9e5a03`) and semantic state tokens to meet WCAG AA contrast requirements, and align docs light-mode accent styling.

## 1.14.0

### Minor Changes

- 64d0616: feat: add Breakpoints token collection (desktop, tablet, mobile) with max-width, global-margin, and gap

### Bug Fixes

- **ui:** export Pagination component from index.ts ([#57](https://github.com/mindulle/sonagi-design-system/issues/57)) ([01e6cfa](https://github.com/mindulle/sonagi-design-system/commit/01e6cfa7a37216754986f75aa5f1c4c36d2b7b72))

# [1.13.0](https://github.com/mindulle/sonagi-design-system/compare/tokens-v1.12.0...tokens-v1.13.0) (2026-08-31)

### Features

- **ui:** add gap checker script for figma and storybook sync ([#56](https://github.com/mindulle/sonagi-design-system/issues/56)) ([3115cf4](https://github.com/mindulle/sonagi-design-system/commit/3115cf4c25abdd22e20ce5b61dd2d8271d9f9f7c))

# [1.12.0](https://github.com/mindulle/sonagi-design-system/compare/tokens-v1.11.4...tokens-v1.12.0) (2026-08-30)

### Features

- **graphics-generator:** procedural brand asset pipeline + Storybook gallery (CEO-1034) ([#53](https://github.com/mindulle/sonagi-design-system/issues/53)) ([68fd384](https://github.com/mindulle/sonagi-design-system/commit/68fd384c0546adfe0ae85af1378ba0b0b0125d7c))

## [1.11.4](https://github.com/mindulle/sonagi-design-system/compare/tokens-v1.11.3...tokens-v1.11.4) (2026-08-29)

### Bug Fixes

- **ui:** declare tokens as a peer dependency to survive npm publish ([6ca876a](https://github.com/mindulle/sonagi-design-system/commit/6ca876a34d483f8c99fa0b03064ee45b8c5ef6f6))

## [1.11.3](https://github.com/mindulle/sonagi-design-system/compare/tokens-v1.11.2...tokens-v1.11.3) (2026-08-29)

### Bug Fixes

- **ci:** check out main tip in ui release job ([ff04ecf](https://github.com/mindulle/sonagi-design-system/commit/ff04ecf121fc9b1a216f71d6e1bb685f80f689f2))

## [1.11.2](https://github.com/mindulle/sonagi-design-system/compare/tokens-v1.11.1...tokens-v1.11.2) (2026-08-29)

### Bug Fixes

- **ci:** run ui release sequentially to avoid losing releases to a race ([1846125](https://github.com/mindulle/sonagi-design-system/commit/184612589c006284b8e0207e012960e6510be572))

## [1.11.1](https://github.com/mindulle/sonagi-design-system/compare/tokens-v1.11.0...tokens-v1.11.1) (2026-08-29)

### Bug Fixes

- **ui:** replace link: protocol with workspace:^ for tokens dependency ([ef93c71](https://github.com/mindulle/sonagi-design-system/commit/ef93c712eabfcdd79bd755868daa7f6676a2fc24))

# [1.11.0](https://github.com/mindulle/sonagi-design-system/compare/tokens-v1.10.1...tokens-v1.11.0) (2026-08-29)

### Bug Fixes

- **storybook:** explicitly set data-theme=light to prevent OS dark mode override ([ce2af5e](https://github.com/mindulle/sonagi-design-system/commit/ce2af5ef2ed9b8e12c64633aeea4674096114764))
- **storybook:** remove duplicate design blocks and map SonagiLogo ([9bf73c1](https://github.com/mindulle/sonagi-design-system/commit/9bf73c1968948ac537dd59e4bfefb6a0a019d7dc))
- **tokens:** prevent namespace collision between primitive and semantic variables ([0c22cab](https://github.com/mindulle/sonagi-design-system/commit/0c22cab2367039977c4d7ca615ef387a4a87a8c4))
- **tokens:** prevent namespace collision between primitive and semantic variables ([cb5033a](https://github.com/mindulle/sonagi-design-system/commit/cb5033a443ab5d841748fd319b030a4ea4c8dcb8))
- **tokens:** resolve json aliases in CSS ([a128db5](https://github.com/mindulle/sonagi-design-system/commit/a128db54fae1b0d74e31018cc24f19bb6012f049))

### Features

- **storybook:** add light/dark mode toggle to toolbar ([f0d8693](https://github.com/mindulle/sonagi-design-system/commit/f0d86933f427d90ac647d924b6b83bb5550050ce))
- **ui:** refactor HoverPreview to use Tailwind SSOT tokens ([c888aa7](https://github.com/mindulle/sonagi-design-system/commit/c888aa7e8eef18392ec7dff099149d673d7cd3fe))

## [1.10.1](https://github.com/mindulle/sonagi-design-system/compare/tokens-v1.10.0...tokens-v1.10.1) (2026-08-29)

### Bug Fixes

- **tokens:** resolve json aliases in CSS ([#51](https://github.com/mindulle/sonagi-design-system/issues/51)) ([d0cb14a](https://github.com/mindulle/sonagi-design-system/commit/d0cb14aa27ee5a65d851828c5d55d3ead6da88ff))

# [1.10.0](https://github.com/mindulle/sonagi-design-system/compare/tokens-v1.9.11...tokens-v1.10.0) (2026-08-29)

### Features

- **ui:** add form components matching Figma SSOT (Textarea, Select, Checkbox, Radio, Toggle) ([#49](https://github.com/mindulle/sonagi-design-system/issues/49)) ([46a3d2a](https://github.com/mindulle/sonagi-design-system/commit/46a3d2a8fc9bbd1227b33bfc23c94d64d5b3561b))

## [1.9.11](https://github.com/mindulle/sonagi-design-system/compare/tokens-v1.9.10...tokens-v1.9.11) (2026-08-29)

### Bug Fixes

- **ops:** fix pnpm filter syntax for build-storybook ([#47](https://github.com/mindulle/sonagi-design-system/issues/47)) ([49a335d](https://github.com/mindulle/sonagi-design-system/commit/49a335dc84e80de9c90f48d3e0e07874e93a4930))

## [1.9.10](https://github.com/mindulle/sonagi-design-system/compare/tokens-v1.9.9...tokens-v1.9.10) (2026-08-29)

### Bug Fixes

- **ops:** upgrade setup-node to v22 to support pnpm v11 ([#46](https://github.com/mindulle/sonagi-design-system/issues/46)) ([9f93a23](https://github.com/mindulle/sonagi-design-system/commit/9f93a23fa7f5b32ac23691196f1e8a1a3b14be45))

## [1.9.9](https://github.com/mindulle/sonagi-design-system/compare/tokens-v1.9.8...tokens-v1.9.9) (2026-08-29)

### Bug Fixes

- **ops:** restore accidentally deleted with keys in deploy workflow ([#45](https://github.com/mindulle/sonagi-design-system/issues/45)) ([c801007](https://github.com/mindulle/sonagi-design-system/commit/c80100758bfcf7a9e6279ad6f82cf4dad20a82c2))

## [1.9.8](https://github.com/mindulle/sonagi-design-system/compare/tokens-v1.9.7...tokens-v1.9.8) (2026-08-29)

### Bug Fixes

- **ops:** remove empty with key in pnpm setup action ([#44](https://github.com/mindulle/sonagi-design-system/issues/44)) ([7c1aea7](https://github.com/mindulle/sonagi-design-system/commit/7c1aea757cd4b36f0d11c97dd4eb1a5dc6c74b17))

## [1.9.7](https://github.com/mindulle/sonagi-design-system/compare/tokens-v1.9.6...tokens-v1.9.7) (2026-08-29)

### Bug Fixes

- **ui:** restore semantic spacing tokens by importing them in global.css ([#43](https://github.com/mindulle/sonagi-design-system/issues/43)) ([abeedf8](https://github.com/mindulle/sonagi-design-system/commit/abeedf8ca5d13d2355591e38a12156a280251e9e))

## [1.9.6](https://github.com/mindulle/sonagi-design-system/compare/tokens-v1.9.5...tokens-v1.9.6) (2026-08-29)

### Bug Fixes

- **ui:** remove unresolved sng-space variables and use standard tailwind spacing ([a73ea41](https://github.com/mindulle/sonagi-design-system/commit/a73ea41d382f62f74be06b71517da8ab9d7dfe7f))

## [1.9.5](https://github.com/mindulle/sonagi-design-system/compare/tokens-v1.9.4...tokens-v1.9.5) (2026-08-29)

### Bug Fixes

- **ui:** update storybook figma urls to the correct V3 file ([#42](https://github.com/mindulle/sonagi-design-system/issues/42)) ([75d7762](https://github.com/mindulle/sonagi-design-system/commit/75d776271f81cc4a27c66ed34c1767dc10df1616))

## [1.9.4](https://github.com/mindulle/sonagi-design-system/compare/tokens-v1.9.3...tokens-v1.9.4) (2026-08-29)

### Bug Fixes

- **ui:** fix invalid tailwind classes in Button, Modal, and Pagination ([#41](https://github.com/mindulle/sonagi-design-system/issues/41)) ([95eb58e](https://github.com/mindulle/sonagi-design-system/commit/95eb58e35e8aac774195b8992f343a523bcdecbd))

## [1.9.3](https://github.com/mindulle/sonagi-design-system/compare/tokens-v1.9.2...tokens-v1.9.3) (2026-08-29)

### Bug Fixes

- **ops:** run pnpm build before build-storybook to ensure tokens dist is generated ([#40](https://github.com/mindulle/sonagi-design-system/issues/40)) ([7e6046f](https://github.com/mindulle/sonagi-design-system/commit/7e6046f8f871578e3c0e3065696e0497e7ab984f))

## [1.9.2](https://github.com/mindulle/sonagi-design-system/compare/tokens-v1.9.1...tokens-v1.9.2) (2026-08-29)

### Bug Fixes

- **ops:** remove pnpm version from setup action to avoid conflict ([#39](https://github.com/mindulle/sonagi-design-system/issues/39)) ([203042e](https://github.com/mindulle/sonagi-design-system/commit/203042e0d93da4d87d847928b4fca14c0655c3cc))

## [1.9.1](https://github.com/mindulle/sonagi-design-system/compare/tokens-v1.9.0...tokens-v1.9.1) (2026-08-29)

### Bug Fixes

- **ui:** fix Pagination border-radius and replace text arrows with svg ([#38](https://github.com/mindulle/sonagi-design-system/issues/38)) ([52b5d51](https://github.com/mindulle/sonagi-design-system/commit/52b5d512f8b4fda4541160dfd553717806608ccf))

# [1.9.0](https://github.com/mindulle/sonagi-design-system/compare/tokens-v1.8.2...tokens-v1.9.0) (2026-08-29)

### Features

- **ops:** add cloudflare pages deployment for storybook ([#37](https://github.com/mindulle/sonagi-design-system/issues/37)) ([aae2627](https://github.com/mindulle/sonagi-design-system/commit/aae26274c90c1abe64739a09da7944c9aed70d59))

## [1.8.2](https://github.com/mindulle/sonagi-design-system/compare/tokens-v1.8.1...tokens-v1.8.2) (2026-08-29)

### Bug Fixes

- **ui:** trigger release for recent refactoring ([fc1e80b](https://github.com/mindulle/sonagi-design-system/commit/fc1e80b295456debab3833172909ce5e061f5d79))

## [1.8.1](https://github.com/mindulle/sonagi-design-system/compare/tokens-v1.8.0...tokens-v1.8.1) (2026-08-29)

### Bug Fixes

- **ui:** add 'base' to border-radius in tailwind config ([9c1d8ea](https://github.com/mindulle/sonagi-design-system/commit/9c1d8ea1b1a52cf6a8c975456b8116ff54b5f137))

# [1.8.0](https://github.com/mindulle/sonagi-design-system/compare/tokens-v1.7.0...tokens-v1.8.0) (2026-08-28)

### Features

- **tokens:** apply ADR 0006 and rename state-error to state-danger ([#31](https://github.com/mindulle/sonagi-design-system/issues/31)) ([43c70f9](https://github.com/mindulle/sonagi-design-system/commit/43c70f987e5688e2e10585f4b6fc8e1e792cb3af)), closes [#1991B9](https://github.com/mindulle/sonagi-design-system/issues/1991B9) [#47211b](https://github.com/mindulle/sonagi-design-system/issues/47211b) [#1275b5](https://github.com/mindulle/sonagi-design-system/issues/1275b5) [#38130e](https://github.com/mindulle/sonagi-design-system/issues/38130e) [#ffffff](https://github.com/mindulle/sonagi-design-system/issues/ffffff) [#fefaf9](https://github.com/mindulle/sonagi-design-system/issues/fefaf9) [#ffffff](https://github.com/mindulle/sonagi-design-system/issues/ffffff) [#fcf2f0](https://github.com/mindulle/sonagi-design-system/issues/fcf2f0) [#db6c66](https://github.com/mindulle/sonagi-design-system/issues/db6c66) [#d2645f](https://github.com/mindulle/sonagi-design-system/issues/d2645f) [#b94644](https://github.com/mindulle/sonagi-design-system/issues/b94644) [#b44240](https://github.com/mindulle/sonagi-design-system/issues/b44240) [#7c6c6a](https://github.com/mindulle/sonagi-design-system/issues/7c6c6a) [#756563](https://github.com/mindulle/sonagi-design-system/issues/756563) [#9d8986](https://github.com/mindulle/sonagi-design-system/issues/9d8986) [#95817f](https://github.com/mindulle/sonagi-design-system/issues/95817f) [#eeb4a9](https://github.com/mindulle/sonagi-design-system/issues/eeb4a9) [#1c1412](https://github.com/mindulle/sonagi-design-system/issues/1c1412) [#2c201e](https://github.com/mindulle/sonagi-design-system/issues/2c201e) [#392e2c](https://github.com/mindulle/sonagi-design-system/issues/392e2c) [#f85149](https://github.com/mindulle/sonagi-design-system/issues/f85149)

# [1.7.0](https://github.com/mindulle/sonagi-design-system/compare/tokens-v1.6.0...tokens-v1.7.0) (2026-08-24)

### Features

- **ui:** add Pagination and TableOfContents components based on Figma Core-Primitives-v3 spec ([#30](https://github.com/mindulle/sonagi-design-system/issues/30)) ([153beac](https://github.com/mindulle/sonagi-design-system/commit/153beac3f4bfd7384bb2abbe90954dec9154b581))

# [1.6.0](https://github.com/mindulle/sonagi-design-system/compare/tokens-v1.5.0...tokens-v1.6.0) (2026-08-24)

### Bug Fixes

- **pkg:** update pnpm-lock.yaml with @mindulle/tokens dependency ([#27](https://github.com/mindulle/sonagi-design-system/issues/27)) ([2b7284d](https://github.com/mindulle/sonagi-design-system/commit/2b7284d8e6e222bbc94d56eef4957630e94499a6))
- **ui:** replace workspace:\* with ^1.5.0 in @mindulle/ui dependencies for npm publishing ([#26](https://github.com/mindulle/sonagi-design-system/issues/26)) ([cb92cec](https://github.com/mindulle/sonagi-design-system/commit/cb92cecfe250d7827cfb216f6a28485355d1d4bd))

### Features

- add Modal component and token validation pipeline ([#29](https://github.com/mindulle/sonagi-design-system/issues/29)) ([234751c](https://github.com/mindulle/sonagi-design-system/commit/234751ccac075f14f395a9858f526e345ea4ac6d)), closes [#CEO-982](https://github.com/mindulle/sonagi-design-system/issues/CEO-982) [#8b949e](https://github.com/mindulle/sonagi-design-system/issues/8b949e)
- **tokens:** add remaining full parity dark mode tokens per Foundation-v3 spec ([5bae7b6](https://github.com/mindulle/sonagi-design-system/commit/5bae7b6b66eadf7279e452a03d56b983a3c15477))
- **tokens:** perfect 100% parity with Foundation-v3 & Core-Primitives-v3 ([bc2353f](https://github.com/mindulle/sonagi-design-system/commit/bc2353fd05c4f554aa4b73a68bfeebbc165a3092))
- **tokens:** refactor light mode shadow elevation to 1:1 parity with card container spec ([4df601d](https://github.com/mindulle/sonagi-design-system/commit/4df601dc92dd923474ba67a8c58091d05eda2a11))
- **tokens:** refine dark mode colors per Autumn Shower Night specification ([d083af6](https://github.com/mindulle/sonagi-design-system/commit/d083af68adefa881e9b5a541c80f37e80366fe3e))
- **tokens:** refine light mode colors per 1:1 Parity specification (Autumn Shower Sunlight) ([fea1eb7](https://github.com/mindulle/sonagi-design-system/commit/fea1eb7c3c9e05f732d3c589012c021aa7c7db2a))
- **tokens:** separate shadow elevation tokens into light and dark themes to match new Figma spec ([37f072e](https://github.com/mindulle/sonagi-design-system/commit/37f072e8da0942f44ec2390bb628d1f26cb7009b))
- **ui:** add focus ring tokens to light/dark themes and integrate with tailwind config ([5c46af4](https://github.com/mindulle/sonagi-design-system/commit/5c46af48e440794adeb5a9d233a4f0cd769e530a))
- **ui:** add Storybook Figma Addon and Figma Code Connect mappings ([#28](https://github.com/mindulle/sonagi-design-system/issues/28)) ([4702ee1](https://github.com/mindulle/sonagi-design-system/commit/4702ee15e250de700e97f017f28348de6fd3e00c))

# [1.5.0](https://github.com/mindulle/sonagi-design-system/compare/tokens-v1.4.2...tokens-v1.5.0) (2026-08-23)

### Features

- **ui:** publish @mindulle/ui v1.3.0 to GitHub Packages ([#24](https://github.com/mindulle/sonagi-design-system/issues/24)) ([4113385](https://github.com/mindulle/sonagi-design-system/commit/4113385f3a1205ea3f37489c2f7f6d54869b661c))

## [1.4.2](https://github.com/mindulle/sonagi-design-system/compare/tokens-v1.4.1...tokens-v1.4.2) (2026-08-23)

### Bug Fixes

- **ui:** bump version to trigger GitHub Packages release ([#23](https://github.com/mindulle/sonagi-design-system/issues/23)) ([ae8b7cd](https://github.com/mindulle/sonagi-design-system/commit/ae8b7cd90d244efc1db1a997c91534988fd9366c))

## [1.4.1](https://github.com/mindulle/sonagi-design-system/compare/tokens-v1.4.0...tokens-v1.4.1) (2026-08-23)

### Bug Fixes

- **pkg:** scope package names to [@mindulle](https://github.com/mindulle) for GitHub Packages publishing ([#21](https://github.com/mindulle/sonagi-design-system/issues/21)) ([227e6d3](https://github.com/mindulle/sonagi-design-system/commit/227e6d3ee98b8cb47fefc128fe29ef4b5aa62102))
- **pkg:** update pnpm-lock.yaml and discord-ui workspace dependency ([#22](https://github.com/mindulle/sonagi-design-system/issues/22)) ([9282918](https://github.com/mindulle/sonagi-design-system/commit/9282918c6f1160d0dcdafdd45782d24efe74f4bf))

# [1.4.0](https://github.com/mindulle/sonagi-design-system/compare/tokens-v1.3.1...tokens-v1.4.0) (2026-08-23)

### Bug Fixes

- adjust categorical chart colors to sonagi quiet-depth theme ([7b30476](https://github.com/mindulle/sonagi-design-system/commit/7b304767fd8289bd962b7624d7ce6b73bbe28a94))
- **ci:** bump node version to 22 for pnpm 11 compatibility ([74b48d0](https://github.com/mindulle/sonagi-design-system/commit/74b48d0838e6c67dfd324d57bd2080c7ade9313e))
- **ci:** ensure @mindulle/tokens is built before @mindulle/ui in release workflow ([#19](https://github.com/mindulle/sonagi-design-system/issues/19)) ([724476b](https://github.com/mindulle/sonagi-design-system/commit/724476b6672420d47befec0be425032667aa2ea2))
- **release:** migrate release pipeline to GitHub Packages (npm.pkg.github.com) ([#20](https://github.com/mindulle/sonagi-design-system/issues/20)) ([d6d97f1](https://github.com/mindulle/sonagi-design-system/commit/d6d97f1b3a977dbc5826df95cd6a37b7efc9dd15))
- **ui:** chmod +x build-css.sh for CI release runner ([#18](https://github.com/mindulle/sonagi-design-system/issues/18)) ([f9b86ca](https://github.com/mindulle/sonagi-design-system/commit/f9b86ca6676913259ab92be3863a2cae706dd353))

### Features

- [Design-to-Code] Figma v3.0 토큰 및 컴포넌트 스펙 동기화 ([#17](https://github.com/mindulle/sonagi-design-system/issues/17)) ([6e4deaf](https://github.com/mindulle/sonagi-design-system/commit/6e4deafdfeed2a00f9d252d59c76492943824bb2)), closes [#083a64](https://github.com/mindulle/sonagi-design-system/issues/083a64) [#1275b5](https://github.com/mindulle/sonagi-design-system/issues/1275b5)
- add metabase chart color tokens and notification ci pipeline ([9bd0b53](https://github.com/mindulle/sonagi-design-system/commit/9bd0b53f026e8d1a9304d6228a519244d2d640f3))
- define metabase chart color tokens ([56ca489](https://github.com/mindulle/sonagi-design-system/commit/56ca4891fdab020fa7aa1e43818c9ff8482d5eff))
- **discord-ui:** create discord bot ui wrapper package ([f82e34f](https://github.com/mindulle/sonagi-design-system/commit/f82e34fe3b6dcd3614f5a392ca88e7cc6358d5ef))
- **tokens:** add chart categorical colors ([70b22ed](https://github.com/mindulle/sonagi-design-system/commit/70b22edeb47bd1c68cac8d5c9ae647a41a9f487b))
- **ui:** add AI-specific components (AIBadge, AISkeleton, AIPendingApproval) ([edfd21b](https://github.com/mindulle/sonagi-design-system/commit/edfd21bd9616126e78038c5dce06027c13a16116))

## [1.3.1](https://github.com/mindulle/sonagi-design-system/compare/tokens-v1.3.0...tokens-v1.3.1) (2026-07-12)

### Bug Fixes

- **tokens:** build 스크립트 및 variables.css 다크모드 prefers-color-scheme 불일치 해결 ([ea9eae9](https://github.com/mindulle/sonagi-design-system/commit/ea9eae995fa7716283277b65fa098164f0466e4a))
- **ui:** mdx meta 컴포넌트 임포트 경로를 addon-docs/blocks로 변경 ([91a7d54](https://github.com/mindulle/sonagi-design-system/commit/91a7d54669c72d3b93b1e368362f6c644e8b9f6d))
- **ui:** storybook blocks 의존성 추가 및 mdx meta 컴포넌트 임포트 ([b9db32e](https://github.com/mindulle/sonagi-design-system/commit/b9db32edbc12c970e5ce06bd9831ac5801eee43e))

# [1.3.0](https://github.com/mindulle/sonagi-design-system/compare/tokens-v1.2.0...tokens-v1.3.0) (2026-07-11)

### Features

- 디자인 토큰 개편 후속 정렬 및 UI 컴포넌트 구현 ([#7](https://github.com/mindulle/sonagi-design-system/issues/7)) ([ae69f09](https://github.com/mindulle/sonagi-design-system/commit/ae69f094ff4a7b91bc87b638ca2c4785c0ea6a83))

# [1.2.0](https://github.com/mindulle/sonagi-design-system/compare/tokens-v1.1.1...tokens-v1.2.0) (2026-07-11)

### Features

- **ui:** copy variables.css into storybook-static after build ([d48de4d](https://github.com/mindulle/sonagi-design-system/commit/d48de4d6818206de19c41ad4d39f0b3a741396a4))

## [1.1.1](https://github.com/mindulle/sonagi-design-system/compare/tokens-v1.1.0...tokens-v1.1.1) (2026-07-11)

### Bug Fixes

- **ci:** install playwright chromium before ui tests ([54ca79f](https://github.com/mindulle/sonagi-design-system/commit/54ca79f7bb441ea02cbc70956f5d25b0bc32b128))

# [1.1.0](https://github.com/mindulle/sonagi-design-system/compare/tokens-v1.0.18...tokens-v1.1.0) (2026-07-11)

### Features

- 디자인 토큰 개편 및 UI Storybook 테스트 환경 구축 (CEO-339) ([#6](https://github.com/mindulle/sonagi-design-system/issues/6)) ([5540835](https://github.com/mindulle/sonagi-design-system/commit/55408357492bdff799dff9f3c89c5014e4d5c2c7))

## [1.0.18](https://github.com/mindulle/sonagi-design-system/compare/tokens-v1.0.17...tokens-v1.0.18) (2026-07-04)

### Bug Fixes

- **ci:** fix invalid plugins configuration in releaserc ([1585d81](https://github.com/mindulle/sonagi-design-system/commit/1585d81f86d32970439a8cc48dd0beaa4501dea8))
- **ci:** restore npm plugin to semantic-release to actually publish to npm registry ([a994d0d](https://github.com/mindulle/sonagi-design-system/commit/a994d0db2b4d36bb177191ff6b0e4b20b4a21168))

## [1.0.17](https://github.com/mindulle/sonagi-design-system/compare/tokens-v1.0.16...tokens-v1.0.17) (2026-07-04)

### Bug Fixes

- **ci:** rename .releaserc.js to .releaserc.cjs for ES module compatibility ([09fb8c8](https://github.com/mindulle/sonagi-design-system/commit/09fb8c81ab5a96aac4d66e83c4ac330e0e7c2aa3))
- **ci:** trigger fresh release to actually publish v1.0.12 to npm ([58a965d](https://github.com/mindulle/sonagi-design-system/commit/58a965d64d0d90e517f9cdf6a1337a145abe35ec))

## [1.0.16](https://github.com/mindulle/sonagi-design-system/compare/tokens-v1.0.15...tokens-v1.0.16) (2026-07-04)

### Bug Fixes

- **ci:** debug OIDC token exchange in release.yml ([a734d3f](https://github.com/mindulle/sonagi-design-system/commit/a734d3f3279d83374047e42ed5b1106d1cb33844))
- **ci:** fix top-level await in debug script ([d13a092](https://github.com/mindulle/sonagi-design-system/commit/d13a0926c1dc068419166b4e566efb635a1c039c))
- **ci:** fix yaml syntax for debug script ([de0b122](https://github.com/mindulle/sonagi-design-system/commit/de0b122d933c0c75259679e864a4603b62d1661d))
- **ci:** restore simple NPM_TOKEN publish workflow ([6fa96fa](https://github.com/mindulle/sonagi-design-system/commit/6fa96fa974b81490e24518763c1d2ef418acc860))

## [1.0.15](https://github.com/mindulle/sonagi-design-system/compare/tokens-v1.0.14...tokens-v1.0.15) (2026-07-04)

### Bug Fixes

- **ci:** restore registry-url for npm publish OIDC now that semantic-release npm plugin is removed ([affb81e](https://github.com/mindulle/sonagi-design-system/commit/affb81e3566cb4b892aa7502cbca6c6fe85b30c3))

## [1.0.14](https://github.com/mindulle/sonagi-design-system/compare/tokens-v1.0.13...tokens-v1.0.14) (2026-07-04)

### Bug Fixes

- **ci:** remove registry-url from setup-node to prevent empty npmrc breaking native NPM OIDC publish ([1c6af7d](https://github.com/mindulle/sonagi-design-system/commit/1c6af7db8da0dc5fc5d605e7cc1c5a0f707fce9d))

## [1.0.13](https://github.com/mindulle/sonagi-design-system/compare/tokens-v1.0.12...tokens-v1.0.13) (2026-07-04)

### Bug Fixes

- **ci:** deduplicate registry-url ([bab3dfe](https://github.com/mindulle/sonagi-design-system/commit/bab3dfe9b6eaf374e1cb52438f6ba62b5fa65868))
- **ci:** restore registry-url to setup-node for NPM OIDC ([fbec8ee](https://github.com/mindulle/sonagi-design-system/commit/fbec8eed8d75b11f3fd976ad06ddd26d29d37421))

## [1.0.12](https://github.com/mindulle/sonagi-design-system/compare/tokens-v1.0.11...tokens-v1.0.12) (2026-07-04)

### Bug Fixes

- **ci:** decouple npm publish from semantic-release for OIDC ([6517246](https://github.com/mindulle/sonagi-design-system/commit/65172467eddf5fe009e02706c438745344c058c9))

## [1.0.11](https://github.com/mindulle/sonagi-design-system/compare/tokens-v1.0.10...tokens-v1.0.11) (2026-07-04)

### Bug Fixes

- **ci:** fix path to publish.js for pnpm in semantic-release patch ([ab15ffc](https://github.com/mindulle/sonagi-design-system/commit/ab15ffc5f3e50812276a3c5791ee1361785f7625))
- **ci:** patch semantic-release to pass --provenance and restore id-token for OIDC ([f6f923e](https://github.com/mindulle/sonagi-design-system/commit/f6f923e8eff210c294b00955cb31a7d265fa0a01))

## [1.0.10](https://github.com/mindulle/sonagi-design-system/compare/tokens-v1.0.9...tokens-v1.0.10) (2026-07-04)

### Bug Fixes

- **ci:** completely remove NPM_CONFIG_PROVENANCE to disable OIDC signing ([773590e](https://github.com/mindulle/sonagi-design-system/commit/773590e9910a6a6018a091053b05a01eb2715427))

## [1.0.9](https://github.com/mindulle/sonagi-design-system/compare/tokens-v1.0.8...tokens-v1.0.9) (2026-07-04)

### Bug Fixes

- **ci:** remove provenance to publish using standard NPM_TOKEN with bypass 2FA ([a5908ed](https://github.com/mindulle/sonagi-design-system/commit/a5908ed2fa7096e6fe74d9f50063b179a2e35a40))

## [1.0.8](https://github.com/mindulle/sonagi-design-system/compare/tokens-v1.0.7...tokens-v1.0.8) (2026-07-04)

### Bug Fixes

- **ci:** remove id-token permission to disable broken OIDC path and fallback to valid NPM_TOKEN ([bb0497f](https://github.com/mindulle/sonagi-design-system/commit/bb0497f7296cd4d48193d83aa49a49dcc6eded5a))

## [1.0.7](https://github.com/mindulle/sonagi-design-system/compare/tokens-v1.0.6...tokens-v1.0.7) (2026-07-04)

### Bug Fixes

- **ci:** completely remove registry-url from setup-node to prevent empty auth token breaking OIDC ([ce4a6bb](https://github.com/mindulle/sonagi-design-system/commit/ce4a6bbe5118714a89c4e0fc301743647209b4c4))

## [1.0.6](https://github.com/mindulle/sonagi-design-system/compare/tokens-v1.0.5...tokens-v1.0.6) (2026-07-04)

### Bug Fixes

- **ci:** ensure publishConfig.registry has trailing slash to fix semantic-release OIDC check ([555100c](https://github.com/mindulle/sonagi-design-system/commit/555100cc4e1f4bf094504d493080f504ba99228d))

## [1.0.5](https://github.com/mindulle/sonagi-design-system/compare/tokens-v1.0.4...tokens-v1.0.5) (2026-07-04)

### Bug Fixes

- **ci:** restore registry-url for setup-node to enable NPM OIDC auth flow ([d8b8c99](https://github.com/mindulle/sonagi-design-system/commit/d8b8c9940fb941a5288025da3e9d05313dbd5975))

## [1.0.4](https://github.com/mindulle/sonagi-design-system/compare/tokens-v1.0.3...tokens-v1.0.4) (2026-07-04)

### Bug Fixes

- **ci:** add provenance true to package.json publishConfig to enforce OIDC publishing ([29e189c](https://github.com/mindulle/sonagi-design-system/commit/29e189c221eeb9c85da4c6cb93553ba98dd8c6d7))

## [1.0.3](https://github.com/mindulle/sonagi-design-system/compare/tokens-v1.0.2...tokens-v1.0.3) (2026-07-04)

### Bug Fixes

- **ci:** remove registry from publishConfig to fix OIDC registry URL mismatch ([29378a9](https://github.com/mindulle/sonagi-design-system/commit/29378a98ad0db5d30dc813eefecae30a1c162563))

## [1.0.2](https://github.com/mindulle/sonagi-design-system/compare/tokens-v1.0.1...tokens-v1.0.2) (2026-07-04)

### Bug Fixes

- **ci:** remove registry-url from setup-node to prevent empty npmrc generation breaking OIDC publish ([b4d850a](https://github.com/mindulle/sonagi-design-system/commit/b4d850a8dea43e8f75fc445a46761ed043a84548))
- **ci:** restore NPM_TOKEN to pass semantic-release verifyConditions while using OIDC for publish ([fcd2573](https://github.com/mindulle/sonagi-design-system/commit/fcd2573a336be11989c841b91f4ed100171c5d82))
- **ci:** trigger release using NPM Trusted Publishing (OIDC) ([e97eb06](https://github.com/mindulle/sonagi-design-system/commit/e97eb064c158b3986c4ed7f9df703cf3cd2f337a))

## [1.0.1](https://github.com/mindulle/sonagi-design-system/compare/tokens-v1.0.0...tokens-v1.0.1) (2026-07-04)

### Bug Fixes

- **ci:** correct syntax error in build script ([a669250](https://github.com/mindulle/sonagi-design-system/commit/a6692500b5fb5c75c3dc19077f72a5d3930528ce))
- **ci:** relax token version validation to allow semantic-release bump ([3793417](https://github.com/mindulle/sonagi-design-system/commit/3793417886ba9df2464cf77c45b84da17f469ba9))
- **ci:** remove process.exit from warning to fix semantic-release build ([8158ca3](https://github.com/mindulle/sonagi-design-system/commit/8158ca3339eabdf0788ea927f8a98ebe02e3a1f1))

# 1.0.0 (2026-07-04)

### Bug Fixes

- **ci:** bypass husky during semantic-release to prevent commitlint failure ([fc88349](https://github.com/mindulle/sonagi-design-system/commit/fc88349859904f024b396bc861415be292720ccf))
- **ci:** correctly remove pnpm version without breaking yaml syntax ([7c06d75](https://github.com/mindulle/sonagi-design-system/commit/7c06d7572b2a87cf0a0c8c83187bf4743b54f171))
- **ci:** fix yaml syntax error in release workflow ([d65b07e](https://github.com/mindulle/sonagi-design-system/commit/d65b07e93606b2da7020423ced13e9b890842dc1))
- **ci:** provide NODE_AUTH_TOKEN with NPM_TOKEN for setup-node .npmrc auth ([388f49c](https://github.com/mindulle/sonagi-design-system/commit/388f49c9bee5e03b6044268e768050f9bd08e07c))
- **ci:** remove NODE_AUTH_TOKEN causing npm authentication conflict ([654841a](https://github.com/mindulle/sonagi-design-system/commit/654841a6982116858d8cbf7559cb9a8f2fdd5c5f))
- **ci:** remove redundant pnpm version in release workflow ([161213f](https://github.com/mindulle/sonagi-design-system/commit/161213fb6755bc1fa77f8191323bce1da006ee3b))
- **ci:** restore package.json version to 3.1.0 to match design tokens ([296236a](https://github.com/mindulle/sonagi-design-system/commit/296236a5aeb79d39ba1ca96e494f96a4b7cfe00f))
- **ci:** revert back to npm public registry and wait for valid NPM_TOKEN ([5f9cec8](https://github.com/mindulle/sonagi-design-system/commit/5f9cec8a50a36a4a8f636b0b89e83756c631bc5a))
- **ci:** switch semantic-release publishing target to GitHub Packages and fix releaserc syntax ([30d76fa](https://github.com/mindulle/sonagi-design-system/commit/30d76fa5730aecdbb47af90212c672cf41ae3875))
- **ci:** update node version to 22 for pnpm 11 compatibility ([5e595df](https://github.com/mindulle/sonagi-design-system/commit/5e595df6e9c60d8ba3b1b9d49ba0146276039951))
- **ci:** use unique tagFormat for monorepo packages in semantic-release ([3c6e735](https://github.com/mindulle/sonagi-design-system/commit/3c6e735246a16d2d3f6eb55138e980ccc9986a44))

### Features

- add @mindulle/ui package scaffold ([e8946bd](https://github.com/mindulle/sonagi-design-system/commit/e8946bd423752e53d33bc316671baf4ef6fe72b0))
- **infra:** 도입 AI 자동 PR 리뷰 파이프라인 (Key Rotation) ([e96b597](https://github.com/mindulle/sonagi-design-system/commit/e96b59741a8af3a2239e0185e3f863e7a171be11))
- initial release @mindulle/tokens v1.1.0 ([e220357](https://github.com/mindulle/sonagi-design-system/commit/e2203573bf3805c9edd279a735a43a740de47c9b)), closes [#faf9f7](https://github.com/mindulle/sonagi-design-system/issues/faf9f7) [#010609](https://github.com/mindulle/sonagi-design-system/issues/010609) [#1991B9](https://github.com/mindulle/sonagi-design-system/issues/1991B9) [#083A64](https://github.com/mindulle/sonagi-design-system/issues/083A64)
- synchronize v3.1.0 brand tokens with design system ([b79e3ed](https://github.com/mindulle/sonagi-design-system/commit/b79e3eddafe2542db0b4bc9f22a8027627801885))

# 1.0.0 (2026-07-04)

### Bug Fixes

- **ci:** bypass husky during semantic-release to prevent commitlint failure ([fc88349](https://github.com/mindulle/sonagi-design-system/commit/fc88349859904f024b396bc861415be292720ccf))
- **ci:** correctly remove pnpm version without breaking yaml syntax ([7c06d75](https://github.com/mindulle/sonagi-design-system/commit/7c06d7572b2a87cf0a0c8c83187bf4743b54f171))
- **ci:** fix yaml syntax error in release workflow ([d65b07e](https://github.com/mindulle/sonagi-design-system/commit/d65b07e93606b2da7020423ced13e9b890842dc1))
- **ci:** provide NODE_AUTH_TOKEN with NPM_TOKEN for setup-node .npmrc auth ([388f49c](https://github.com/mindulle/sonagi-design-system/commit/388f49c9bee5e03b6044268e768050f9bd08e07c))
- **ci:** remove NODE_AUTH_TOKEN causing npm authentication conflict ([654841a](https://github.com/mindulle/sonagi-design-system/commit/654841a6982116858d8cbf7559cb9a8f2fdd5c5f))
- **ci:** remove redundant pnpm version in release workflow ([161213f](https://github.com/mindulle/sonagi-design-system/commit/161213fb6755bc1fa77f8191323bce1da006ee3b))
- **ci:** revert back to npm public registry and wait for valid NPM_TOKEN ([5f9cec8](https://github.com/mindulle/sonagi-design-system/commit/5f9cec8a50a36a4a8f636b0b89e83756c631bc5a))
- **ci:** switch semantic-release publishing target to GitHub Packages and fix releaserc syntax ([30d76fa](https://github.com/mindulle/sonagi-design-system/commit/30d76fa5730aecdbb47af90212c672cf41ae3875))
- **ci:** update node version to 22 for pnpm 11 compatibility ([5e595df](https://github.com/mindulle/sonagi-design-system/commit/5e595df6e9c60d8ba3b1b9d49ba0146276039951))

### Features

- add @mindulle/ui package scaffold ([e8946bd](https://github.com/mindulle/sonagi-design-system/commit/e8946bd423752e53d33bc316671baf4ef6fe72b0))
- **infra:** 도입 AI 자동 PR 리뷰 파이프라인 (Key Rotation) ([e96b597](https://github.com/mindulle/sonagi-design-system/commit/e96b59741a8af3a2239e0185e3f863e7a171be11))
- initial release @mindulle/tokens v1.1.0 ([e220357](https://github.com/mindulle/sonagi-design-system/commit/e2203573bf3805c9edd279a735a43a740de47c9b)), closes [#faf9f7](https://github.com/mindulle/sonagi-design-system/issues/faf9f7) [#010609](https://github.com/mindulle/sonagi-design-system/issues/010609) [#1991B9](https://github.com/mindulle/sonagi-design-system/issues/1991B9) [#083A64](https://github.com/mindulle/sonagi-design-system/issues/083A64)
- synchronize v3.1.0 brand tokens with design system ([b79e3ed](https://github.com/mindulle/sonagi-design-system/commit/b79e3eddafe2542db0b4bc9f22a8027627801885))
