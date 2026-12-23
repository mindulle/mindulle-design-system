import { describe, it, expect } from 'vitest';
import fs from 'fs';
import path from 'path';

const distPath = path.resolve(__dirname, '../dist');

describe('Token Build Output Verification', () => {
  it('should generate variables.css with expected CSS variables and themes', () => {
    const cssPath = path.join(distPath, 'variables.css');
    expect(fs.existsSync(cssPath)).toBe(true);

    const cssContent = fs.readFileSync(cssPath, 'utf-8');
    
    // 필수 테마 블록 존재 여부
    expect(cssContent).toContain(':root');
    expect(cssContent).toContain('[data-theme="dark"]');
    expect(cssContent).toContain('[data-theme="light"]');

    // 필수 토큰 존재 여부 (의미론적 계층)
    expect(cssContent).toContain('--mds-color-brand-primary');
    expect(cssContent).toContain('--mds-font-sans');
    expect(cssContent).toContain('--mds-spacing-4');
    expect(cssContent).toContain('--mds-space-gap-item');
    expect(cssContent).toContain('--mds-opacity-hover');
    expect(cssContent).toContain('--mds-component-button-bg-primary');
    expect(cssContent).toContain('--mds-component-badge-bg-neutral');
    expect(cssContent).toContain('--mds-component-badge-border-hairline');
    expect(cssContent).toContain('--mds-component-badge-bg-info');
    expect(cssContent).toContain('[data-surface="editorial"]');
  });

  it('should generate a valid CJS export (index.js)', async () => {
    const cjsPath = path.join(distPath, 'index.js');
    expect(fs.existsSync(cjsPath)).toBe(true);

    const { tokens } = await import(cjsPath);
    expect(tokens).toBeDefined();
    expect(typeof tokens).toBe('object');
    expect(tokens['--mds-primitive-gold-600']).toBeDefined();
    expect(tokens['--mds-color-text-primary']).toBeDefined();
    expect(tokens['--mds-space-gap-item']).toBeDefined();
  });

  it('should generate a valid ESM export (index.mjs)', () => {
    const esmPath = path.join(distPath, 'index.mjs');
    expect(fs.existsSync(esmPath)).toBe(true);
    
    const esmContent = fs.readFileSync(esmPath, 'utf-8');
    expect(esmContent).toContain('export const tokens = {');
  });

  it('should generate a TypeScript declaration file (index.d.ts)', () => {
    const dtsPath = path.join(distPath, 'index.d.ts');
    expect(fs.existsSync(dtsPath)).toBe(true);

    const dtsContent = fs.readFileSync(dtsPath, 'utf-8');
    expect(dtsContent).toContain('export declare const tokens: Record<string, string>;');
  });

  it('should generate a deterministic Figma Variables JSON export (figma-variables.json)', () => {
    const figmaPath = path.join(distPath, 'figma-variables.json');
    expect(fs.existsSync(figmaPath)).toBe(true);

    const payload = JSON.parse(fs.readFileSync(figmaPath, 'utf-8'));
    const meta = payload.$extensions['com.mindulle.figma'];
    expect(meta.kit).toBe('Mindulle Design System Core Kit');
    expect(meta.edition).toBe('ED. 05');
    expect(meta.tokenCount).toBe(293);
    expect(Object.keys(payload.tokens).length).toBe(293);

    const collectionNames = payload.collections.map((c) => c.name);
    expect(collectionNames).toEqual([
      'Primitives',
      'Semantic',
      'Space',
      'Breakpoints',
      'Component',
      'Surfaces',
    ]);

    const brandPrimary = payload.tokens['--mds-color-brand-primary'];
    expect(brandPrimary.$type).toBe('color');
    expect(brandPrimary.$value).toBe('#9e5a03');
    expect(brandPrimary.$extensions['com.mindulle.figma'].modes).toEqual({
      Light: '#9e5a03',
      Dark: '#ffc837',
    });
  });
});
