import React from 'react';

export interface MindulleLogoProps extends React.SVGAttributes<SVGSVGElement> {
  /** 심볼 크기 또는 높이 (기본값: 32) */
  size?: number;
  /** 테마 모드 ('dark' | 'light' | 'auto') */
  theme?: 'dark' | 'light' | 'auto';
  /** 배경 라운드 박스 렌더링 여부 (기본값: false) */
  withBackground?: boolean;
}

/**
 * MindulleLogo
 *
 * 민들레 디자인 시스템(MDS ED. 05 · v0.2.0) 공식 마스터 심볼 컴포넌트.
 * Option 1: THE SINGLE SEED / PARASOL — 외부 오픈 돔 아크(파라솔·갓) +
 * 내부 헤어라인 에코 아크 + 2px 수직 줄기(True 2px Stem) + 웜 앰버 씨앗 도트.
 */
export function MindulleLogo({
  size = 32,
  theme = 'auto',
  withBackground = false,
  className = '',
  style,
  ...props
}: MindulleLogoProps) {
  const isLight = theme === 'light';
  const isDark = theme === 'dark';

  const strokeColor = isLight ? '#161616' : isDark ? '#F5F0E6' : 'currentColor';
  const seedColor = isLight
    ? '#B4690E'
    : isDark
      ? '#FFC852'
      : 'var(--mds-color-brand-primary, #B4690E)';
  const echoOpacity = isDark ? 0.48 : 0.52;
  const bgColor = isLight ? '#FBF9F5' : isDark ? '#12151D' : 'var(--mds-color-background-surface, #12151D)';

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      className={`mds-logo ${className}`.trim()}
      style={style}
      {...props}
    >
      {withBackground && (
        <rect width="24" height="24" rx="4" fill={bgColor} />
      )}

      {/* 1. Outer Open Dome Arc (Sonagi Parasol / Mindulle Pappus Canopy) */}
      <path
        d="M 5.4 7.6 A 7.2 7.2 0 0 1 18.6 7.6"
        stroke={strokeColor}
        strokeWidth="1.75"
        strokeLinecap="round"
        data-part="canopy-outer"
      />

      {/* 2. Nested Inner Hairline Echo Arc */}
      <path
        d="M 8.4 10.6 A 4.2 4.2 0 0 1 15.6 10.6"
        stroke={strokeColor}
        strokeWidth="1.15"
        strokeLinecap="round"
        opacity={echoOpacity}
        data-part="canopy-echo"
      />

      {/* 3. Architectural Vertical Stem (True 2px Stem) */}
      <line
        x1="12"
        y1="6"
        x2="12"
        y2="17.2"
        stroke={strokeColor}
        strokeWidth="2"
        strokeLinecap="round"
        data-part="stem"
      />

      {/* 4. Burnished Amber Seed Dot */}
      <circle
        cx="12"
        cy="20.1"
        r="1.45"
        fill={seedColor}
        data-part="seed"
      />
    </svg>
  );
}
