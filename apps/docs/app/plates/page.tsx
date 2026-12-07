import Link from 'next/link';
import { SpecimenShell } from '@/components/specimen/SpecimenShell';
import { PlatesCatalogue } from '@/components/specimen/PlatesCatalogue';
import { getSystemMetrics } from '@/lib/metrics';

export default function PlatesPage() {
  const { componentCount, componentPages } = getSystemMetrics();

  return (
    <SpecimenShell active="plates">
      <section className="py-10 border-b border-fd-border text-left">
        <div className="font-mono text-xs-tight tracking-display uppercase text-brand-primary mb-4">
          Edition 04 — Specimen Plates (09 Curated of {componentCount})
        </div>
        <h1 className="font-cinematic font-normal text-4xl sm:text-[56px] leading-[1.02] tracking-tight m-0 mb-4">
          Component <em className="italic text-brand-primary">Plates</em>
        </h1>
        <p className="text-[15.5px] leading-[1.75] text-text-secondary max-w-[54ch] m-0 break-keep">
          아래 9개 대표 도판(PL. 01–09)은 <code className="font-mono text-sm-tight">@mindulle/ui</code>의{' '}
          {componentCount}개 컴포넌트 가운데 조형 법칙을 가장 선명하게 드러내는 표본을 선별해 라이브 빌드에서
          직접 렌더링한 것입니다. 전체 {componentCount}종 스펙은 아래 색인과{' '}
          <Link
            href="/docs/components/button"
            className="text-fd-foreground underline underline-offset-4"
          >
            /docs/components
          </Link>
          에서 확인할 수 있습니다.
        </p>
      </section>

      <section className="py-10 border-b border-fd-border text-left">
        <PlatesCatalogue />
      </section>

      <section aria-labelledby="all-components-heading" className="py-10 text-left">
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-6">
          <div>
            <span className="font-mono text-xs-tight tracking-label uppercase text-brand-primary block mb-1.5">
              Complete Index · {componentCount} Components
            </span>
            <h2 id="all-components-heading" className="text-lg font-semibold m-0 break-keep">
              전체 컴포넌트 문서 색인 ({componentCount}종)
            </h2>
          </div>
          <span className="font-mono text-xs-tight text-fd-muted-foreground">
            @mindulle/ui · live documentation links
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {componentPages.map((page, idx) => (
            <Link
              key={page.url}
              href={page.url}
              className="rounded-sm border border-fd-border bg-fd-background hover:border-brand-primary hover:bg-fd-muted transition-colors p-4 min-h-14 flex items-center justify-between gap-4 no-underline text-inherit"
            >
              <div className="min-w-0">
                <div className="font-mono text-xs-tight text-brand-primary">
                  {String(idx + 1).padStart(2, '0')}
                </div>
                <div className="text-sm font-semibold text-fd-foreground">
                  {page.data.title}
                </div>
                {page.data.description ? (
                  <div className="text-xs-tight text-text-secondary break-keep mt-0.5">
                    {page.data.description}
                  </div>
                ) : null}
              </div>
              <span className="font-mono text-xs-tight text-brand-primary shrink-0">
                Spec →
              </span>
            </Link>
          ))}
        </div>
      </section>
    </SpecimenShell>
  );
}
