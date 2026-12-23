'use client';

import React, { useState } from 'react';
import { Download, Copy, Check, Package } from 'lucide-react';

interface BrandAssetItem {
  id: string;
  title: string;
  subtitle: string;
  minSize: string;
  lightSrc: string;
  darkSrc: string;
  lightPath: string;
  darkPath: string;
}

const BRAND_ASSETS: BrandAssetItem[] = [
  {
    id: 'master-seal',
    title: '마스터 인장 (Master Seal · Open Dial)',
    subtitle: 'Option 1 + Option 2 (OPEN DIAL) · 공식 문서 · 인증 · 포털 헤더',
    minSize: '화면 64×64px / 인쇄 20×20mm 이상',
    lightSrc: '/brand-assets/master-seal-light.svg',
    darkSrc: '/brand-assets/master-seal.svg',
    lightPath: 'assets/svg/brand/seals/master-seal-light.svg',
    darkPath: '01_master_seal/dark/master-seal.svg',
  },
  {
    id: 'master-symbol',
    title: '마스터 심볼 (THE SINGLE SEED / PARASOL)',
    subtitle: 'Option 1 정본 · 아이콘 단독 · 앱 런처 · 스탬프',
    minSize: '화면 32×32px / 인쇄 10×10mm 이상',
    lightSrc: '/brand-assets/master-symbol-light.svg',
    darkSrc: '/brand-assets/master-symbol-dark.svg',
    lightPath: 'assets/svg/brand/mindulle-symbol-master.svg',
    darkPath: '01_master_seal/dark/master-symbol-dark.svg',
  },
  {
    id: 'favicon-responsive',
    title: '반응형 파비콘 (Favicon Responsive 64px)',
    subtitle: 'Option 1 · 라이트/다크 자동 대응 · 36px 이하 에코 생략',
    minSize: '64×64px 마스터 파비콘',
    lightSrc: '/brand-assets/favicon-responsive.svg',
    darkSrc: '/brand-assets/favicon-responsive.svg',
    lightPath: 'assets/svg/favicons/favicon-responsive.svg',
    darkPath: 'assets/svg/favicons/favicon-responsive.svg',
  },
  {
    id: 'favicon-32',
    title: '표준 파비콘 (Favicon 32px)',
    subtitle: 'Option 1 · 3요소 광학 보정 (2.8px)',
    minSize: '32×32px 기준',
    lightSrc: '/brand-assets/favicon-32.svg',
    darkSrc: '/brand-assets/favicon-32.svg',
    lightPath: 'assets/svg/favicons/favicon-32.svg',
    darkPath: 'assets/svg/favicons/favicon-32.svg',
  },
  {
    id: 'favicon-16',
    title: '극소형 파비콘 (Favicon 16px)',
    subtitle: 'Option 1 · 고밀도 16px 힌팅 심볼',
    minSize: '16×16px 전용',
    lightSrc: '/brand-assets/favicon-16.svg',
    darkSrc: '/brand-assets/favicon-16.svg',
    lightPath: 'assets/svg/favicons/favicon-16.svg',
    darkPath: 'assets/svg/favicons/favicon-16.svg',
  },
  {
    id: 'social-card',
    title: '소셜 카드 (OG / Social Card)',
    subtitle: '링크 미리보기 · 공유 썸네일',
    minSize: '1200×630px 비율',
    lightSrc: '/brand-assets/social-card-light.svg',
    darkSrc: '/brand-assets/social-card-dark.svg',
    lightPath: '04_touchpoints/social_cards/social-card-light.svg',
    darkPath: '04_touchpoints/social_cards/social-card-dark.svg',
  },
  {
    id: 'motif-triptych',
    title: '보태니컬 목판 삼연작 (Woodcut Triptych)',
    subtitle: 'Sprout · Clock · Pappus 3단계 1도 목판 선화',
    minSize: '1200×420 viewBox · currentColor',
    lightSrc: '/brand-assets/mindulle-motif-system.svg',
    darkSrc: '/brand-assets/mindulle-motif-system.svg',
    lightPath: '04_touchpoints/motifs/mindulle-motif-system.svg',
    darkPath: '04_touchpoints/motifs/mindulle-motif-system.svg',
  },
  {
    id: 'motif-sprout',
    title: '목판 모티프 01 — 돌 틈의 싹 (Sprout)',
    subtitle: '초기 발아 · 단면 지면 15% 악센트',
    minSize: '323×280 viewBox · currentColor',
    lightSrc: '/brand-assets/motif-sprout.svg',
    darkSrc: '/brand-assets/motif-sprout.svg',
    lightPath: '04_touchpoints/motifs/motif-sprout.svg',
    darkPath: '04_touchpoints/motifs/motif-sprout.svg',
  },
  {
    id: 'motif-clock',
    title: '목판 모티프 02 — 민들레 홀씨 (Clock)',
    subtitle: '성숙과 응집 · 브랜드 커버 · 아카이브 도판',
    minSize: '497×650 viewBox · currentColor',
    lightSrc: '/brand-assets/motif-clock.svg',
    darkSrc: '/brand-assets/motif-clock.svg',
    lightPath: '04_touchpoints/motifs/motif-clock.svg',
    darkPath: '04_touchpoints/motifs/motif-clock.svg',
  },
  {
    id: 'motif-pappus',
    title: '목판 모티프 03 — 비상하는 깃털 (Pappus)',
    subtitle: '확산과 이동 · 섹션 전환 · 여백 에칭',
    minSize: '342×277 viewBox · currentColor',
    lightSrc: '/brand-assets/motif-pappus.svg',
    darkSrc: '/brand-assets/motif-pappus.svg',
    lightPath: '04_touchpoints/motifs/motif-pappus.svg',
    darkPath: '04_touchpoints/motifs/motif-pappus.svg',
  },
];

export function BrandAssetsGallery() {
  const [previewTheme, setPreviewTheme] = useState<'light' | 'dark'>('light');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const isDark = previewTheme === 'dark';

  const handleCopySvg = async (id: string, src: string) => {
    try {
      const res = await fetch(src);
      const svgText = await res.text();
      await navigator.clipboard.writeText(svgText);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // Fallback: copy public path if clipboard fails
      setCopiedId(null);
    }
  };

  return (
    <div data-audit-block="specimen" className="w-full my-8 rounded-sm border-2 border-fd-border bg-fd-card overflow-hidden not-prose">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-fd-border bg-fd-muted/30 px-4 py-3">
        <div className="flex items-center rounded-sm border border-fd-border bg-fd-background p-0.5 text-xs">
          <button
            type="button"
            onClick={() => setPreviewTheme('light')}
            className={`inline-flex items-center min-h-10 px-2.5 py-1 rounded-sm border font-medium transition-colors break-keep ${
              !isDark
                ? 'bg-fd-card text-brand-primary font-bold border-brand-primary'
                : 'border-transparent text-fd-muted-foreground hover:text-fd-foreground'
            }`}
          >
            미색 신문지
          </button>
          <button
            type="button"
            onClick={() => setPreviewTheme('dark')}
            className={`inline-flex items-center min-h-10 px-2.5 py-1 rounded-sm border font-medium transition-colors break-keep ${
              isDark
                ? 'bg-fd-card text-brand-primary font-bold border-brand-primary'
                : 'border-transparent text-fd-muted-foreground hover:text-fd-foreground'
            }`}
          >
            아카이벌 다크
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <a
            href="/brand-assets/figma-variables.json"
            download="mindulle-figma-variables.json"
            className="inline-flex items-center min-h-10 gap-1.5 px-3 py-1.5 rounded-sm text-xs font-semibold border border-fd-border bg-fd-background text-fd-foreground hover:border-brand-primary transition-colors break-keep"
          >
            <Download size={12} className="shrink-0 text-brand-primary" />
            <span>Figma Variables JSON (293)</span>
          </a>

          <a
            href="/brand-assets/mindulle-brand-kit-v0.1.0.zip"
            download="mindulle-brand-kit-v0.1.0.zip"
            className="inline-flex items-center min-h-10 gap-1.5 px-3 py-1.5 rounded-sm text-xs font-semibold border border-fd-border bg-fd-background text-fd-foreground hover:border-brand-primary transition-colors break-keep"
          >
            <Package size={14} className="shrink-0 text-brand-primary dark:text-brand-primary" />
            <span>전체 브랜드 킷 (.zip)</span>
            <Download size={12} className="shrink-0 opacity-75" />
          </a>
        </div>
      </div>

      {/* Asset Grid */}
      <div className="p-4 sm:p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
        {BRAND_ASSETS.map((asset) => {
          const src = isDark ? asset.darkSrc : asset.lightSrc;
          const officialPath = isDark ? asset.darkPath : asset.lightPath;
          const fileName = src.split('/').pop() || `${asset.id}.svg`;
          const isWide = asset.id === 'social-card' || asset.id === 'motif-triptych';
          const isWoodcut = asset.id.startsWith('motif-');

          return (
            <div
              key={asset.id}
              className={`rounded-sm border border-fd-border bg-fd-background overflow-hidden flex flex-col ${
                isWide ? 'md:col-span-2' : ''
              }`}
            >
              {/* Preview Canvas */}
              <div
                className={`w-full flex items-center justify-center border-b border-fd-border transition-colors ${
                  isWide ? 'h-56 sm:h-64 p-4' : 'h-40 p-5'
                }`}
                style={{
                  backgroundColor: isDark ? '#12100E' : '#FBF9F5',
                }}
              >
                <div
                  className={`flex items-center justify-center ${
                    isWide || isWoodcut
                      ? 'w-full h-full'
                      : isDark && asset.id !== 'master-seal' && asset.id !== 'master-symbol'
                        ? 'bg-paper p-3 rounded-sm border border-paper-line'
                        : 'w-full h-full'
                  }`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={src}
                    alt={asset.title}
                    className={`${
                      isWide
                        ? 'w-full h-full object-contain'
                        : 'max-h-full max-w-full object-contain'
                    } ${isWoodcut && isDark ? 'invert opacity-90' : ''}`}
                  />
                </div>
              </div>

              {/* Meta + Actions */}
              <div className="p-4 flex flex-col gap-3 flex-1 justify-between">
                <div className="space-y-1">
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="text-sm font-bold text-fd-foreground break-keep">
                      {asset.title}
                    </h4>
                    <span className="text-xs-tight font-mono text-fd-muted-foreground shrink-0">
                      SVG
                    </span>
                  </div>
                  <p className="text-xs text-fd-muted-foreground break-keep">
                    {asset.subtitle} · {asset.minSize}
                  </p>
                  <code className="block text-xs-tight font-mono text-fd-muted-foreground truncate pt-0.5">
                    {officialPath}
                  </code>
                </div>

                <div className="flex items-center gap-2 pt-2 border-t border-fd-border">
                  <button
                    type="button"
                    onClick={() => handleCopySvg(asset.id, src)}
                    className="inline-flex items-center min-h-10 gap-1.5 px-2.5 py-1.5 rounded-sm text-xs font-medium border border-fd-border bg-fd-card text-fd-foreground hover:bg-fd-muted transition-colors break-keep"
                  >
                    {copiedId === asset.id ? (
                      <>
                        <Check size={12} className="text-emerald-500" />
                        <span>SVG 복사됨</span>
                      </>
                    ) : (
                      <>
                        <Copy size={12} />
                        <span>SVG 복사</span>
                      </>
                    )}
                  </button>

                  <a
                    href={src}
                    download={fileName}
                    className="inline-flex items-center min-h-10 gap-1.5 px-2.5 py-1.5 rounded-sm text-xs font-medium border border-fd-border bg-fd-card text-fd-foreground hover:bg-fd-muted transition-colors break-keep"
                  >
                    <Download size={12} />
                    <span>다운로드</span>
                  </a>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
