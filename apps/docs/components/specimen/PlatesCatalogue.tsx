'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Accordion,
  Avatar,
  Badge,
  Button,
  Card,
  Checkbox,
  HoverPreview,
  Input,
  ListItem,
  MindulleLogo,
  MobileHeader,
  Modal,
  Pagination,
  Radio,
  Select,
  SonagiLogo,
  TableOfContents,
  Tabs,
  Textarea,
  Toast,
  Tooltip,
  TopBar,
} from '@mindulle/ui';
import { useLanguage } from '@/lib/i18n/context';
import { PLATES_COPY, PLATE_STAGE_COPY, PLATE_TITLES_EN } from '@/lib/i18n/dictionary';
import type { MdsLang } from '@/lib/i18n/lang';

/**
 * PL. 01–22 — the complete `@mindulle/ui` specimen register.
 *
 * Every plate renders the real component (never a hand-drawn look-alike) and
 * keeps its own variant/state state so the specimen stage is genuinely live.
 * `PLATES_REGISTRY.length` is asserted against the package export count by the
 * page header copy ("22 Interactive Specimen Plates").
 */

export type PlateCategory = 'Form' | 'Feedback' | 'Navigation' | 'Display' | 'Brand';

export interface PlateAxis {
  /** State key used inside the plate's state record. */
  key: string;
  /** Human label printed above the toggle group. */
  label: string;
  options: { value: string; label: string; labelEn?: string }[];
}

type PlateState = Record<string, string>;
type SetPlateState = (patch: PlateState) => void;

export interface PlateDefinition {
  /** `PL. 01` … `PL. 22` */
  id: string;
  /** `/docs/components/<slug>` target */
  slug: string;
  /** Component name in `@mindulle/ui` */
  name: string;
  category: PlateCategory;
  /** Editorial caption for the plate. */
  title: string;
  /** Mono spec line under the caption. */
  meta: string;
  /** Variant/state toggle axes. Omit for a pure snapshot plate. */
  axes?: PlateAxis[];
  /** Initial state; falls back to the first option of every axis. */
  defaultState?: PlateState;
  /** Renders the live component for the current state and language. */
  stage: (state: PlateState, setState: SetPlateState, lang: MdsLang) => React.ReactNode;
}

const CATEGORY_ORDER: PlateCategory[] = ['Form', 'Feedback', 'Navigation', 'Display', 'Brand'];

/** The 22 plates, grouped by category so PL. numbers read 01→22 in order. */
export const PLATES_REGISTRY: PlateDefinition[] = [
  // ── Primitives ────────────────────────────────────────────────────────────
  {
    id: 'PL. 01',
    slug: 'button',
    name: 'Button',
    category: 'Form',
    title: '유일한 채움면',
    meta: 'Button · variant="primary" · 2px stem',
    axes: [
      {
        key: 'variant',
        label: 'variant',
        options: [
          { value: 'primary', label: 'primary' },
          { value: 'secondary', label: 'secondary' },
          { value: 'danger', label: 'danger' },
        ],
      },
      {
        key: 'size',
        label: 'size',
        options: [
          { value: 'sm', label: 'sm' },
          { value: 'md', label: 'md' },
          { value: 'lg', label: 'lg' },
        ],
      },
    ],
    stage: (state) => (
      <Button variant={state.variant as 'primary'} size={state.size as 'md'}>
        Primary action
      </Button>
    ),
  },
  {
    id: 'PL. 02',
    slug: 'badge',
    name: 'Badge',
    category: 'Feedback',
    title: '행동이 아닌 상태의 표식 (Quiet-Depth)',
    meta: 'Badge · neutral / hairline / tinted · statusDot',
    axes: [
      {
        key: 'variant',
        label: 'variant',
        options: [
          { value: 'pill', label: 'pill' },
          { value: 'label', label: 'label' },
          { value: 'spec', label: 'spec' },
        ],
      },
      {
        key: 'tone',
        label: 'tone',
        options: [
          { value: 'neutral', label: 'neutral' },
          { value: 'hairline', label: 'hairline' },
          { value: 'tinted', label: 'tinted' },
        ],
      },
      {
        key: 'color',
        label: 'color',
        options: [
          { value: 'info', label: 'info' },
          { value: 'success', label: 'success' },
          { value: 'warning', label: 'warning' },
          { value: 'danger', label: 'danger' },
        ],
      },
    ],
    stage: (state) => (
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Badge
          variant={state.variant as 'pill'}
          tone={state.tone as 'neutral'}
          color={state.color as 'info'}
          statusDot
        >
          {state.color === 'info' ? 'INFO' : state.color.toUpperCase()}
        </Badge>
        <Badge variant="label" tone="hairline">
          DEPRECATED
        </Badge>
      </div>
    ),
  },
  {
    id: 'PL. 03',
    slug: 'card',
    name: 'Card',
    category: 'Display',
    title: '블러 섀도우 없는 평면 위계',
    meta: 'Card · elevation · 2px stem · 4px radius',
    axes: [
      {
        key: 'elevation',
        label: 'elevation',
        options: [
          { value: 'flat', label: 'flat' },
          { value: 'raised', label: 'raised' },
          { value: 'floating', label: 'floating' },
        ],
      },
    ],
    stage: (state, _setState, lang) => (
      <Card elevation={state.elevation as 'raised'} className="w-full max-w-[230px]">
        <span className="font-mono text-xs-tight text-brand-primary uppercase">
          {state.elevation} surface
        </span>
        <span className="text-sm-tight font-medium">{PLATE_STAGE_COPY[lang].cardHeadline}</span>
      </Card>
    ),
  },
  {
    id: 'PL. 04',
    slug: 'avatar',
    name: 'Avatar',
    category: 'Display',
    title: '이미지 유실 시 이니셜 폴백',
    meta: 'Avatar · sm / md / lg · 1px hairline frame',
    axes: [
      {
        key: 'size',
        label: 'size',
        options: [
          { value: 'sm', label: 'sm' },
          { value: 'md', label: 'md' },
          { value: 'lg', label: 'lg' },
        ],
      },
    ],
    stage: (state) => (
      <div className="flex items-center gap-4">
        <Avatar initials="MD" size={state.size as 'md'} />
        <Avatar initials="SG" size="lg" />
        <Avatar initials="DS" size="sm" />
      </div>
    ),
  },
  {
    id: 'PL. 05',
    slug: 'list-item',
    name: 'ListItem',
    category: 'Display',
    title: '목록 한 행의 제목·설명·슬롯',
    meta: 'ListItem · leftSlot / rightSlot · isInteractive',
    axes: [
      {
        key: 'interactive',
        label: 'isInteractive',
        options: [
          { value: 'true', label: 'true' },
          { value: 'false', label: 'false' },
        ],
      },
    ],
    stage: (state, _setState, lang) => (
      <div className="w-full max-w-[280px] border-2 border-border-default rounded-sm bg-bg-surface">
        <ListItem
          title={PLATE_STAGE_COPY[lang].listItemFirstTitle}
          description="@mindulle/tokens · @mindulle/ui"
          isInteractive={state.interactive === 'true'}
          leftSlot={<Avatar initials="MD" size="sm" />}
        />
        <ListItem
          title={PLATE_STAGE_COPY[lang].listItemSecondTitle}
          description="Primitives → Semantics 2-Tier"
          isInteractive={state.interactive === 'true'}
          leftSlot={<Avatar initials="SO" size="sm" />}
        />
      </div>
    ),
  },

  // ── Forms ─────────────────────────────────────────────────────────────────
  {
    id: 'PL. 06',
    slug: 'input',
    name: 'Input',
    category: 'Form',
    title: '그림자 없이 선으로 구획된 입력',
    meta: 'Input · 2px border · 4px radius',
    axes: [
      {
        key: 'state',
        label: 'state',
        options: [
          { value: 'resting', label: 'default' },
          { value: 'error', label: 'error' },
          { value: 'disabled', label: 'disabled' },
        ],
      },
    ],
    stage: (state) => (
      <div className="w-full max-w-[240px]">
        <Input
          aria-label="Token key"
          defaultValue="--mds-color-brand-primary"
          error={state.state === 'error'}
          disabled={state.state === 'disabled'}
          readOnly
        />
      </div>
    ),
  },
  {
    id: 'PL. 07',
    slug: 'textarea',
    name: 'Textarea',
    category: 'Form',
    title: '여러 줄 서술을 담는 2px 경계면',
    meta: 'Textarea · label / description · resize-y',
    axes: [
      {
        key: 'state',
        label: 'state',
        options: [
          { value: 'resting', label: 'default' },
          { value: 'error', label: 'error' },
          { value: 'disabled', label: 'disabled' },
        ],
      },
    ],
    stage: (state, _setState, lang) => {
      const copy = PLATE_STAGE_COPY[lang];
      return (
        <div className="w-full max-w-[260px]">
          <Textarea
            label={copy.textareaLabel}
            description={state.state === 'error' ? copy.textareaError : copy.textareaDescription}
            rows={2}
            error={state.state === 'error'}
            disabled={state.state === 'disabled'}
            placeholder={copy.textareaPlaceholder}
          />
        </div>
      );
    },
  },
  {
    id: 'PL. 08',
    slug: 'select',
    name: 'Select',
    category: 'Form',
    title: '시스템 드롭다운 + 커스텀 셰브론',
    meta: 'Select · label / description · appearance-none',
    axes: [
      {
        key: 'state',
        label: 'state',
        options: [
          { value: 'resting', label: 'default' },
          { value: 'error', label: 'error' },
          { value: 'disabled', label: 'disabled' },
        ],
      },
    ],
    stage: (state, _setState, lang) => {
      const copy = PLATE_STAGE_COPY[lang];
      return (
        <div className="w-full max-w-[240px]">
          <Select
            label={copy.selectLabel}
            description={state.state === 'error' ? copy.selectError : copy.selectDescription}
            placeholder={copy.selectPlaceholder}
            error={state.state === 'error'}
            disabled={state.state === 'disabled'}
            defaultValue=""
          >
            <option value="base">Base (0)</option>
            <option value="surface">Surface (1)</option>
            <option value="elevated">Elevated (2)</option>
          </Select>
        </div>
      );
    },
  },
  {
    id: 'PL. 09',
    slug: 'checkbox',
    name: 'Checkbox',
    category: 'Form',
    title: '복수 선택의 2px 사각 문법',
    meta: 'Checkbox · 4px radius · indeterminate',
    axes: [
      {
        key: 'state',
        label: 'state',
        options: [
          { value: 'checked', label: 'checked' },
          { value: 'unchecked', label: 'unchecked' },
          { value: 'indeterminate', label: 'indeterminate' },
        ],
      },
    ],
    stage: (state, _setState, lang) => {
      const copy = PLATE_STAGE_COPY[lang];
      return (
        <div className="space-y-2.5">
          <Checkbox
            label={copy.checkboxLabel}
            description={copy.checkboxDescription}
            checked={state.state === 'checked'}
            indeterminate={state.state === 'indeterminate'}
            readOnly
          />
          <Checkbox label={copy.checkboxDisabled} disabled />
        </div>
      );
    },
  },
  {
    id: 'PL. 10',
    slug: 'radio',
    name: 'Radio',
    category: 'Form',
    title: '배타 선택의 full-round 문법',
    meta: 'Radio · rounded-full · border-2',
    axes: [
      {
        key: 'value',
        label: 'checked',
        options: [
          { value: 'magazine', label: 'magazine' },
          { value: 'broadsheet', label: 'broadsheet' },
        ],
      },
    ],
    stage: (state, _setState, lang) => {
      const copy = PLATE_STAGE_COPY[lang];
      return (
        <div className="space-y-2.5">
          <Radio
            name="plate-radio"
            value="magazine"
            aria-label={copy.radioMagazine}
            label={copy.radioMagazine}
            checked={state.value === 'magazine'}
            readOnly
          />
          <Radio
            name="plate-radio"
            value="broadsheet"
            aria-label={copy.radioBroadsheet}
            label={copy.radioBroadsheet}
            checked={state.value === 'broadsheet'}
            readOnly
          />
        </div>
      );
    },
  },

  // ── Navigation ────────────────────────────────────────────────────────────
  {
    id: 'PL. 11',
    slug: 'tabs',
    name: 'Tabs',
    category: 'Navigation',
    title: '동일 위계의 뷰 전환',
    meta: 'Tabs.Container · Tabs.Item · isActive',
    axes: [
      {
        key: 'active',
        label: 'isActive',
        options: [
          { value: 'tab-1', label: '전체보기', labelEn: 'Overview' },
          { value: 'tab-2', label: '파운데이션', labelEn: 'Foundations' },
          { value: 'tab-3', label: '컴포넌트', labelEn: 'Components' },
        ],
      },
    ],
    stage: (state, setState, lang) => {
      const copy = PLATE_STAGE_COPY[lang];
      return (
        <div className="w-full max-w-[280px]">
          <Tabs.Container>
            <Tabs.Item
              isActive={state.active === 'tab-1'}
              onClick={() => setState({ active: 'tab-1' })}
            >
              {copy.tabsOverview}
            </Tabs.Item>
            <Tabs.Item
              isActive={state.active === 'tab-2'}
              onClick={() => setState({ active: 'tab-2' })}
            >
              {copy.tabsFoundations}
            </Tabs.Item>
            <Tabs.Item
              isActive={state.active === 'tab-3'}
              onClick={() => setState({ active: 'tab-3' })}
            >
              {copy.tabsComponents}
            </Tabs.Item>
          </Tabs.Container>
        </div>
      );
    },
  },
  {
    id: 'PL. 12',
    slug: 'accordion',
    name: 'Accordion',
    category: 'Navigation',
    title: '문헌형 접기와 펼치기',
    meta: 'Accordion.Container · Accordion.Item · defaultExpanded',
    axes: [
      {
        key: 'expanded',
        label: 'defaultExpanded',
        options: [
          { value: 'true', label: 'expanded' },
          { value: 'false', label: 'collapsed' },
        ],
      },
    ],
    stage: (state, _setState, lang) => {
      const copy = PLATE_STAGE_COPY[lang];
      return (
        <div className="w-full max-w-[280px] bg-bg-surface border-2 border-border-default rounded-sm">
          <Accordion.Container key={state.expanded}>
            <Accordion.Item title={copy.accordionQ1} defaultExpanded={state.expanded === 'true'}>
              {copy.accordionA1}
            </Accordion.Item>
            <Accordion.Item title={copy.accordionQ2}>{copy.accordionA2}</Accordion.Item>
          </Accordion.Container>
        </div>
      );
    },
  },
  {
    id: 'PL. 13',
    slug: 'pagination',
    name: 'Pagination',
    category: 'Navigation',
    title: '판면 번호 이동 장치',
    meta: 'Pagination · tabular-nums · 40px tap target',
    axes: [
      {
        key: 'totalPages',
        label: 'totalPages',
        options: [
          { value: '5', label: '5' },
          { value: '10', label: '10' },
        ],
      },
    ],
    defaultState: { totalPages: '5', page: '2' },
    stage: (state, setState) => (
      <Pagination
        currentPage={Number(state.page ?? 2)}
        totalPages={Number(state.totalPages ?? 5)}
        onPageChange={(page) => setState({ page: String(page) })}
      />
    ),
  },
  {
    id: 'PL. 14',
    slug: 'top-bar',
    name: 'TopBar',
    category: 'Navigation',
    title: '데스크톱 공통 3분할 헤더',
    meta: 'TopBar · brand / nav / actions · sticky',
    axes: [
      {
        key: 'sticky',
        label: 'sticky',
        options: [
          { value: 'true', label: 'true' },
          { value: 'false', label: 'false' },
        ],
      },
    ],
    stage: (state) => (
      <div className="w-full">
        <TopBar
          sticky={state.sticky === 'true'}
          brand={<MindulleLogo size={22} />}
          nav={
            <>
              <a
                className="inline-flex items-center justify-center min-h-11 sm:min-h-10 min-w-11 sm:min-w-10 px-2 text-xs text-text-secondary"
                href="#docs"
              >
                Docs
              </a>
              <a
                className="inline-flex items-center justify-center min-h-11 sm:min-h-10 min-w-11 sm:min-w-10 px-2 text-xs text-text-secondary"
                href="#components"
              >
                Components
              </a>
            </>
          }
          actions={<span className="font-mono text-xs-tight text-fd-muted-foreground">ED. 06</span>}
        />
      </div>
    ),
  },
  {
    id: 'PL. 15',
    slug: 'mobile-header',
    name: 'MobileHeader',
    category: 'Navigation',
    title: '모바일 56px 타이틀 바',
    meta: 'MobileHeader · menuExpanded · 40px menu',
    axes: [
      {
        key: 'menu',
        label: 'menuExpanded',
        options: [
          { value: 'true', label: 'open' },
          { value: 'false', label: 'closed' },
        ],
      },
    ],
    stage: (state, _setState, lang) => {
      const copy = PLATE_STAGE_COPY[lang];
      return (
        <div className="w-full max-w-[390px] border border-border-subtle">
          <MobileHeader
            title={copy.mobileHeaderTitle}
            menuLabel={copy.mobileHeaderMenuLabel}
            menuExpanded={state.menu === 'true'}
            onMenuClick={() => undefined}
          />
        </div>
      );
    },
  },
  {
    id: 'PL. 16',
    slug: 'table-of-contents',
    name: 'TableOfContents',
    category: 'Navigation',
    title: '문헌형 목차와 골드 활성 바',
    meta: 'TableOfContents · activeId · 2px rail',
    axes: [
      {
        key: 'active',
        label: 'activeId',
        options: [
          { value: 'philosophy', label: 'philosophy' },
          { value: 'colors', label: 'colors' },
          { value: 'typography', label: 'typography' },
        ],
      },
    ],
    stage: (state, _setState, lang) => {
      const copy = PLATE_STAGE_COPY[lang];
      return (
        <div className="w-full max-w-[250px]">
          <TableOfContents
            aria-label={copy.tocAriaLabel}
            items={[
              { id: 'philosophy', label: copy.tocItem1 },
              { id: 'colors', label: copy.tocItem2 },
              { id: 'typography', label: copy.tocItem3, depth: 1 },
            ]}
            activeId={state.active}
          />
        </div>
      );
    },
  },

  // ── Overlays ──────────────────────────────────────────────────────────────
  {
    id: 'PL. 17',
    slug: 'modal',
    name: 'Modal',
    category: 'Feedback',
    title: '포커스 트랩 + Escape 닫기 다이얼로그',
    meta: 'Modal · isOpen · role="dialog" · aria-modal',
    axes: [
      {
        key: 'open',
        label: 'isOpen',
        options: [
          { value: 'false', label: 'closed' },
          { value: 'true', label: 'open' },
        ],
      },
    ],
    stage: (state, setState, lang) => {
      const copy = PLATE_STAGE_COPY[lang];
      return (
        <div className="flex flex-col items-center gap-2">
          <Button size="sm" onClick={() => setState({ open: 'true' })}>
            {copy.modalOpenButton}
          </Button>
          <span className="font-mono text-xs-tight text-fd-muted-foreground">
            {copy.modalHelper}
          </span>
          <Modal
            isOpen={state.open === 'true'}
            onClose={() => setState({ open: 'false' })}
            title={copy.modalTitle}
            description={copy.modalDescription}
            footer={
              <>
                <Button variant="secondary" size="sm" onClick={() => setState({ open: 'false' })}>
                  {copy.modalCancel}
                </Button>
                <Button size="sm" onClick={() => setState({ open: 'false' })}>
                  {copy.modalConfirm}
                </Button>
              </>
            }
          >
            <p className="text-sm text-text-secondary">
              {copy.modalBodyBeforeCode}
              <code className="font-mono text-xs-tight">children</code>
              {copy.modalBodyAfterCode}
            </p>
          </Modal>
        </div>
      );
    },
  },
  {
    id: 'PL. 18',
    slug: 'toast',
    name: 'Toast',
    category: 'Feedback',
    title: '비차단 상태 알림',
    meta: 'Toast · type · onClose · max-w-sm',
    axes: [
      {
        key: 'type',
        label: 'type',
        options: [
          { value: 'info', label: 'info' },
          { value: 'success', label: 'success' },
          { value: 'warning', label: 'warning' },
          { value: 'danger', label: 'danger' },
        ],
      },
    ],
    stage: (state, _setState, lang) => {
      const copy = PLATE_STAGE_COPY[lang];
      return (
        <div className="w-full max-w-[260px]">
          <Toast
            title={copy.toastTitle}
            description={copy.toastDescription}
            type={state.type as 'info'}
          />
        </div>
      );
    },
  },
  {
    id: 'PL. 19',
    slug: 'tooltip',
    name: 'Tooltip',
    category: 'Feedback',
    title: '짧은 보조 설명의 반전 표면',
    meta: 'Tooltip · content · position · hover',
    axes: [
      {
        key: 'position',
        label: 'position',
        options: [
          { value: 'top', label: 'top' },
          { value: 'bottom', label: 'bottom' },
        ],
      },
    ],
    stage: (state, _setState, lang) => {
      const copy = PLATE_STAGE_COPY[lang];
      return (
        <Tooltip content={copy.tooltipContent} position={state.position as 'top'}>
          <button
            type="button"
            aria-label={copy.tooltipContent}
            className="inline-flex items-center min-h-11 sm:min-h-10 px-3 rounded-sm border-2 border-border-default bg-bg-surface text-text-primary text-sm"
          >
            {copy.tooltipButton}
          </button>
        </Tooltip>
      );
    },
  },
  {
    id: 'PL. 20',
    slug: 'hover-preview',
    name: 'HoverPreview',
    category: 'Feedback',
    title: '문맥을 벗어나지 않는 위키 미리보기',
    meta: 'HoverPreview · fetchNote · 300ms delay',
    stage: (_state, _setState, lang) => {
      const copy = PLATE_STAGE_COPY[lang];
      return (
        <p className="m-0 max-w-[250px] text-sm leading-relaxed text-text-secondary break-keep">
          {copy.hoverBeforeLink}
          <HoverPreview
            slug={`mds-docs-${lang}`}
            href="https://design.sonagi.space"
            fetchNote={async () => ({
              title: copy.hoverNoteTitle,
              excerpt: copy.hoverNoteExcerpt,
            })}
          >
            <span className="font-semibold text-brand-primary underline decoration-1 underline-offset-2">
              {copy.hoverLinkText}
            </span>
          </HoverPreview>
          {copy.hoverAfterLink}
        </p>
      );
    },
  },

  // ── Brand ─────────────────────────────────────────────────────────────────
  {
    id: 'PL. 21',
    slug: 'mindulle-logo',
    name: 'MindulleLogo',
    category: 'Brand',
    title: 'Option 1 · THE SINGLE SEED / PARASOL 심볼',
    meta: 'MindulleLogo · 2px stem · size · withBackground',
    axes: [
      {
        key: 'size',
        label: 'size',
        options: [
          { value: '24', label: '24' },
          { value: '40', label: '40' },
          { value: '56', label: '56' },
        ],
      },
      {
        key: 'background',
        label: 'withBackground',
        options: [
          { value: 'false', label: 'false' },
          { value: 'true', label: 'true' },
        ],
      },
    ],
    stage: (state) => (
      <MindulleLogo size={Number(state.size)} withBackground={state.background === 'true'} />
    ),
  },
  {
    id: 'PL. 22',
    slug: 'sonagi-logo',
    name: 'SonagiLogo',
    category: 'Brand',
    title: 'Tier 3 에디토리얼 워드마크',
    meta: 'SonagiLogo · height · Tier 3 only',
    axes: [
      {
        key: 'height',
        label: 'height',
        options: [
          { value: '24', label: '24' },
          { value: '28', label: '28' },
          { value: '40', label: '40' },
        ],
      },
    ],
    stage: (state) => (
      <div className="text-text-primary">
        <SonagiLogo height={Number(state.height)} />
      </div>
    ),
  },
];

const FILTERS: { key: 'all' | PlateCategory; label: string; count: number }[] = [
  { key: 'all', label: 'All', count: PLATES_REGISTRY.length },
  ...CATEGORY_ORDER.map((category) => ({
    key: category as 'all' | PlateCategory,
    label: category,
    count: PLATES_REGISTRY.filter((plate) => plate.category === category).length,
  })),
];

function initialPlateState(plate: PlateDefinition): PlateState {
  const state: PlateState = { ...(plate.defaultState ?? {}) };
  for (const axis of plate.axes ?? []) {
    if (!(axis.key in state)) state[axis.key] = axis.options[0].value;
  }
  return state;
}

const SEMANTIC_DOT_BY_VALUE: Record<string, string> = {
  info: 'bg-state-info',
  success: 'bg-state-success',
  warning: 'bg-state-warning',
  danger: 'bg-state-danger',
};

function TogglePill({
  active,
  onClick,
  children,
  ariaLabel,
  dotClass,
  filterKey,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
  ariaLabel?: string;
  dotClass?: string;
  filterKey?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      aria-label={ariaLabel}
      data-plates-filter={filterKey}
      className={[
        'inline-flex items-center justify-center gap-1.5 min-h-11 sm:min-h-10 min-w-11 sm:min-w-10 rounded-sm px-3',
        'font-mono text-xs-tight border-2 transition-colors duration-150 cursor-pointer',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent focus-visible:ring-offset-2',
        active
          ? 'border-fd-foreground bg-fd-background text-fd-foreground font-semibold'
          : 'border-fd-border bg-transparent text-text-secondary hover:text-fd-foreground hover:border-fd-foreground',
      ].join(' ')}
    >
      {dotClass ? (
        <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${dotClass}`} aria-hidden="true" />
      ) : null}
      <span>{children}</span>
    </button>
  );
}

function PlateCard({ plate }: { plate: PlateDefinition }) {
  const { lang } = useLanguage();
  const [state, setState] = useState<PlateState>(() => initialPlateState(plate));
  const patch = (next: PlateState) => setState((prev) => ({ ...prev, ...next }));
  const plateTitle = lang === 'en' ? (PLATE_TITLES_EN[plate.slug] ?? plate.title) : plate.title;

  return (
    <article data-plate={plate.id} className="bg-fd-background flex flex-col">
      <div className="mds-plates-stage mds-blueprint-grid min-h-[180px] grid place-items-center relative p-6 overflow-hidden">
        <span className="absolute top-3 left-3.5 font-mono text-xs-tight tracking-wider text-fd-muted-foreground">
          {plate.id}
        </span>
        <div className="w-full flex items-center justify-center">
          {plate.stage(state, patch, lang)}
        </div>
      </div>

      {plate.axes ? (
        <div
          role="group"
          aria-label={`${plate.name} variant controls`}
          className="border-t-2 border-fd-border bg-fd-muted/30 px-3 py-2 flex flex-wrap items-center gap-x-4 gap-y-1"
        >
          {plate.axes.map((axis) => (
            <div key={axis.key} className="flex flex-wrap items-center gap-1">
              <span className="font-mono text-xs-tight uppercase tracking-label text-fd-muted-foreground mr-1">
                {axis.label}
              </span>
              {axis.options.map((option) => (
                <TogglePill
                  key={option.value}
                  active={state[axis.key] === option.value}
                  onClick={() => patch({ [axis.key]: option.value })}
                  dotClass={
                    axis.key === 'color' || axis.key === 'type'
                      ? SEMANTIC_DOT_BY_VALUE[option.value]
                      : undefined
                  }
                >
                  {lang === 'en' && option.labelEn ? option.labelEn : option.label}
                </TogglePill>
              ))}
            </div>
          ))}
        </div>
      ) : (
        <div className="border-t-2 border-fd-border bg-fd-muted/30 px-4 py-2 font-mono text-xs-tight text-fd-muted-foreground">
          live · hover to preview
        </div>
      )}

      <div className="p-4 flex-1 flex flex-col justify-between gap-2">
        <div>
          <b className="block text-sm-tight font-semibold mb-1">{plateTitle}</b>
          <span className="font-mono text-xs-tight text-fd-muted-foreground">{plate.meta}</span>
        </div>
        <Link
          href={`/docs/components/${plate.slug}`}
          className="inline-flex items-center min-h-11 sm:min-h-10 font-mono text-xs-tight text-brand-primary underline underline-offset-4"
        >
          Spec →
        </Link>
      </div>
    </article>
  );
}

export function PlatesCatalogue() {
  const { lang } = useLanguage();
  const copy = PLATES_COPY[lang];
  const [filter, setFilter] = useState<'all' | PlateCategory>('all');
  const [query, setQuery] = useState('');
  const normalizedQuery = query.trim().toLowerCase();
  const visible = PLATES_REGISTRY.filter((plate) => {
    const matchesCategory = filter === 'all' || plate.category === filter;
    if (!matchesCategory) return false;
    if (!normalizedQuery) return true;
    const haystack = [
      plate.id,
      plate.slug,
      plate.name,
      plate.category,
      plate.title,
      PLATE_TITLES_EN[plate.slug] ?? '',
      plate.meta,
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(normalizedQuery);
  });

  return (
    <div className="not-prose" data-plates-catalogue="">
      <div
        role="group"
        aria-label="Filter specimen plates by category"
        className="flex flex-wrap items-center gap-2 mb-4"
      >
        {FILTERS.map((item) => (
          <TogglePill
            key={item.key}
            active={filter === item.key}
            onClick={() => setFilter(item.key)}
            filterKey={item.key}
          >
            {item.key === 'all' ? `All ${item.count}` : `${item.label} ${item.count}`}
          </TogglePill>
        ))}
        <span
          data-plates-count=""
          className="ml-auto font-mono text-xs-tight text-fd-muted-foreground"
        >
          {visible.length} / {PLATES_REGISTRY.length} plates
        </span>
      </div>

      <div className="mb-6 flex flex-wrap items-center gap-2">
        <label
          htmlFor="plates-search"
          className="font-mono text-xs-tight font-semibold uppercase tracking-label text-fd-muted-foreground"
        >
          Search
        </label>
        <div className="min-w-48 flex-1 sm:max-w-md">
          <Input
            id="plates-search"
            type="search"
            aria-label={copy.searchAriaLabel}
            data-plates-search=""
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={copy.searchPlaceholder}
          />
        </div>
        {query ? (
          <button
            type="button"
            onClick={() => setQuery('')}
            className="mds-focus-ring inline-flex min-h-11 sm:min-h-10 items-center justify-center rounded-sm border-2 border-fd-border bg-fd-background px-3 font-mono text-xs-tight font-semibold text-fd-foreground hover:border-brand-primary transition-colors cursor-pointer"
          >
            Clear
          </button>
        ) : null}
      </div>

      {visible.length === 0 ? (
        <div
          data-plates-empty=""
          className="rounded-sm border-2 border-fd-border bg-fd-background p-8 text-center"
        >
          <p className="m-0 mb-1 font-mono text-xs-tight font-semibold uppercase tracking-label text-brand-primary">
            0 / {PLATES_REGISTRY.length} plates
          </p>
          <p className="m-0 text-sm-tight text-text-secondary break-keep">{copy.emptyMessage}</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[2px] bg-fd-border border border-fd-border">
          {visible.map((plate) => (
            <PlateCard key={plate.id} plate={plate} />
          ))}
        </div>
      )}
    </div>
  );
}
