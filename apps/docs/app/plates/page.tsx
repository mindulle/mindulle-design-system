import Link from 'next/link';
import { SpecimenShell } from '@/components/specimen/SpecimenShell';
import { PlatesCatalogue } from '@/components/specimen/PlatesCatalogue';
import { MotionChoreographyPlate } from '@/components/specimen/MotionChoreographyPlate';
import { Localized } from '@/components/i18n/LocalizedText';
import { DOCS_DESCRIPTIONS_EN, PLATES_COPY } from '@/lib/i18n/dictionary';
import { getSystemMetrics } from '@/lib/metrics';

export default function PlatesPage() {
  const { componentCount, componentPages } = getSystemMetrics();

  return (
    <SpecimenShell active="plates">
      <section className="mds-blueprint-grid py-10 border-b border-fd-border text-left">
        <div className="font-mono text-xs-tight tracking-display uppercase text-brand-primary mb-4">
          Edition 06 — Specimen Plates (22 Interactive Specimen Plates)
        </div>
        <h1 className="font-cinematic font-normal text-4xl sm:text-[56px] leading-[1.02] tracking-tight m-0 mb-4">
          Component <em className="italic text-brand-primary">Plates</em>
        </h1>
        <p className="text-[15.5px] leading-[1.75] text-text-secondary max-w-[54ch] m-0 break-keep">
          <Localized
            ko={
              <>
                아래 도판(PL. 01–22)은{' '}
                <code className="font-mono text-sm-tight">@mindulle/ui</code>의 {componentCount}개
                컴포넌트
                <b className="font-semibold"> 전량</b>을 라이브 빌드에서 직접 렌더링한 것입니다.
                카테고리 필터와 실시간 검색으로 좁혀 보고, 각 도판의 variant·state 토글로 실제
                컴포넌트를 즉시 바꿔 확인할 수 있습니다. 모든 도판은 자기 스펙 문서로 연결됩니다.
              </>
            }
            en={
              <>
                Every plate below (PL. 01–22) renders all {componentCount}{' '}
                <code className="font-mono text-sm-tight">@mindulle/ui</code> components{' '}
                <b className="font-semibold">live</b> from the production build. Filter by category,
                search in real time, and toggle variant or state controls to inspect each component
                interactively. Every plate links directly to its specification.
              </>
            }
          />
        </p>
        <div className="mt-3">
          <Link
            href="/docs/components"
            className="inline-flex items-center min-h-11 sm:min-h-10 font-mono text-xs-tight tracking-wider uppercase text-brand-primary underline underline-offset-4 hover:text-fd-foreground transition-colors"
          >
            All component specs in /docs/components →
          </Link>
        </div>
      </section>

      <section className="py-10 border-b border-fd-border text-left">
        <PlatesCatalogue />
      </section>

      <MotionChoreographyPlate />

      <section aria-labelledby="all-components-heading" className="py-10 text-left">
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-6">
          <div>
            <span className="font-mono text-xs-tight tracking-label uppercase text-brand-primary block mb-1.5">
              Complete Index · {componentCount} Components
            </span>
            <h2 id="all-components-heading" className="text-lg font-semibold m-0 break-keep">
              <Localized
                ko={PLATES_COPY.ko.indexHeading(componentCount)}
                en={PLATES_COPY.en.indexHeading(componentCount)}
              />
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
                <div className="text-sm font-semibold text-fd-foreground">{page.data.title}</div>
                {page.data.description ? (
                  <div className="text-xs-tight text-text-secondary break-keep mt-0.5">
                    <Localized
                      ko={page.data.description}
                      en={
                        DOCS_DESCRIPTIONS_EN[page.url.replace(/^\/docs\//, '')] ??
                        page.data.description
                      }
                    />
                  </div>
                ) : null}
              </div>
              <span className="font-mono text-xs-tight text-brand-primary shrink-0">Spec →</span>
            </Link>
          ))}
        </div>
      </section>
    </SpecimenShell>
  );
}
