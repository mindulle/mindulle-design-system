# @mindulle/icons

Mindulle Design System (MDS) 공식 아이콘 패키지입니다. 모든 코어 아이콘은 24×24 그리드, 2px 솔리드 스트로크(`strokeWidth={2}`), `stroke="currentColor"`, `fill="none"`, `strokeLinecap="round"`, `strokeLinejoin="round"` 규격을 따릅니다.

## 네이밍 정책

- **`Mds*`가 정본(Canonical)입니다.** Figma, 코드, 문서 모두 `Mds*` 이름을 기준으로 관리합니다.
- **`Sng*`는 deprecated alias입니다.** 초기 9종에 한해 하위 호환을 위해 `src/index.ts`에서 alias export만 유지하며, **v2.0에서 제거 예정**입니다. v1.1 이후 추가된 신규 아이콘에는 `Sng*` alias를 추가하지 않으며, 별도의 `Sng*.tsx` shim 파일도 두지 않습니다.

## 아이콘 매핑 표 (25종)

| Category | codeName | legacyName (deprecated) | Figma instance | 설명 |
| --- | --- | --- | --- | --- |
| Core | `MdsAddIcon` | `SngAddIcon` | `Icon / MdsAddIcon / 2px` | 항목 추가, 플러스 동작 |
| Core | `MdsArrowRightIcon` | `SngArrowRightIcon` | `Icon / MdsArrowRightIcon / 2px` | 다음 단계, 이동, 링크 |
| Core | `MdsCheckIcon` | `SngCheckIcon` | `Icon / MdsCheckIcon / 2px` | 완료, 체크박스 확인 |
| Core | `MdsCloseIcon` | `SngCloseIcon` | `Icon / MdsCloseIcon / 2px` | 닫기, 삭제, 모달 해제 |
| Core | `MdsDocumentIcon` | `SngDocumentIcon` | `Icon / MdsDocumentIcon / 2px` | 문서, 사양서, 기술 아티클 |
| Core | `MdsHomeIcon` | `SngHomeIcon` | `Icon / MdsHomeIcon / 2px` | 홈, 관문 대시보드 |
| Core | `MdsMenuIcon` | `SngMenuIcon` | `Icon / MdsMenuIcon / 2px` | 햄버거 메뉴, 사이드바 토글 |
| Core | `MdsSearchIcon` | `SngSearchIcon` | `Icon / MdsSearchIcon / 2px` | 검색 폼, 쿼리 탐색 |
| Core | `MdsUserIcon` | `SngUserIcon` | `Icon / MdsUserIcon / 2px` | 사용자 프로필, 아틀리에 장인 |
| Status | `MdsCheckCircleIcon` | - | `Icon / MdsCheckCircleIcon / 2px` | 성공 상태, 확인 완료 |
| Status | `MdsAlertTriangleIcon` | - | `Icon / MdsAlertTriangleIcon / 2px` | 주의, 경고, 확인 필요 |
| Status | `MdsXCircleIcon` | - | `Icon / MdsXCircleIcon / 2px` | 오류, 실패, 취소 상태 |
| Status | `MdsInfoIcon` | - | `Icon / MdsInfoIcon / 2px` | 안내, 도움말, 세부 정보 |
| Canvas & Assets | `MdsLayersIcon` | - | `Icon / MdsLayersIcon / 2px` | 레이어, 계층 구조, 캔버스 스택 |
| Canvas & Assets | `MdsImageIcon` | - | `Icon / MdsImageIcon / 2px` | 이미지, 그래픽 자산, 미디어 |
| Canvas & Assets | `MdsShapesIcon` | - | `Icon / MdsShapesIcon / 2px` | 도형, 벡터 프리미티브, 컴포넌트 요소 |
| Canvas & Assets | `MdsPaletteIcon` | - | `Icon / MdsPaletteIcon / 2px` | 색상 팔레트, 테마, 컬러 토큰 |
| Canvas & Assets | `MdsBookmarkIcon` | - | `Icon / MdsBookmarkIcon / 2px` | 북마크, 즐겨찾기, 항목 저장 |
| Canvas & Assets | `MdsLinkIcon` | - | `Icon / MdsLinkIcon / 2px` | 링크 연결, URL 참조, 하이퍼링크 |
| Actions & Nav | `MdsFilterIcon` | - | `Icon / MdsFilterIcon / 2px` | 필터링, 조건 정렬, 결과 좁히기 |
| Actions & Nav | `MdsCopyIcon` | - | `Icon / MdsCopyIcon / 2px` | 복사, 클립보드 복제 |
| Actions & Nav | `MdsTrashIcon` | - | `Icon / MdsTrashIcon / 2px` | 삭제, 휴지통, 항목 제거 |
| Actions & Nav | `MdsDownloadIcon` | - | `Icon / MdsDownloadIcon / 2px` | 다운로드, 파일 내려받기, 내보내기 |
| Actions & Nav | `MdsUploadIcon` | - | `Icon / MdsUploadIcon / 2px` | 업로드, 파일 올리기, 가져오기 |
| Actions & Nav | `MdsExternalLinkIcon` | - | `Icon / MdsExternalLinkIcon / 2px` | 외부 링크, 새 탭에서 열기 |

## 교체 가이드

기존 `Sng*` import를 `Mds*`로 교체하세요.

```tsx
// Before (deprecated)
import { SngHomeIcon } from '@mindulle/icons';

// After (canonical)
import { MdsHomeIcon, MdsCheckCircleIcon } from '@mindulle/icons';
```
