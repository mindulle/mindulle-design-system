import type { ComponentProps } from 'react';
import { source } from '@/lib/source';
import { DocsBody, DocsDescription, DocsPage, DocsTitle } from 'fumadocs-ui/page';
import { notFound } from 'next/navigation';
import defaultMdxComponents from 'fumadocs-ui/mdx';
import { ComponentPreview } from '@/components/sandbox/ComponentPreview';
import { ColorMatrix } from '@/components/tokens/ColorMatrix';
import { TypographySpecimen } from '@/components/tokens/TypographySpecimen';
import { IconGalleryViewer } from '@/components/tokens/IconGalleryViewer';
import { BrandShowcase } from '@/components/brand/BrandShowcase';
import { BrandAssetsGallery } from '@/components/brand/BrandAssetsGallery';
import { MotionChoreographyPlate } from '@/components/specimen/MotionChoreographyPlate';
import { VisualComponentIndex } from '@/components/docs/VisualComponentIndex';
import { LocalizedDocsDescription } from '@/components/docs/LocalizedDocsDescription';

/**
 * Every Markdown table in `/docs/*` gets the same horizontal-scroll shell the
 * portfolio case studies use: a focusable `region` wrapper so 390px phones can
 * pan wide tables (and keyboard users can focus + arrow-scroll) without the
 * prose column clipping cells. Visual rules live in `app/global.css`
 * (`.mds-doc-table`); this only supplies the DOM contract.
 */
function MdxTable(props: ComponentProps<'table'>) {
  return (
    <div className="mds-doc-table" role="region" aria-label="문서 표" tabIndex={0}>
      <table {...props} />
    </div>
  );
}

interface PageProps {
  params: Promise<{ slug?: string[] }>;
}

export default async function Page({ params }: PageProps) {
  const { slug } = await params;
  const page = source.getPage(slug);

  if (!page) notFound();

  const MDX = page.data.body;
  const slugKey = slug ? slug.join('/') : '';

  return (
    <DocsPage toc={page.data.toc} full={page.data.full}>
      <DocsTitle className="font-cinematic tracking-tight">{page.data.title}</DocsTitle>
      <DocsDescription>
        <LocalizedDocsDescription slugKey={slugKey} fallback={page.data.description} />
      </DocsDescription>
      <DocsBody>
        <MDX
          components={
            {
              ...defaultMdxComponents,
              table: MdxTable,
              ComponentPreview,
              ColorMatrix,
              TypographySpecimen,
              IconGalleryViewer,
              BrandShowcase,
              BrandAssetsGallery,
              MotionChoreographyPlate,
              VisualComponentIndex,
            } as any
          }
        />
      </DocsBody>
    </DocsPage>
  );
}

export async function generateStaticParams() {
  return source.generateParams();
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const page = source.getPage(slug);

  if (!page) notFound();

  return {
    title: page.data.title,
    description: page.data.description,
    other: {
      'mds-archetype': page.data.archetype,
    },
  };
}
