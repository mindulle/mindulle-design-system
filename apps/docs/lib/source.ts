import { createElement } from 'react';
import { docs } from '../.source';
import { loader } from 'fumadocs-core/source';

export const source = loader({
  baseUrl: '/docs',
  source: docs.toFumadocsSource(),
  icon(icon) {
    if (!icon) return;
    return createElement('span', {
      'aria-hidden': 'true',
      className: 'mds-sidebar-marker',
    });
  },
});
