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
import {
  MdsArrowRightIcon,
  MdsBookmarkIcon,
  MdsCheckIcon,
  MdsCopyIcon,
  MdsDocumentIcon,
  MdsLayersIcon,
  MdsSearchIcon,
  MdsShapesIcon,
} from '@mindulle/icons';
import { SingleSeedMark } from '@/components/specimen/SingleSeedMark';
import { useLanguage } from '@/lib/i18n/context';
import { VISUAL_INDEX_COPY } from '@/lib/i18n/dictionary';

const CARD_BASE = 'flex flex-col overflow-hidden rounded-sm border-2 border-fd-border bg-fd-card';
const CARD_LINK =
  'mds-focus-ring inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border-2 border-fd-border bg-fd-background font-mono text-xs-tight font-semibold text-brand-primary hover:border-brand-primary transition-colors';

function PreviewCard({
  slug,
  title,
  meta,
  href,
  viewDocsAria,
  children,
}: {
  slug: string;
  title: string;
  meta: string;
  href: string;
  viewDocsAria: string;
  children: React.ReactNode;
}) {
  return (
    <div data-visual-card={slug} className={CARD_BASE}>
      <div className="flex min-h-36 items-center justify-center border-b border-fd-border bg-fd-muted px-3 py-4">
        <div
          className={`flex w-full items-center justify-center pointer-events-auto ${
            slug === 'table-of-contents' ? 'mds-visual-toc-preview' : ''
          }`}
        >
          {children}
        </div>
      </div>
      <div className="flex items-center justify-between gap-3 p-3">
        <div className="min-w-0">
          <h3 className="m-0 block text-sm-tight font-semibold text-fd-foreground truncate">
            {title}
          </h3>
          <span className="block font-mono text-xs-tight text-fd-muted-foreground truncate">
            {meta}
          </span>
        </div>
        <Link href={href} aria-label={viewDocsAria} className={CARD_LINK}>
          →
        </Link>
      </div>
    </div>
  );
}

function DialogPreview() {
  const [open, setOpen] = useState(false);
  const { lang } = useLanguage();
  const copy = VISUAL_INDEX_COPY[lang];
  return (
    <>
      <Button size="sm" variant="secondary" onClick={() => setOpen(true)}>
        {copy.openDialog}
      </Button>
      <Modal
        isOpen={open}
        onClose={() => setOpen(false)}
        title="Mindulle Dialog"
        description={copy.dialogDescription}
        footer={
          <Button size="sm" variant="primary" onClick={() => setOpen(false)}>
            {copy.dialogConfirm}
          </Button>
        }
      >
        <span className="text-sm text-text-secondary">{copy.dialogPreview}</span>
      </Modal>
    </>
  );
}

function TabsPreview() {
  const [active, setActive] = useState<'preview' | 'props'>('preview');
  const { lang } = useLanguage();
  return (
    <Tabs.Container aria-label={VISUAL_INDEX_COPY[lang].tabsAria} className="justify-center">
      <Tabs.Item isActive={active === 'preview'} onClick={() => setActive('preview')}>
        Preview
      </Tabs.Item>
      <Tabs.Item isActive={active === 'props'} onClick={() => setActive('props')}>
        Props
      </Tabs.Item>
    </Tabs.Container>
  );
}

function PaginationPreview() {
  const [page, setPage] = useState(1);
  return <Pagination currentPage={page} totalPages={3} onPageChange={setPage} />;
}

function InputPreview() {
  const { lang } = useLanguage();
  const copy = VISUAL_INDEX_COPY[lang];
  const [customValue, setCustomValue] = useState<string | null>(null);
  return (
    <Input
      aria-label={copy.inputAria}
      placeholder={copy.inputPlaceholder}
      value={customValue ?? copy.inputDefault}
      onChange={(event) => setCustomValue(event.target.value)}
    />
  );
}

function TextareaPreview() {
  const { lang } = useLanguage();
  const copy = VISUAL_INDEX_COPY[lang];
  const [customValue, setCustomValue] = useState<string | null>(null);
  return (
    <Textarea
      aria-label={copy.textareaAria}
      rows={2}
      value={customValue ?? copy.textareaDefault}
      onChange={(event) => setCustomValue(event.target.value)}
    />
  );
}

function SelectPreview() {
  const { lang } = useLanguage();
  return (
    <Select
      aria-label={VISUAL_INDEX_COPY[lang].selectAria}
      defaultValue="mds"
      className="max-w-48"
    >
      <option value="mds">--mds-*</option>
      <option value="sng">--sng-*</option>
    </Select>
  );
}

function CheckboxPreview() {
  const { lang } = useLanguage();
  return <Checkbox label={VISUAL_INDEX_COPY[lang].checkboxLabel} defaultChecked />;
}

function ToastPreview() {
  const { lang } = useLanguage();
  const copy = VISUAL_INDEX_COPY[lang];
  return <Toast type="success" title={copy.toastTitle} description={copy.toastDescription} />;
}

function HoverPreviewDemo() {
  const { lang } = useLanguage();
  const excerpt = VISUAL_INDEX_COPY[lang].hoverExcerpt;
  return (
    <HoverPreview
      slug="design-token"
      href="/docs/components/hover-preview"
      fetchNote={() =>
        Promise.resolve({
          title: 'Design Token',
          excerpt,
        })
      }
    >
      <span className="font-mono text-xs-tight text-brand-primary underline underline-offset-4">
        design-token
      </span>
    </HoverPreview>
  );
}

function MobileHeaderPreview() {
  const { lang } = useLanguage();
  return (
    <div className="w-full overflow-hidden rounded-sm border border-border-subtle">
      <MobileHeader
        title="Specimen"
        menuLabel={VISUAL_INDEX_COPY[lang].mobileMenuLabel}
        onMenuClick={() => undefined}
      />
    </div>
  );
}

function TableOfContentsPreview() {
  const { lang } = useLanguage();
  return (
    <TableOfContents
      title="Contents"
      aria-label={VISUAL_INDEX_COPY[lang].tocAriaLabel}
      activeId="props"
      items={[
        { id: 'preview', label: 'Preview' },
        { id: 'props', label: 'Props', depth: 1 },
      ]}
    />
  );
}

function MindulleLogoPreview() {
  const { lang } = useLanguage();
  return (
    <div className="flex items-center gap-3 text-fd-foreground">
      <MindulleLogo size={44} aria-label={VISUAL_INDEX_COPY[lang].mindulleLogoAria} />
      <span className="font-cinematic text-xl">MINDULLE</span>
    </div>
  );
}

function SonagiLogoPreview() {
  const { lang } = useLanguage();
  return (
    <SonagiLogo
      height={24}
      aria-label={VISUAL_INDEX_COPY[lang].sonagiLogoAria}
      className="text-fd-foreground max-w-full"
    />
  );
}

const COMPONENT_CARDS: {
  slug: string;
  title: string;
  meta: string;
  preview: React.ReactNode;
}[] = [
  {
    slug: 'button',
    title: 'Button',
    meta: '3 variants · 3 sizes',
    preview: (
      <Button size="sm" variant="primary">
        Primary
      </Button>
    ),
  },
  {
    slug: 'badge',
    title: 'Badge',
    meta: 'pill / label / spec',
    preview: (
      <div className="flex items-center gap-2">
        <Badge variant="pill" tone="hairline" color="neutral">
          Badge
        </Badge>
        <Badge variant="label" tone="tinted" color="success">
          Live
        </Badge>
      </div>
    ),
  },
  {
    slug: 'card',
    title: 'Card',
    meta: '2px stem · flat depth',
    preview: (
      <Card elevation="raised" className="w-full max-w-56">
        <span className="block text-sm-tight font-semibold text-text-primary">Card surface</span>
        <span className="block font-mono text-xs-tight text-text-secondary">2px · 4px radius</span>
      </Card>
    ),
  },
  {
    slug: 'input',
    title: 'Input',
    meta: 'focus ring · error',
    preview: <InputPreview />,
  },
  {
    slug: 'textarea',
    title: 'Textarea',
    meta: 'multi-line · resize',
    preview: <TextareaPreview />,
  },
  {
    slug: 'select',
    title: 'Select',
    meta: 'native select',
    preview: <SelectPreview />,
  },
  {
    slug: 'checkbox',
    title: 'Checkbox',
    meta: 'checked / indeterminate',
    preview: <CheckboxPreview />,
  },
  {
    slug: 'radio',
    title: 'Radio',
    meta: 'single choice',
    preview: (
      <div className="flex flex-col gap-1">
        <Radio name="visual-radio" label="DAY" defaultChecked />
        <Radio name="visual-radio" label="NIGHT" />
      </div>
    ),
  },
  {
    slug: 'tabs',
    title: 'Tabs',
    meta: 'active underline',
    preview: <TabsPreview />,
  },
  {
    slug: 'accordion',
    title: 'Accordion',
    meta: 'disclosure',
    preview: (
      <div className="w-full max-w-64 rounded-sm border border-border-subtle">
        <Accordion.Container>
          <Accordion.Item title="Props" defaultExpanded>
            <span className="text-xs-tight text-text-secondary">defaultExpanded</span>
          </Accordion.Item>
        </Accordion.Container>
      </div>
    ),
  },
  {
    slug: 'pagination',
    title: 'Pagination',
    meta: 'page navigator',
    preview: <PaginationPreview />,
  },
  {
    slug: 'avatar',
    title: 'Avatar',
    meta: 'sm / md / lg',
    preview: (
      <div className="flex items-center gap-2">
        <Avatar initials="MD" size="sm" />
        <Avatar initials="MS" size="md" />
      </div>
    ),
  },
  {
    slug: 'list-item',
    title: 'ListItem',
    meta: 'left / right slot',
    preview: (
      <ListItem
        title="Design Token"
        description="W3C DTCG semantics"
        leftSlot={<Avatar initials="DT" size="sm" />}
        rightSlot={<MdsArrowRightIcon size={16} aria-hidden="true" />}
      />
    ),
  },
  {
    slug: 'hover-preview',
    title: 'HoverPreview',
    meta: 'wiki note popover',
    preview: <HoverPreviewDemo />,
  },
  {
    slug: 'modal',
    title: 'Dialog',
    meta: 'Modal · focus trap',
    preview: <DialogPreview />,
  },
  {
    slug: 'toast',
    title: 'Toast',
    meta: 'info / success / warning',
    preview: <ToastPreview />,
  },
  {
    slug: 'tooltip',
    title: 'Tooltip',
    meta: 'hover hint',
    preview: (
      <Tooltip content="MDS Tooltip">
        <span className="rounded-sm border border-border-default px-2 py-1 font-mono text-xs-tight text-text-primary">
          Hover me
        </span>
      </Tooltip>
    ),
  },
  {
    slug: 'top-bar',
    title: 'TopBar',
    meta: 'brand / nav / actions',
    preview: (
      <div className="w-full overflow-hidden rounded-sm border border-border-subtle">
        <TopBar
          sticky={false}
          brand={<MindulleLogo size={16} aria-hidden="true" />}
          nav={<span className="font-mono text-xs-tight text-text-primary">Nav</span>}
          actions={
            <Badge variant="spec" tone="hairline">
              Action
            </Badge>
          }
        />
      </div>
    ),
  },
  {
    slug: 'mobile-header',
    title: 'MobileHeader',
    meta: 'title + menu button',
    preview: <MobileHeaderPreview />,
  },
  {
    slug: 'table-of-contents',
    title: 'TableOfContents',
    meta: 'active section marker',
    preview: <TableOfContentsPreview />,
  },
  {
    slug: 'mindulle-logo',
    title: 'MindulleLogo',
    meta: 'THE SINGLE SEED',
    preview: <MindulleLogoPreview />,
  },
  {
    slug: 'sonagi-logo',
    title: 'SonagiLogo',
    meta: 'Tier 3 wordmark',
    preview: <SonagiLogoPreview />,
  },
];

const FOUNDATION_CARDS: {
  slug: string;
  route: string;
  title: string;
  meta: string;
  preview: React.ReactNode;
}[] = [
  {
    slug: 'colors',
    route: '/docs/foundations/colors',
    title: 'Colors',
    meta: '85:15 palette',
    preview: (
      <div className="grid w-full max-w-64 grid-cols-2 gap-2">
        <div className="flex h-16 flex-col justify-end rounded-sm border-2 border-day-amber bg-day-paper p-2">
          <span className="font-mono text-xs-tight text-day-amber">#FBF9F5</span>
        </div>
        <div className="flex h-16 flex-col justify-end rounded-sm border-2 border-night-amber bg-night-canvas p-2">
          <span className="font-mono text-xs-tight text-night-amber">#111318</span>
        </div>
      </div>
    ),
  },
  {
    slug: 'typography',
    route: '/docs/foundations/typography',
    title: 'Typography',
    meta: 'serif / sans / mono',
    preview: (
      <div className="text-center">
        <span className="block font-cinematic text-3xl text-fd-foreground">Aa 가나다</span>
        <span className="block font-sans-ui text-sm-tight text-fd-muted-foreground">UI Sans</span>
        <span className="block font-mono text-xs-tight text-brand-primary">Technical Mono</span>
      </div>
    ),
  },
  {
    slug: 'spacing',
    route: '/docs/foundations/spacing',
    title: 'Spacing',
    meta: '4px grid · 6px baseline',
    preview: (
      <div className="flex w-full max-w-56 flex-col gap-1.5">
        <span className="block h-2 w-8 rounded-sm bg-brand-primary" aria-hidden="true" />
        <span className="block h-2 w-14 rounded-sm bg-brand-primary" aria-hidden="true" />
        <span className="block h-2 w-24 rounded-sm bg-brand-primary" aria-hidden="true" />
        <span className="block h-2 w-40 rounded-sm bg-brand-primary" aria-hidden="true" />
      </div>
    ),
  },
  {
    slug: 'radius',
    route: '/docs/foundations/radius',
    title: 'Radius',
    meta: '4px weathered',
    preview: (
      <div className="flex items-end gap-3">
        <span
          className="block h-10 w-10 border-2 border-fd-border rounded-none bg-fd-background"
          title="0px"
        />
        <span
          className="block h-10 w-10 border-2 border-brand-primary rounded-sm bg-fd-background"
          title="4px"
        />
        <span
          className="block h-10 w-10 border-2 border-fd-border rounded-full bg-fd-background"
          title="full"
        />
      </div>
    ),
  },
  {
    slug: 'elevation',
    route: '/docs/foundations/elevation',
    title: 'Elevation',
    meta: 'flat · border depth',
    preview: (
      <div className="flex items-center gap-2">
        <span className="block h-12 w-14 rounded-sm border-2 border-border-subtle bg-bg-base" />
        <span className="block h-12 w-14 rounded-sm border-2 border-border-default bg-bg-surface" />
        <span className="block h-12 w-14 rounded-sm border-2 border-border-strong bg-bg-elevated" />
      </div>
    ),
  },
  {
    slug: 'motion',
    route: '/docs/foundations/motion',
    title: 'Motion',
    meta: '85% tension · 280ms',
    preview: (
      <div className="w-full max-w-56 text-center">
        <svg viewBox="0 0 200 72" className="h-14 w-full text-fd-foreground">
          <line
            x1="8"
            y1="64"
            x2="192"
            y2="64"
            stroke="currentColor"
            strokeOpacity="0.2"
            strokeWidth="1"
          />
          <line
            x1="8"
            y1="8"
            x2="192"
            y2="8"
            stroke="currentColor"
            strokeOpacity="0.2"
            strokeWidth="1"
          />
          <path
            d="M 8 64 C 56 64 96 8 192 8"
            fill="none"
            stroke="var(--mds-color-brand-primary)"
            strokeWidth="2"
          />
        </svg>
        <span className="block font-mono text-xs-tight text-fd-muted-foreground">
          cubic-bezier(0.15, 0.85, 0.25, 1)
        </span>
      </div>
    ),
  },
  {
    slug: 'motifs',
    route: '/docs/foundations/motifs',
    title: 'Motifs',
    meta: '1px monoline etching',
    preview: <SingleSeedMark decorative className="h-24 w-24 text-fd-foreground" />,
  },
  {
    slug: 'iconography',
    route: '/docs/foundations/iconography',
    title: 'Iconography',
    meta: '25 monoline icons',
    preview: (
      <div className="grid grid-cols-4 gap-2 text-fd-foreground">
        <MdsSearchIcon size={20} aria-hidden="true" />
        <MdsCheckIcon size={20} aria-hidden="true" />
        <MdsDocumentIcon size={20} aria-hidden="true" />
        <MdsCopyIcon size={20} aria-hidden="true" />
        <MdsLayersIcon size={20} aria-hidden="true" />
        <MdsShapesIcon size={20} aria-hidden="true" />
        <MdsBookmarkIcon size={20} aria-hidden="true" />
        <MdsArrowRightIcon size={20} aria-hidden="true" />
      </div>
    ),
  },
];

export function VisualComponentIndex({ compact = false }: { compact?: boolean }) {
  const { lang } = useLanguage();
  const copy = VISUAL_INDEX_COPY[lang];

  return (
    <div data-visual-index="" className="not-prose my-8 flex flex-col gap-8">
      <section aria-labelledby="visual-components-heading">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
          <div>
            <span className="block font-mono text-xs-tight font-semibold uppercase tracking-label text-brand-primary mb-1">
              Visual Index · {COMPONENT_CARDS.length} Components
            </span>
            <h2
              id="visual-components-heading"
              className="m-0 font-cinematic text-2xl font-normal text-fd-foreground"
            >
              {copy.componentsHeading}
            </h2>
          </div>
          <Link
            href="/docs/components"
            className="mds-focus-ring inline-flex items-center min-h-10 font-mono text-xs-tight font-semibold uppercase tracking-wider text-brand-primary hover:text-fd-foreground"
          >
            Full index →
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {COMPONENT_CARDS.map((card) => (
            <PreviewCard
              key={card.slug}
              slug={card.slug}
              title={card.title}
              meta={card.meta}
              href={`/docs/components/${card.slug}`}
              viewDocsAria={copy.viewDocsAria(card.title)}
            >
              {card.preview}
            </PreviewCard>
          ))}
        </div>
      </section>

      {!compact && (
        <section aria-labelledby="visual-foundations-heading">
          <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
            <div>
              <span className="block font-mono text-xs-tight font-semibold uppercase tracking-label text-brand-primary mb-1">
                Visual Index · {FOUNDATION_CARDS.length} Foundations
              </span>
              <h2
                id="visual-foundations-heading"
                className="m-0 font-cinematic text-2xl font-normal text-fd-foreground"
              >
                {copy.foundationsHeading}
              </h2>
            </div>
            <Link
              href="/docs/foundations/colors"
              className="mds-focus-ring inline-flex items-center min-h-10 font-mono text-xs-tight font-semibold uppercase tracking-wider text-brand-primary hover:text-fd-foreground"
            >
              Foundations →
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {FOUNDATION_CARDS.map((card) => (
              <PreviewCard
                key={card.slug}
                slug={`foundation-${card.slug}`}
                title={card.title}
                meta={card.meta}
                href={card.route}
                viewDocsAria={copy.viewDocsAria(card.title)}
              >
                {card.preview}
              </PreviewCard>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
