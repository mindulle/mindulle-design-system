'use client';

import React, { useState } from 'react';
import primitivesData from '@mindulle/tokens/tokens/primitives.json';
import semanticsData from '@mindulle/tokens/tokens/semantics.json';

interface TokenItem {
  name: string;
  cssVar: string;
  lightValue: string;
  darkValue: string;
  description: string;
}

type TokenNode = {
  $value?: string;
  $description?: string;
  [key: string]: unknown;
};

function getByPath(obj: unknown, dotPath: string): TokenNode | string | undefined {
  let current: unknown = obj;
  for (const segment of dotPath.split('.')) {
    if (!current || typeof current !== 'object' || !(segment in current)) {
      return undefined;
    }
    current = (current as Record<string, unknown>)[segment];
  }
  return current as TokenNode | string | undefined;
}

function resolveHex(value: unknown, mode: 'light' | 'dark'): string {
  if (typeof value !== 'string') return '';
  if (value.startsWith('{') && value.endsWith('}')) {
    const dotPath = value.slice(1, -1);
    const target =
      getByPath(primitivesData, dotPath) ??
      getByPath(semanticsData, dotPath) ??
      getByPath(semanticsData.semantic[mode].color, dotPath);
    if (target && typeof target === 'object' && '$value' in target) {
      return resolveHex(target.$value, mode);
    }
    return resolveHex(target, mode);
  }
  return value.toLowerCase();
}

const TOKEN_CATALOG: { group: string; key: string; name: string; description: string }[] = [
  { group: 'brand', key: 'primary', name: 'Brand Primary', description: '민들레 브랜드 핵심 액션 (앰버 골드 / 골드)' },
  { group: 'brand', key: 'primary-hover', name: 'Brand Primary Hover', description: '브랜드 주요 액션 호버 상태' },
  { group: 'brand', key: 'accent', name: 'Brand Accent', description: '브랜드 보조 강조 컬러 (스팟 포인트)' },
  { group: 'brand', key: 'accent-hover', name: 'Brand Accent Hover', description: '보조 강조 컬러 호버 상태' },
  { group: 'brand', key: 'ink', name: 'Brand Ink', description: '고대비 브랜드 잉크 텍스트용 컬러' },
  { group: 'background', key: 'base', name: 'Background Base', description: '전체 화면 기본 바탕 (Warm Stone / Night)' },
  { group: 'background', key: 'surface', name: 'Background Surface', description: '카드·패널·폼 1단계 표면 (Surface)' },
  { group: 'background', key: 'elevated', name: 'Background Elevated', description: '모달·드롭다운·툴팁 2단계 부유 표면' },
  { group: 'background', key: 'hover', name: 'Background Hover', description: '인터랙티브 요소 호버 배경' },
  { group: 'background', key: 'pressed', name: 'Background Pressed', description: '인터랙티브 요소 누름(Active) 배경' },
  { group: 'text', key: 'primary', name: 'Text Primary', description: '주요 제목 및 기본 본문 텍스트' },
  { group: 'text', key: 'secondary', name: 'Text Secondary', description: '보조 설명 및 서브타이틀 텍스트' },
  { group: 'text', key: 'muted', name: 'Text Muted', description: '캡션·메타데이터·플레이스홀더 (WCAG AA)' },
  { group: 'text', key: 'disabled', name: 'Text Disabled', description: '비활성화(Disabled) 텍스트 및 아이콘' },
  { group: 'text', key: 'inverse', name: 'Text Inverse', description: '브랜드·위험 채움 버튼 위 반전 텍스트' },
  { group: 'border', key: 'default', name: 'Border Default', description: '2px Stem 표준 경계선' },
  { group: 'border', key: 'subtle', name: 'Border Subtle', description: '1px 헤어라인 구분선 및 비활성 테두리' },
  { group: 'border', key: 'strong', name: 'Border Strong', description: '호버·포커스·강조 프레임 테두리' },
  { group: 'state', key: 'info', name: 'State Info', description: '안내·정보 상태 전경색' },
  { group: 'state', key: 'info-bg', name: 'State Info Bg', description: '안내·정보 상태 배경색' },
  { group: 'state', key: 'success', name: 'State Success', description: '성공·통과 상태 전경색' },
  { group: 'state', key: 'success-bg', name: 'State Success Bg', description: '성공·통과 상태 배경색' },
  { group: 'state', key: 'warning', name: 'State Warning', description: '주의·검토 상태 전경색' },
  { group: 'state', key: 'warning-bg', name: 'State Warning Bg', description: '주의·검토 상태 배경색' },
  { group: 'state', key: 'danger', name: 'State Danger', description: '오류·삭제·위험 상태 전경색' },
  { group: 'state', key: 'danger-bg', name: 'State Danger Bg', description: '오류·삭제·위험 상태 배경색' },
];

const colorTokens: TokenItem[] = TOKEN_CATALOG.map(({ group, key, name, description }) => {
  const lightNode = getByPath(semanticsData.semantic.light.color, `${group}.${key}`) as TokenNode | undefined;
  const darkNode = getByPath(semanticsData.semantic.dark.color, `${group}.${key}`) as TokenNode | undefined;
  return {
    name,
    cssVar: `--mds-color-${group}-${key}`,
    lightValue: resolveHex(lightNode?.$value, 'light'),
    darkValue: resolveHex(darkNode?.$value, 'dark'),
    description,
  };
});

export function ColorMatrix() {
  const [copiedToken, setCopiedToken] = useState<string | null>(null);

  const copyVar = (cssVar: string) => {
    navigator.clipboard.writeText(`var(${cssVar})`);
    setCopiedToken(cssVar);
    setTimeout(() => setCopiedToken(null), 1500);
  };

  return (
    <div data-audit-block="specimen" className="not-prose my-6 overflow-hidden rounded-sm border-2 border-fd-border bg-fd-card">
      <div className="px-4 py-3 bg-fd-muted/40 border-b-2 border-fd-border flex items-center justify-between gap-3">
        <div>
          <h4 className="font-bold text-sm">W3C Semantic Colors Matrix ({colorTokens.length} Roles)</h4>
          <p className="text-xs text-fd-muted-foreground">
            semantics.json 정본 기반 Light / Dark 1:1 페어링 및 CSS 변수 복사
          </p>
        </div>
        <span className="text-xs-tight font-mono px-2 py-0.5 rounded-sm bg-brand-primary/10 text-brand-primary border border-brand-primary/20 font-bold shrink-0">
          SSOT
        </span>
      </div>

      <div className="mds-case-study-table !my-0" role="region" aria-label="W3C 시맨틱 컬러 매트릭스" tabIndex={0}>
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-fd-border bg-fd-muted/20 font-mono text-xs-tight text-fd-muted-foreground uppercase">
              <th className="px-4 py-3">Token Name</th>
              <th className="px-4 py-3">CSS Variable</th>
              <th className="px-4 py-3">Light Mode</th>
              <th className="px-4 py-3">Dark Mode</th>
              <th className="px-4 py-3 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-fd-border">
            {colorTokens.map((t) => (
              <tr key={t.cssVar} className="hover:bg-fd-muted/30 transition-colors">
                <td className="px-4 py-3 font-semibold">
                  <div>{t.name}</div>
                  <div className="text-xs-tight font-normal text-fd-muted-foreground">
                    {t.description}
                  </div>
                </td>
                <td className="px-4 py-3 font-mono text-xs-tight text-brand-primary">{t.cssVar}</td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <span
                      className="w-5 h-5 rounded-sm border border-fd-border inline-block shrink-0"
                      style={{ backgroundColor: t.lightValue }}
                    />
                    <span className="font-mono text-xs-tight">{t.lightValue}</span>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <span
                      className="w-5 h-5 rounded-sm border border-fd-border inline-block shrink-0"
                      style={{ backgroundColor: t.darkValue }}
                    />
                    <span className="font-mono text-xs-tight">{t.darkValue}</span>
                  </div>
                </td>
                <td className="px-4 py-3 text-right">
                  <button
                    type="button"
                    onClick={() => copyVar(t.cssVar)}
                    className="inline-flex items-center justify-center min-h-10 px-3 rounded-sm border border-fd-border bg-fd-background hover:border-brand-primary hover:bg-fd-muted font-mono text-xs-tight transition-colors whitespace-nowrap"
                  >
                    {copiedToken === t.cssVar ? '✓ Copied' : 'Copy var()'}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
