import { tokens } from '@mindulle/tokens';
import { source } from './source';

export function getSystemMetrics() {
  const tokenCount = Object.keys(tokens).filter((key) => key.startsWith('--mds-')).length;
  const componentPages = source
    .getPages()
    .filter((page) => page.slugs[0] === 'components' && page.slugs.length > 1)
    .sort((a, b) => a.data.title.localeCompare(b.data.title));

  return {
    tokenCount,
    componentCount: componentPages.length,
    componentPages,
  };
}
