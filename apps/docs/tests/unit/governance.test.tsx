import fs from 'node:fs';
import path from 'node:path';
import React from 'react';
import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, render } from '@testing-library/react';
import { SpecimenShell } from '@/components/specimen/SpecimenShell';

const FORBIDDEN = [
  'code.sonagi.space',
  'lab.sonagi.space',
  'wiki.lab.sonagi.space',
  'decisions.lab.sonagi.space',
];

function walkFiles(dir: string, out: string[] = []): string[] {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (['node_modules', 'out', '.next'].includes(entry.name)) continue;
      walkFiles(full, out);
    } else if (/\.(tsx?|mdx?|css)$/.test(entry.name)) {
      out.push(full);
    }
  }
  return out;
}

afterEach(() => cleanup());

describe('governance hygiene', () => {
  it('renders the global footer without retired code.sonagi.space or internal lab domains', () => {
    const { container } = render(
      <SpecimenShell active="specimen">
        <div>specimen body</div>
      </SpecimenShell>
    );
    for (const domain of FORBIDDEN) {
      expect(container.innerHTML).not.toContain(domain);
    }
    expect(container.querySelector('footer a[href="https://draw.sonagi.space"]')).toBeTruthy();
  });

  it('contains zero stale references to retired code.sonagi.space in app/components/content', () => {
    const root = process.cwd();
    const files = [
      ...walkFiles(path.join(root, 'app')),
      ...walkFiles(path.join(root, 'components')),
      ...walkFiles(path.join(root, 'content')),
    ];
    const hits: string[] = [];
    for (const file of files) {
      const text = fs.readFileSync(file, 'utf8');
      for (const domain of FORBIDDEN) {
        if (text.includes(domain)) hits.push(`${path.relative(root, file)} → ${domain}`);
      }
    }
    expect(hits).toEqual([]);
  });

  it('keeps the 6 public ecosystem surfaces only (no private lab names)', () => {
    const source = fs.readFileSync(
      path.join(process.cwd(), 'components', 'specimen', 'SpecimenBento.tsx'),
      'utf8'
    );
    for (const domain of [
      'design.sonagi.space',
      'atelier.sonagi.space',
      'blog.sonagi.space',
      'check.sonagi.space',
      'draw.sonagi.space',
      'demo.sonagi.space',
    ]) {
      expect(source).toContain(domain);
    }
    expect(source).not.toContain('lab.sonagi.space');
  });

  it('keeps root AGENTS.md surface table and docs quickstart free of retired domains/raw hex', () => {
    const repoRoot = path.resolve(process.cwd(), '../..');
    const agents = fs.readFileSync(path.join(repoRoot, 'AGENTS.md'), 'utf8');
    expect(agents).not.toContain('code.sonagi.space');
    expect(agents).toContain('draw.sonagi.space');
    expect(agents).toContain('check.sonagi.space');
    expect(agents).toContain('demo.sonagi.space');

    const docsIndex = fs.readFileSync(path.join(process.cwd(), 'content', 'docs', 'index.mdx'), 'utf8');
    expect(docsIndex).toContain('MDS ED. 06 · v0.3.0');
    expect(docsIndex).not.toMatch(/#[0-9A-Fa-f]{6}/);
    expect(docsIndex).not.toContain('<html data-theme="light">\n  <!--');
  });
});
