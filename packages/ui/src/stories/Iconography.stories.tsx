import type { Meta, StoryObj } from '@storybook/react';
import * as Icons from '@mindulle/icons';

const customIconNames = [
  'MdsAddIcon', 'MdsArrowRightIcon', 'MdsCheckIcon', 'MdsCloseIcon',
  'MdsDocumentIcon', 'MdsHomeIcon', 'MdsMenuIcon', 'MdsSearchIcon', 'MdsUserIcon',
  'MdsCheckCircleIcon', 'MdsAlertTriangleIcon', 'MdsXCircleIcon', 'MdsInfoIcon',
  'MdsLayersIcon', 'MdsImageIcon', 'MdsShapesIcon', 'MdsPaletteIcon', 'MdsBookmarkIcon', 'MdsLinkIcon',
  'MdsFilterIcon', 'MdsCopyIcon', 'MdsTrashIcon', 'MdsDownloadIcon', 'MdsUploadIcon', 'MdsExternalLinkIcon',
];

function IconGallery() {
  return (
    <div style={{ padding: '24px', fontFamily: 'var(--mds-font-sans)' }}>
      <h2 style={{ marginBottom: '8px', color: 'var(--mds-color-text-primary)' }}>Mindulle Canonical Icons (25)</h2>
      <p style={{ color: 'var(--mds-color-text-secondary)', marginBottom: '32px' }}>
        24x24 그리드와 The True 2px Stem 규격으로 제작된 MDS 정본 아이콘입니다.
        Lucide 아이콘과 동일한 Props(<code>size</code>, <code>color</code>, <code>strokeWidth</code> 등)를 지원하며 정본 접두사 <code>Mds</code>를 사용합니다.
      </p>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(120px, 1fr))', gap: '16px' }}>
        {customIconNames.map((name) => {
          const IconComponent = Icons[name as keyof typeof Icons] as React.ElementType;
          if (!IconComponent) return null;
          
          return (
            <div key={name} style={{ 
              display: 'flex', flexDirection: 'column', alignItems: 'center', 
              padding: '16px', border: '1px solid var(--mds-color-border-subtle)', 
              borderRadius: '8px', background: 'var(--mds-color-background-surface)' 
            }}>
              <IconComponent size={32} color="var(--mds-color-text-primary)" strokeWidth={2} />
              <span style={{ marginTop: '12px', fontSize: '12px', color: 'var(--mds-color-text-muted)', fontFamily: 'var(--mds-font-mono)' }}>
                {name}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

const meta: Meta = {
  title: 'Foundations/Iconography',
  parameters: {
    layout: 'fullscreen',
  },
};

export default meta;

export const CustomIcons: StoryObj = {
  render: () => <IconGallery />,
};
