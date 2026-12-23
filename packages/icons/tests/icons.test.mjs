import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import test from 'node:test';

const pkgRoot = resolve(import.meta.dirname, '..');
const manifest = JSON.parse(readFileSync(resolve(pkgRoot, 'icon-manifest.json'), 'utf8'));
const iconsModule = await import(resolve(pkgRoot, 'dist/index.mjs'));

const EXPECTED_NEW_ICONS = [
  'MdsCheckCircleIcon',
  'MdsAlertTriangleIcon',
  'MdsXCircleIcon',
  'MdsInfoIcon',
  'MdsLayersIcon',
  'MdsImageIcon',
  'MdsShapesIcon',
  'MdsPaletteIcon',
  'MdsBookmarkIcon',
  'MdsLinkIcon',
  'MdsFilterIcon',
  'MdsCopyIcon',
  'MdsTrashIcon',
  'MdsDownloadIcon',
  'MdsUploadIcon',
  'MdsExternalLinkIcon',
];

const COLOR_EMOJI_RE = /\p{Extended_Pictographic}/u;

test('manifest defines exactly 25 canonical Mds*Icon entries', () => {
  assert.equal(manifest.length, 25);
  const codeNames = new Set(manifest.map((entry) => entry.codeName));
  assert.equal(codeNames.size, 25);

  for (const name of EXPECTED_NEW_ICONS) {
    assert.ok(codeNames.has(name), `expected ${name} in icon-manifest.json`);
  }
});

test('all 25 Mds*Icon components render 24x24 2px monochrome SVGs and forward props', () => {
  for (const entry of manifest) {
    const Component = iconsModule[entry.codeName];
    assert.ok(Component, `missing export ${entry.codeName}`);
    assert.equal(Component.displayName, entry.codeName);
    assert.equal(typeof Component.render, 'function', `${entry.codeName} must use React.forwardRef`);

    const defaultEl = Component.render({}, null);
    assert.equal(defaultEl.type, 'svg');
    assert.equal(defaultEl.props.viewBox, '0 0 24 24');
    assert.equal(defaultEl.props.width, 24);
    assert.equal(defaultEl.props.height, 24);
    assert.equal(defaultEl.props.fill, 'none');
    assert.equal(defaultEl.props.stroke, 'currentColor');
    assert.equal(defaultEl.props.strokeWidth, 2);
    assert.equal(defaultEl.props.strokeLinecap, 'round');
    assert.equal(defaultEl.props.strokeLinejoin, 'round');

    const customEl = Component.render(
      {
        size: 20,
        strokeWidth: 2,
        color: '#161616',
        className: 'mds-icon-test',
        'aria-hidden': true,
      },
      null,
    );
    assert.equal(customEl.props.width, 20);
    assert.equal(customEl.props.height, 20);
    assert.equal(customEl.props.stroke, '#161616');
    assert.equal(customEl.props.className, 'mds-icon-test');
    assert.equal(customEl.props['aria-hidden'], true);
  }
});

test('legacy Sng* aliases exist only for the original 9 icons', () => {
  const legacyEntries = manifest.filter((entry) => Boolean(entry.legacyName));
  assert.equal(legacyEntries.length, 9);

  for (const entry of legacyEntries) {
    assert.strictEqual(
      iconsModule[entry.legacyName],
      iconsModule[entry.codeName],
      `${entry.legacyName} must alias ${entry.codeName}`,
    );
  }

  for (const name of EXPECTED_NEW_ICONS) {
    const legacyCandidate = name.replace(/^Mds/, 'Sng');
    assert.equal(
      iconsModule[legacyCandidate],
      undefined,
      `new icon ${name} must not export deprecated alias ${legacyCandidate}`,
    );
  }
});

test('raw SVG sources match 24x24 2px monochrome contract with zero color emojis', () => {
  for (const entry of manifest) {
    const svgPath = resolve(pkgRoot, 'src/svg', `${entry.key}.svg`);
    const svg = readFileSync(svgPath, 'utf8');
    assert.match(svg, /viewBox="0 0 24 24"/, `${entry.key}.svg viewBox mismatch`);
    assert.match(svg, /fill="none"/, `${entry.key}.svg fill must be none`);
    assert.match(svg, /stroke="currentColor"/, `${entry.key}.svg stroke must be currentColor`);
    assert.match(svg, /stroke-width="2"/, `${entry.key}.svg stroke-width must be 2`);
    assert.match(svg, /stroke-linecap="round"/, `${entry.key}.svg stroke-linecap must be round`);
    assert.match(svg, /stroke-linejoin="round"/, `${entry.key}.svg stroke-linejoin must be round`);
    assert.equal(COLOR_EMOJI_RE.test(svg), false, `${entry.key}.svg must not contain emojis`);
  }
});
