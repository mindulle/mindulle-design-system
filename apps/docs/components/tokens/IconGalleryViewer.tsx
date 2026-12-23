'use client';

import React, { useState } from 'react';
import * as Icons from '@mindulle/icons';
import { Copy, Check, Search } from 'lucide-react';

interface IconEntry {
  name: string;
  legacy?: string;
  category: string;
  desc: string;
}

const coreIcons: IconEntry[] = [
  { name: 'MdsAddIcon', legacy: 'SngAddIcon', category: 'Core', desc: '항목 추가, 플러스 동작' },
  { name: 'MdsArrowRightIcon', legacy: 'SngArrowRightIcon', category: 'Core', desc: '다음 단계, 이동, 링크' },
  { name: 'MdsCheckIcon', legacy: 'SngCheckIcon', category: 'Core', desc: '완료, 체크박스 확인' },
  { name: 'MdsCloseIcon', legacy: 'SngCloseIcon', category: 'Core', desc: '닫기, 삭제, 모달 해제' },
  { name: 'MdsDocumentIcon', legacy: 'SngDocumentIcon', category: 'Core', desc: '문서, 사양서, 기술 아티클' },
  { name: 'MdsHomeIcon', legacy: 'SngHomeIcon', category: 'Core', desc: '홈, 관문 대시보드' },
  { name: 'MdsMenuIcon', legacy: 'SngMenuIcon', category: 'Core', desc: '햄버거 메뉴, 사이드바 토글' },
  { name: 'MdsSearchIcon', legacy: 'SngSearchIcon', category: 'Core', desc: '검색 폼, 쿼리 탐색' },
  { name: 'MdsUserIcon', legacy: 'SngUserIcon', category: 'Core', desc: '사용자 프로필, 아틀리에 장인' },
  { name: 'MdsCheckCircleIcon', category: 'Status', desc: '성공 상태, 확인 완료' },
  { name: 'MdsAlertTriangleIcon', category: 'Status', desc: '주의, 경고, 확인 필요' },
  { name: 'MdsXCircleIcon', category: 'Status', desc: '오류, 실패, 취소 상태' },
  { name: 'MdsInfoIcon', category: 'Status', desc: '안내, 도움말, 세부 정보' },
  { name: 'MdsLayersIcon', category: 'Canvas & Assets', desc: '레이어, 계층 구조, 캔버스 스택' },
  { name: 'MdsImageIcon', category: 'Canvas & Assets', desc: '이미지, 그래픽 자산, 미디어' },
  { name: 'MdsShapesIcon', category: 'Canvas & Assets', desc: '도형, 벡터 프리미티브, 컴포넌트 요소' },
  { name: 'MdsPaletteIcon', category: 'Canvas & Assets', desc: '색상 팔레트, 테마, 컬러 토큰' },
  { name: 'MdsBookmarkIcon', category: 'Canvas & Assets', desc: '북마크, 즐겨찾기, 항목 저장' },
  { name: 'MdsLinkIcon', category: 'Canvas & Assets', desc: '링크 연결, URL 참조, 하이퍼링크' },
  { name: 'MdsFilterIcon', category: 'Actions & Nav', desc: '필터링, 조건 정렬, 결과 좁히기' },
  { name: 'MdsCopyIcon', category: 'Actions & Nav', desc: '복사, 클립보드 복제' },
  { name: 'MdsTrashIcon', category: 'Actions & Nav', desc: '삭제, 휴지통, 항목 제거' },
  { name: 'MdsDownloadIcon', category: 'Actions & Nav', desc: '다운로드, 파일 내려받기, 내보내기' },
  { name: 'MdsUploadIcon', category: 'Actions & Nav', desc: '업로드, 파일 올리기, 가져오기' },
  { name: 'MdsExternalLinkIcon', category: 'Actions & Nav', desc: '외부 링크, 새 탭에서 열기' },
];

export function IconGalleryViewer() {
  const [copiedName, setCopiedName] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredIcons = coreIcons.filter((icon) =>
    icon.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    icon.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
    icon.desc.includes(searchTerm)
  );

  const handleCopy = (name: string) => {
    navigator.clipboard.writeText(`<${name} size={20} />`);
    setCopiedName(name);
    setTimeout(() => setCopiedName(null), 1500);
  };

  return (
    <div data-audit-block="specimen" className="my-6 space-y-4">
      {/* Search Input */}
      <div className="relative">
        <input
          type="text"
          placeholder="아이콘 이름 또는 용도 검색..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full h-10 pl-9 pr-4 rounded-sm border border-fd-border bg-fd-secondary/30 text-sm focus:outline-none focus:ring-2 focus:ring-brand-primary/30"
        />
        <Search className="absolute left-3 top-2.5 size-4 text-fd-muted-foreground" />
      </div>

      {/* Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 gap-3">
        {filteredIcons.map((icon) => {
          const IconComponent = Icons[icon.name as keyof typeof Icons] as React.ElementType;
          if (!IconComponent) return null;
          const isCopied = copiedName === icon.name;

          return (
            <button
              key={icon.name}
              type="button"
              onClick={() => handleCopy(icon.name)}
              className="flex flex-col items-center p-4 rounded-sm border border-fd-border bg-fd-card hover:border-brand-primary/50 hover:bg-fd-accent/20 transition-colors text-left group relative"
            >
              <div className="p-3 rounded-sm bg-fd-muted/30 mb-2">
                <IconComponent size={28} className="text-fd-foreground" strokeWidth={2} />
              </div>
              <span className="font-mono text-xs font-semibold text-fd-foreground text-center">
                {icon.name}
              </span>
              <span className="text-xs text-fd-muted-foreground text-center mt-1">
                {icon.desc}
              </span>

              <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                {isCopied ? (
                  <Check className="size-3.5 text-emerald-500" />
                ) : (
                  <Copy className="size-3.5 text-fd-muted-foreground" />
                )}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
