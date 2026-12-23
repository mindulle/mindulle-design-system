import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const EXPECTED_ICON_COUNT = 25;
const EXPECTED_LEGACY_COUNT = 9;

const root = resolve(import.meta.dirname, '..');
const manifest = JSON.parse(readFileSync(resolve(root, 'icon-manifest.json'), 'utf8'));
const index = readFileSync(resolve(root, 'src/index.ts'), 'utf8');
const readme = readFileSync(resolve(root, 'README.md'), 'utf8');
const gallery = readFileSync(resolve(root, '../../apps/docs/components/tokens/IconGalleryViewer.tsx'), 'utf8');
const docs = readFileSync(resolve(root, '../../apps/docs/content/docs/foundations/iconography.mdx'), 'utf8');
const errors = [];

if (manifest.length !== EXPECTED_ICON_COUNT) {
  errors.push(`expected ${EXPECTED_ICON_COUNT} manifest entries, found ${manifest.length}`);
}

const seenKeys = new Set();
const seenCodeNames = new Set();
let legacyCount = 0;

for (const icon of manifest) {
  if (seenKeys.has(icon.key)) errors.push(`duplicate key: ${icon.key}`);
  seenKeys.add(icon.key);

  if (seenCodeNames.has(icon.codeName)) errors.push(`duplicate codeName: ${icon.codeName}`);
  seenCodeNames.add(icon.codeName);

  if (!icon.codeName.startsWith('Mds') || !icon.codeName.endsWith('Icon')) {
    errors.push(`${icon.codeName}: codeName must match Mds*Icon`);
  }

  const canonicalFile = resolve(root, 'src/components', `${icon.codeName}.tsx`);
  if (!existsSync(canonicalFile)) errors.push(`${icon.codeName}: canonical file missing`);

  const svgFile = resolve(root, 'src/svg', `${icon.key}.svg`);
  if (!existsSync(svgFile)) errors.push(`${icon.codeName}: raw svg file src/svg/${icon.key}.svg missing`);

  if (!index.includes(`export * from "./components/${icon.codeName}"`)) {
    errors.push(`${icon.codeName}: missing canonical index export`);
  }

  if (icon.legacyName) {
    legacyCount += 1;
    if (!index.includes(`export { ${icon.codeName} as ${icon.legacyName} }`)) {
      errors.push(`${icon.legacyName}: missing index alias export`);
    }
    if (!gallery.includes(`legacy: '${icon.legacyName}'`)) {
      errors.push(`${icon.legacyName}: missing docs gallery alias`);
    }
  } else {
    const disallowedAlias = icon.codeName.replace(/^Mds/, 'Sng');
    if (index.includes(`as ${disallowedAlias}`)) {
      errors.push(`${icon.codeName}: unexpected deprecated alias ${disallowedAlias} in src/index.ts`);
    }
  }

  if (!readme.includes(`\`${icon.codeName}\``)) {
    errors.push(`${icon.codeName}: missing packages/icons/README.md entry`);
  }
  if (!gallery.includes(`name: '${icon.codeName}'`)) {
    errors.push(`${icon.codeName}: missing docs gallery entry`);
  }
  if (!gallery.includes(`desc: '${icon.description}'`)) {
    errors.push(`${icon.codeName}: description mismatch`);
  }
  if (!docs.includes(`\`${icon.codeName}\``)) {
    errors.push(`${icon.codeName}: missing iconography docs reference`);
  }
  if (!icon.figmaInstanceName.includes(icon.codeName)) {
    errors.push(`${icon.codeName}: Figma instance naming mismatch`);
  }
}

if (legacyCount !== EXPECTED_LEGACY_COUNT) {
  errors.push(`expected ${EXPECTED_LEGACY_COUNT} legacy Sng* aliases, found ${legacyCount}`);
}

if (errors.length) {
  console.error(`Icon naming parity failed (${errors.length} issue${errors.length === 1 ? '' : 's'}):`);
  for (const error of errors) console.error(`- ${error}`);
  process.exitCode = 1;
} else {
  console.log(`Icon naming parity passed: ${manifest.length} Figma / Code / Docs entries verified (${legacyCount} legacy Sng* aliases).`);
}
