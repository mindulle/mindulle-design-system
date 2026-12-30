import { source } from '@/lib/source';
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
import { LocalizedDocsPage, LocalizedDocTable } from '@/components/docs/LocalizedDocsPage';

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
    <LocalizedDocsPage
      slugKey={slugKey}
      title={page.data.title}
      description={page.data.description}
      toc={page.data.toc}
      full={page.data.full}
    >
      <MDX
        components={
          {
            ...defaultMdxComponents,
            table: LocalizedDocTable,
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
    </LocalizedDocsPage>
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
