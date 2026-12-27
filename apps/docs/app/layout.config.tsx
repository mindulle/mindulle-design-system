import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
import React from 'react';
import { BrandMark } from '@/components/shell/BrandMark';

export const baseOptions: BaseLayoutProps = {
  nav: {
    title: <BrandMark compact />,
  },
  links: [],
};
