'use client';

import React, { useState } from 'react';
import {
  Button,
  Badge,
  Card,
  Input,
  Modal,
  Pagination,
  Textarea,
  Select,
  Checkbox,
  Radio,
  Tabs,
  Accordion,
  Avatar,
  ListItem,
  HoverPreview,
  MindulleLogo,
  Toast,
  Tooltip,
  TopBar,
  MobileHeader,
  TableOfContents,
  SonagiLogo,
} from '@mindulle/ui';

interface ComponentPreviewProps {
  name: string;
  defaultProps?: Record<string, string | number | boolean>;
}

interface ControlAxis {
  key: string;
  label: string;
  options: { value: string; label: string }[];
}

type PreviewState = Record<string, string>;
type PreviewSet = (patch: PreviewState) => void;

/**
 * Interactive prop controls for every component in `@mindulle/ui`.
 * Each axis writes into one shared state bag; `renderComponent()` and
 * `getCodeSnippet()` both read it, so the snippet always mirrors the stage.
 */
const CONTROL_AXES: Record<string, ControlAxis[]> = {
  Button: [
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
    {
      key: 'disabled',
      label: 'disabled',
      options: [
        { value: 'false', label: 'false' },
        { value: 'true', label: 'true' },
      ],
    },
  ],
  Badge: [
    {
      key: 'variant',
      label: 'variant',
      options: [
        { value: 'pill', label: 'pill' },
        { value: 'label', label: 'label' },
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
  Card: [
    {
      key: 'elevation',
      label: 'elevation',
      options: [
        { value: 'flat', label: 'flat' },
        { value: 'raised', label: 'raised' },
        { value: 'floating', label: 'floating' },
      ],
    },
    {
      key: 'clickable',
      label: 'clickable',
      options: [
        { value: 'false', label: 'false' },
        { value: 'true', label: 'true' },
      ],
    },
  ],
  Input: [
    {
      key: 'error',
      label: 'error',
      options: [
        { value: 'false', label: 'false' },
        { value: 'true', label: 'true' },
      ],
    },
    {
      key: 'disabled',
      label: 'disabled',
      options: [
        { value: 'false', label: 'false' },
        { value: 'true', label: 'true' },
      ],
    },
  ],
  Textarea: [
    {
      key: 'error',
      label: 'error',
      options: [
        { value: 'false', label: 'false' },
        { value: 'true', label: 'true' },
      ],
    },
    {
      key: 'disabled',
      label: 'disabled',
      options: [
        { value: 'false', label: 'false' },
        { value: 'true', label: 'true' },
      ],
    },
  ],
  Select: [
    {
      key: 'error',
      label: 'error',
      options: [
        { value: 'false', label: 'false' },
        { value: 'true', label: 'true' },
      ],
    },
    {
      key: 'disabled',
      label: 'disabled',
      options: [
        { value: 'false', label: 'false' },
        { value: 'true', label: 'true' },
      ],
    },
  ],
  Checkbox: [
    {
      key: 'state',
      label: 'state',
      options: [
        { value: 'checked', label: 'checked' },
        { value: 'unchecked', label: 'unchecked' },
        { value: 'indeterminate', label: 'indeterminate' },
      ],
    },
    {
      key: 'disabled',
      label: 'disabled',
      options: [
        { value: 'false', label: 'false' },
        { value: 'true', label: 'true' },
      ],
    },
  ],
  Radio: [
    {
      key: 'value',
      label: 'checked',
      options: [
        { value: 'option-1', label: 'option-1' },
        { value: 'option-2', label: 'option-2' },
      ],
    },
    {
      key: 'disabled',
      label: 'disabled',
      options: [
        { value: 'false', label: 'false' },
        { value: 'true', label: 'true' },
      ],
    },
  ],
  Tabs: [
    {
      key: 'active',
      label: 'isActive',
      options: [
        { value: 'tab-1', label: 'tab-1' },
        { value: 'tab-2', label: 'tab-2' },
        { value: 'tab-3', label: 'tab-3' },
      ],
    },
  ],
  Accordion: [
    {
      key: 'expanded',
      label: 'defaultExpanded',
      options: [
        { value: 'true', label: 'true' },
        { value: 'false', label: 'false' },
      ],
    },
  ],
  Modal: [
    {
      key: 'withDescription',
      label: 'description',
      options: [
        { value: 'true', label: 'true' },
        { value: 'false', label: 'false' },
      ],
    },
    {
      key: 'withFooter',
      label: 'footer',
      options: [
        { value: 'true', label: 'true' },
        { value: 'false', label: 'false' },
      ],
    },
  ],
  Pagination: [
    {
      key: 'totalPages',
      label: 'totalPages',
      options: [
        { value: '5', label: '5' },
        { value: '10', label: '10' },
      ],
    },
  ],
  Avatar: [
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
  ListItem: [
    {
      key: 'interactive',
      label: 'isInteractive',
      options: [
        { value: 'true', label: 'true' },
        { value: 'false', label: 'false' },
      ],
    },
    {
      key: 'withSlots',
      label: 'left/rightSlot',
      options: [
        { value: 'true', label: 'true' },
        { value: 'false', label: 'false' },
      ],
    },
  ],
  HoverPreview: [
    {
      key: 'excerpt',
      label: 'fetchNote',
      options: [
        { value: 'short', label: 'short' },
        { value: 'long', label: 'long' },
      ],
    },
  ],
  Toast: [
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
  Tooltip: [
    {
      key: 'position',
      label: 'position',
      options: [
        { value: 'top', label: 'top' },
        { value: 'bottom', label: 'bottom' },
        { value: 'left', label: 'left' },
        { value: 'right', label: 'right' },
      ],
    },
  ],
  TopBar: [
    {
      key: 'sticky',
      label: 'sticky',
      options: [
        { value: 'true', label: 'true' },
        { value: 'false', label: 'false' },
      ],
    },
  ],
  MobileHeader: [
    {
      key: 'menuExpanded',
      label: 'menuExpanded',
      options: [
        { value: 'false', label: 'false' },
        { value: 'true', label: 'true' },
      ],
    },
  ],
  TableOfContents: [
    {
      key: 'active',
      label: 'activeId',
      options: [
        { value: 'philosophy', label: 'philosophy' },
        { value: 'colors', label: 'colors' },
        { value: 'components', label: 'components' },
      ],
    },
  ],
  MindulleLogo: [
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
  SonagiLogo: [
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
};

function initialState(
  name: string,
  defaultProps: ComponentPreviewProps['defaultProps']
): PreviewState {
  const state: PreviewState = {};
  for (const axis of CONTROL_AXES[name] ?? []) {
    state[axis.key] = axis.options[0].value;
  }
  for (const [key, value] of Object.entries(defaultProps ?? {})) {
    state[key] = String(value);
  }
  state.page = '2';
  state.open = 'false';
  return state;
}

export function ComponentPreview({ name, defaultProps = {} }: ComponentPreviewProps) {
  const [activeTab, setActiveTab] = useState<'preview' | 'code'>('preview');
  const [copied, setCopied] = useState(false);
  const [sandboxTheme, setSandboxTheme] = useState<'light' | 'dark'>('light');
  const [state, setState] = useState<PreviewState>(() => initialState(name, defaultProps));

  const patch: PreviewSet = (next) => setState((prev) => ({ ...prev, ...next }));
  const get = (key: string, fallback = '') => state[key] ?? fallback;
  const isTrue = (key: string) => get(key) === 'true';

  const axes = CONTROL_AXES[name] ?? [];

  const getCodeSnippet = () => {
    switch (name) {
      case 'Button':
        return `<Button\n  variant="${get('variant', 'primary')}"\n  size="${get('size', 'md')}"${isTrue('disabled') ? '\n  disabled' : ''}\n>\n  민들레 버튼\n</Button>`;
      case 'Badge':
        return `<Badge\n  variant="${get('variant', 'pill')}"\n  color="${get('color', 'info')}"\n>\n  상태 뱃지\n</Badge>`;
      case 'Card':
        return `<Card\n  elevation="${get('elevation', 'raised')}"${isTrue('clickable') ? '\n  clickable' : ''}\n>\n  <h4 className="text-base font-semibold">민들레 카드</h4>\n  <p className="text-sm text-text-secondary">\n    The True 2px Stem과 4px Weathered Radius가 적용된 컨테이너입니다.\n  </p>\n</Card>`;
      case 'Input':
        return `<Input\n  placeholder="이메일 주소를 입력해 주세요"${isTrue('error') ? '\n  error' : ''}${isTrue('disabled') ? '\n  disabled' : ''}\n/>`;
      case 'Textarea':
        return `<Textarea\n  label="변경 사유"\n  placeholder="내용을 자유롭게 입력해 주세요..."\n  rows={4}${isTrue('error') ? '\n  error' : ''}${isTrue('disabled') ? '\n  disabled' : ''}\n/>`;
      case 'Select':
        return `<Select\n  label="표면 단계"\n  placeholder="옵션을 선택하세요"${isTrue('error') ? '\n  error' : ''}${isTrue('disabled') ? '\n  disabled' : ''}\n>\n  <option value="1">옵션 1: 초봄 민들레</option>\n  <option value="2">옵션 2: 비바람 줄기선</option>\n  <option value="3">옵션 3: 단단한 돌멩이</option>\n</Select>`;
      case 'Checkbox':
        return `<Checkbox\n  label="약관에 동의합니다"\n  description="MDS 디자인 가이드라인을 준수합니다"\n  checked={${get('state') === 'checked'}}${get('state') === 'indeterminate' ? '\n  indeterminate' : ''}${isTrue('disabled') ? '\n  disabled' : ''}\n/>`;
      case 'Radio':
        return `<div className="space-y-2">\n  <Radio name="mds-radio" value="option-1" label="옵션 A: 스프링 스톤"${get('value') === 'option-1' ? ' checked' : ''}${isTrue('disabled') ? ' disabled' : ''} />\n  <Radio name="mds-radio" value="option-2" label="옵션 B: 앰버 골드"${get('value') === 'option-2' ? ' checked' : ''}${isTrue('disabled') ? ' disabled' : ''} />\n</div>`;
      case 'Tabs':
        return `<Tabs.Container>\n  <Tabs.Item isActive={activeTab === 'tab-1'} onClick={() => setActiveTab('tab-1')}>\n    전체보기\n  </Tabs.Item>\n  <Tabs.Item isActive={activeTab === 'tab-2'} onClick={() => setActiveTab('tab-2')}>\n    파운데이션\n  </Tabs.Item>\n  <Tabs.Item isActive={activeTab === 'tab-3'} onClick={() => setActiveTab('tab-3')}>\n    컴포넌트\n  </Tabs.Item>\n</Tabs.Container>\n\n// activeTab = '${get('active', 'tab-1')}'`;
      case 'Accordion':
        return `<Accordion.Container>\n  <Accordion.Item title="민들레 디자인 시스템이란?"${isTrue('expanded') ? ' defaultExpanded' : ''}>\n    The True 2px Stem과 마모된 4px 곡률을 헌법으로 삼는 실무 디자인 시스템입니다.\n  </Accordion.Item>\n  <Accordion.Item title="W3C 토큰은 어떻게 공급되나요?">\n    @mindulle/tokens 패키지를 통해 CSS Custom Properties 형태로 실시간 주입됩니다.\n  </Accordion.Item>\n</Accordion.Container>`;
      case 'Modal':
        return `<Modal\n  isOpen={isOpen}\n  onClose={() => setIsOpen(false)}\n  title="MDS 표준 모달"${isTrue('withDescription') ? '\n  description="백드롭·포커스 트랩·Escape 닫기가 기본 내장됩니다."' : ''}${isTrue('withFooter') ? '\n  footer={<>\n    <Button variant="secondary" size="sm" onClick={() => setIsOpen(false)}>취소</Button>\n    <Button size="sm" onClick={() => setIsOpen(false)}>확인</Button>\n  </>}' : ''}\n>\n  <p className="text-sm text-text-secondary">모달 본문은 children 슬롯에 들어갑니다.</p>\n</Modal>`;
      case 'Pagination':
        return `<Pagination\n  currentPage={currentPage}\n  totalPages={${get('totalPages', '5')}}\n  onPageChange={(page) => setCurrentPage(page)}\n/>`;
      case 'Avatar':
        return `<Avatar size="${get('size', 'md')}" initials="MD" />`;
      case 'ListItem':
        return `<ListItem\n  title="민들레 스튜디오 코어 패키지"\n  description="@mindulle/tokens 및 @mindulle/ui 배포본"${isTrue('interactive') ? '' : '\n  isInteractive={false}'}${isTrue('withSlots') ? '\n  leftSlot={<Avatar size="sm" initials="MD" />}\n  rightSlot={<Badge color="success">v2</Badge>}' : ''}\n/>`;
      case 'HoverPreview':
        return `<HoverPreview\n  slug="mds-docs"\n  href="https://design.sonagi.space"\n  fetchNote={async (slug) => ({\n    title: '민들레 공식 문서 포털',\n    excerpt: ${
          get('excerpt') === 'long'
            ? "'22종 컴포넌트 실시간 프리뷰와 W3C 토큰 매트릭스, 그리고 4px 곡률·2px 획 헌법을 한 자리에서 확인합니다.'"
            : "'22종 컴포넌트 실시간 프리뷰와 W3C 토큰 매트릭스'"
        }\n  })}\n>\n  MDS 공식 문서 포털\n</HoverPreview>`;
      case 'MindulleLogo':
        return `<MindulleLogo size={${get('size', '40')}}${isTrue('background') ? ' withBackground' : ''} />`;
      case 'Toast':
        return `<Toast\n  title="저장 완료"\n  description="변경 사항이 반영되었습니다."\n  type="${get('type', 'info')}"\n  onClose={() => setOpen(false)}\n/>`;
      case 'Tooltip':
        return `<Tooltip content="검색" position="${get('position', 'top')}">\n  <button type="button" aria-label="검색">검색</button>\n</Tooltip>`;
      case 'TopBar':
        return `<TopBar\n  sticky={${isTrue('sticky')}}\n  brand={<MindulleLogo size={28} />}\n  nav={<>\n    <a href="/docs">Docs</a>\n    <a href="/blog">Blog</a>\n  </>}\n  actions={<span>Theme</span>}\n/>`;
      case 'MobileHeader':
        return `<MobileHeader\n  title="민들레 정원"\n  menuExpanded={${isTrue('menuExpanded')}}\n  onMenuClick={() => setDrawerOpen(true)}\n/>`;
      case 'TableOfContents':
        return `<TableOfContents\n  items={[\n    { id: 'philosophy', label: '1. 디자인 철학' },\n    { id: 'colors', label: '2. 색상 시스템' },\n    { id: 'components', label: '4. 컴포넌트', depth: 1 },\n  ]}\n  activeId="${get('active', 'colors')}"\n/>`;
      case 'SonagiLogo':
        return `<SonagiLogo height={${get('height', '28')}} />`;
      default:
        return `<${name} />`;
    }
  };

  const renderComponent = () => {
    switch (name) {
      case 'Button':
        return (
          <Button
            variant={get('variant', 'primary') as 'primary'}
            size={get('size', 'md') as 'md'}
            disabled={isTrue('disabled')}
          >
            민들레 버튼 ({get('variant', 'primary')}/{get('size', 'md')})
          </Button>
        );
      case 'Badge':
        return (
          <Badge variant={get('variant', 'pill') as 'pill'} color={get('color', 'info') as 'info'}>
            상태 뱃지 ({get('color', 'info')})
          </Badge>
        );
      case 'Card':
        return (
          <Card
            elevation={get('elevation', 'raised') as 'raised'}
            clickable={isTrue('clickable')}
            className="max-w-md w-full"
          >
            <div className="flex items-center gap-3 mb-2">
              <MindulleLogo size={24} />
              <h4 className="font-semibold text-base">민들레 카드 컨테이너</h4>
            </div>
            <p className="text-sm text-text-secondary leading-relaxed">
              MDS v0.1.0의 The True 2px Stem 경계선과 선명한 면 분할이 적용된 표준 카드입니다.
            </p>
          </Card>
        );
      case 'Input':
        return (
          <div className="w-full max-w-sm space-y-2">
            <Input
              placeholder="이메일 주소를 입력해 주세요"
              error={isTrue('error')}
              disabled={isTrue('disabled')}
            />
          </div>
        );
      case 'Textarea':
        return (
          <div className="w-full max-w-md">
            <Textarea
              label="변경 사유"
              description={
                isTrue('error') ? '필수 입력입니다.' : '릴리즈 노트에 그대로 반영됩니다.'
              }
              placeholder="내용을 자유롭게 입력해 주세요..."
              rows={4}
              error={isTrue('error')}
              disabled={isTrue('disabled')}
            />
          </div>
        );
      case 'Select':
        return (
          <div className="w-full max-w-sm">
            <Select
              label="표면 단계"
              description={
                isTrue('error') ? '유효하지 않은 값입니다.' : '기본 표면은 Surface 입니다.'
              }
              placeholder="옵션을 선택하세요"
              error={isTrue('error')}
              disabled={isTrue('disabled')}
              defaultValue=""
            >
              <option value="1">옵션 1: 초봄 민들레</option>
              <option value="2">옵션 2: 비바람 줄기선</option>
              <option value="3">옵션 3: 단단한 돌멩이</option>
            </Select>
          </div>
        );
      case 'Checkbox':
        return (
          <div className="space-y-3">
            <Checkbox
              label="디자인 시스템 거버넌스 준수"
              description="단일 SSOT 원칙에 따라 토큰을 사용합니다."
              checked={get('state') === 'checked'}
              indeterminate={get('state') === 'indeterminate'}
              disabled={isTrue('disabled')}
              readOnly
            />
          </div>
        );
      case 'Radio':
        return (
          <div className="space-y-3">
            <Radio
              name="radio-group-preview"
              value="option-1"
              label="회색 돌멩이 (Weathered Stone)"
              description="차콜 아스팔트와 자갈돌 서피스"
              checked={get('value') === 'option-1'}
              disabled={isTrue('disabled')}
              readOnly
            />
            <Radio
              name="radio-group-preview"
              value="option-2"
              label="민들레 골드 (Dandelion Gold)"
              description="생명력을 불어넣는 포인트"
              checked={get('value') === 'option-2'}
              disabled={isTrue('disabled')}
              readOnly
            />
          </div>
        );
      case 'Tabs':
        return (
          <div className="w-full max-w-md">
            <Tabs.Container>
              <Tabs.Item
                isActive={get('active') === 'tab-1'}
                onClick={() => patch({ active: 'tab-1' })}
              >
                전체보기
              </Tabs.Item>
              <Tabs.Item
                isActive={get('active') === 'tab-2'}
                onClick={() => patch({ active: 'tab-2' })}
              >
                파운데이션
              </Tabs.Item>
              <Tabs.Item
                isActive={get('active') === 'tab-3'}
                onClick={() => patch({ active: 'tab-3' })}
              >
                컴포넌트
              </Tabs.Item>
            </Tabs.Container>
          </div>
        );
      case 'Accordion':
        return (
          <div className="w-full max-w-md">
            <Accordion.Container key={get('expanded')}>
              <Accordion.Item
                title="민들레 디자인 시스템이란?"
                defaultExpanded={isTrue('expanded')}
              >
                <div className="py-2 text-sm text-text-secondary">
                  The True 2px Stem과 마모된 4px 곡률을 헌법으로 삼는 실무 디자인 시스템입니다.
                </div>
              </Accordion.Item>
              <Accordion.Item title="W3C 토큰은 어떻게 공급되나요?">
                <div className="py-2 text-sm text-text-secondary">
                  @mindulle/tokens 패키지를 통해 CSS Custom Properties 형태로 실시간 주입됩니다.
                </div>
              </Accordion.Item>
            </Accordion.Container>
          </div>
        );
      case 'Modal':
        return (
          <div className="flex flex-col items-center gap-4">
            <Button onClick={() => patch({ open: 'true' })}>모달 다이얼로그 열기</Button>
            <Modal
              isOpen={get('open') === 'true'}
              onClose={() => patch({ open: 'false' })}
              title="MDS 표준 모달 다이얼로그"
              description={
                isTrue('withDescription')
                  ? '백드롭·포커스 트랩·Escape 닫기가 기본 내장된 접근성 표준 모달입니다.'
                  : undefined
              }
              footer={
                isTrue('withFooter') ? (
                  <>
                    <Button variant="secondary" size="sm" onClick={() => patch({ open: 'false' })}>
                      취소
                    </Button>
                    <Button size="sm" onClick={() => patch({ open: 'false' })}>
                      확인
                    </Button>
                  </>
                ) : undefined
              }
            >
              <p className="text-sm text-text-secondary">모달 본문은 children 슬롯에 들어갑니다.</p>
            </Modal>
          </div>
        );
      case 'Pagination':
        return (
          <div className="flex justify-center">
            <Pagination
              currentPage={Number(get('page', '2'))}
              totalPages={Number(get('totalPages', '5'))}
              onPageChange={(page) => patch({ page: String(page) })}
            />
          </div>
        );
      case 'Avatar':
        return (
          <div className="flex items-center gap-6">
            <Avatar size={get('size', 'md') as 'md'} initials="MD" />
            <Avatar size="md" initials="SO" />
            <Avatar size="lg" initials="DS" />
          </div>
        );
      case 'ListItem':
        return (
          <div className="w-full max-w-md border-2 border-border-default rounded-sm overflow-hidden bg-bg-surface">
            <ListItem
              title="민들레 스튜디오 코어 패키지"
              description="@mindulle/tokens 및 @mindulle/ui 배포본"
              isInteractive={isTrue('interactive')}
              leftSlot={isTrue('withSlots') ? <Avatar initials="MD" size="sm" /> : undefined}
              rightSlot={isTrue('withSlots') ? <Badge color="success">v2</Badge> : undefined}
            />
            <ListItem
              title="W3C 시맨틱 디자인 토큰"
              description="Primitives → Semantics 2-Tier"
              isInteractive={isTrue('interactive')}
            />
          </div>
        );
      case 'HoverPreview':
        return (
          <div className="text-sm text-text-secondary max-w-md">
            <span>프로젝트에 대한 자세한 정보는 </span>
            <HoverPreview
              slug="mds-docs"
              href="https://design.sonagi.space"
              fetchNote={async () => ({
                title: '민들레 디자인 시스템 (MDS)',
                excerpt:
                  get('excerpt') === 'long'
                    ? '22종 컴포넌트 실시간 프리뷰와 W3C 토큰 매트릭스, 그리고 4px 곡률·2px 획 헌법을 한 자리에서 확인합니다.'
                    : 'The True 2px Stem과 4px Weathered Radius가 적용된 공식 포털입니다.',
              })}
            >
              <span className="font-semibold text-brand-primary underline decoration-1 underline-offset-2">
                MDS 공식 문서 포털
              </span>
            </HoverPreview>
            <span>에서 확인하실 수 있습니다.</span>
          </div>
        );
      case 'MindulleLogo':
        return (
          <MindulleLogo size={Number(get('size', '40'))} withBackground={isTrue('background')} />
        );
      case 'Toast':
        return (
          <div className="w-full max-w-md">
            <Toast
              title="저장 완료"
              description="변경 사항이 반영되었습니다."
              type={get('type', 'info') as 'info'}
            />
          </div>
        );
      case 'Tooltip':
        return (
          <Tooltip content="검색" position={get('position', 'top') as 'top'}>
            <button
              type="button"
              aria-label="검색"
              className="inline-flex items-center min-h-10 px-3 rounded-sm border-2 border-border-default bg-bg-surface text-text-primary text-sm"
            >
              검색 (호버)
            </button>
          </Tooltip>
        );
      case 'TopBar':
        return (
          <div className="w-full">
            <TopBar
              sticky={isTrue('sticky')}
              brand={<MindulleLogo size={24} />}
              nav={
                <>
                  <a className="text-sm text-text-secondary hover:text-text-primary" href="#docs">
                    Docs
                  </a>
                  <a
                    className="text-sm text-text-secondary hover:text-text-primary"
                    href="#components"
                  >
                    Components
                  </a>
                </>
              }
              actions={<span className="text-xs text-text-muted">Theme</span>}
            />
          </div>
        );
      case 'MobileHeader':
        return (
          <div className="w-full max-w-[390px] border border-border-subtle">
            <MobileHeader
              title="민들레 정원"
              menuExpanded={isTrue('menuExpanded')}
              onMenuClick={() => undefined}
            />
          </div>
        );
      case 'TableOfContents':
        return (
          <div className="w-full max-w-[260px]">
            <TableOfContents
              items={[
                { id: 'philosophy', label: '1. 디자인 철학' },
                { id: 'colors', label: '2. 색상 시스템' },
                { id: 'components', label: '4. 컴포넌트', depth: 1 },
              ]}
              activeId={get('active', 'colors')}
              onSelect={(id) => patch({ active: id })}
            />
          </div>
        );
      case 'SonagiLogo':
        return (
          <div className="flex items-center gap-6 text-text-primary">
            <SonagiLogo height={Number(get('height', '28'))} />
            <SonagiLogo height={40} />
          </div>
        );
      default:
        return (
          <div className="text-sm text-fd-muted-foreground">
            {name} 컴포넌트 프리뷰가 준비되었습니다.
          </div>
        );
    }
  };

  const copyCode = () => {
    navigator.clipboard.writeText(getCodeSnippet());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      data-audit-block="preview"
      className="not-prose my-6 rounded-sm border-2 border-fd-border bg-fd-card overflow-hidden"
    >
      {/* Top Header / Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-fd-border bg-fd-muted/50 px-4 py-2 text-xs">
        <div className="flex items-center gap-2">
          {(['preview', 'code'] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              aria-pressed={activeTab === tab}
              className={`inline-flex items-center min-h-10 px-3 py-1 font-semibold rounded-sm border-2 ${
                activeTab === tab
                  ? 'bg-fd-background text-fd-foreground border-fd-border'
                  : 'border-transparent text-fd-muted-foreground hover:text-fd-foreground'
              }`}
            >
              {tab === 'preview' ? 'Preview' : 'Code'}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center rounded-sm border border-fd-border bg-fd-background p-0.5">
            {(['light', 'dark'] as const).map((theme) => (
              <button
                key={theme}
                type="button"
                onClick={() => setSandboxTheme(theme)}
                aria-pressed={sandboxTheme === theme}
                className={`inline-flex items-center min-h-10 px-2.5 py-0.5 rounded-sm text-xs font-medium ${
                  sandboxTheme === theme ? 'bg-fd-card text-brand-primary font-bold' : 'opacity-60'
                }`}
              >
                {theme === 'light' ? 'Light' : 'Dark'}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={copyCode}
            className="flex items-center min-h-10 gap-1.5 px-3 py-1 rounded-sm bg-fd-background border border-fd-border text-fd-foreground hover:bg-fd-muted transition-colors text-xs font-medium shrink-0 whitespace-nowrap"
          >
            <svg
              className="w-3.5 h-3.5 opacity-70"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <rect x="9" y="9" width="13" height="13" rx="2" ry="2" strokeWidth="2" />
              <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" strokeWidth="2" />
            </svg>
            <span>{copied ? '완료' : '복사'}</span>
          </button>
        </div>
      </div>

      {/* Main Preview Area — responsive padding so MobileHeader fits at 390px */}
      {activeTab === 'preview' ? (
        <div
          data-preview-stage
          data-theme={sandboxTheme}
          className={`min-h-[200px] flex items-center justify-center px-4 sm:p-8 transition-colors ${
            sandboxTheme === 'dark' ? 'bg-night-950 text-ink-on-dark' : 'bg-bg-base text-ink'
          }`}
        >
          {renderComponent()}
        </div>
      ) : (
        <div className="p-4 bg-night-950 text-emerald-400 font-mono text-xs overflow-x-auto leading-relaxed border-t border-fd-border">
          <pre>{getCodeSnippet()}</pre>
        </div>
      )}

      {/* Interactive Controls Bar */}
      {axes.length > 0 && (
        <div className="border-t-2 border-fd-border bg-fd-muted/20 px-4 py-3 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs">
          {axes.map((axis) => (
            <div key={axis.key} className="flex flex-wrap items-center gap-1">
              <span className="font-semibold text-fd-muted-foreground mr-1">{axis.label}:</span>
              {axis.options.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => patch({ [axis.key]: option.value })}
                  aria-pressed={get(axis.key) === option.value}
                  className={`inline-flex items-center min-h-10 px-3 py-1 rounded-sm border-2 ${
                    get(axis.key) === option.value
                      ? 'border-brand-primary bg-fd-background text-brand-primary font-bold'
                      : 'border-transparent bg-fd-background/40 text-fd-muted-foreground hover:border-fd-border'
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
