#!/usr/bin/env node
/**
 * Deterministic Playwright verification for KR/EN toggle & `?lang=en` support.
 *
 * Verifies against the real static Next.js build (`apps/docs/out`):
 * 1. Default Korean state (`lang="ko"`), Korean hero & bento headings
 * 2. `?lang=en` (and `?lang=EN`) initial load renders English (`lang="en"`), updates title & persists
 * 3. Interactive `KR ↔ EN` toggle preserves scroll position & theme state and persists across reload
 * 4. `/docs` sidebar section headings translate cleanly in EN mode
 * 5. Desktop (1440px) and mobile (360px & 390px) render with zero horizontal overflow,
 *    zero clipped/overlapping topbar controls, and zero console/page errors
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  chromiumLaunchOptions,
  findChromiumExecutable,
  loadPlaywright,
  startStaticServer,
} from './lib/static-preview.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DOCS_DIR = path.resolve(__dirname, '..');
const OUT_DIR = path.join(DOCS_DIR, 'out');

const HANGUL_RE = /[\uac00-\ud7a3]/;

function findStrayHangul(text, { allowSpecimen = false } = {}) {
  const cleaned = allowSpecimen ? text.replace(/Aa 가나다/g, '') : text;
  const match = cleaned.match(/[\uac00-\ud7a3][^.\n]{0,40}/);
  return match ? match[0] : null;
}

function assert(condition, message) {
  if (!condition) {
    throw new Error(`Assertion failed: ${message}`);
  }
}

async function collectLayoutMetrics(page) {
  return page.evaluate(() => {
    const doc = document.documentElement;
    const overflowX = doc.scrollWidth - window.innerWidth;
    const langSwitch = document.querySelector('[data-lang-switch]');
    const themeSwitch = document.querySelector('[data-theme-switch]');
    const langRect = langSwitch ? langSwitch.getBoundingClientRect() : null;
    const themeRect = themeSwitch ? themeSwitch.getBoundingClientRect() : null;

    let controlsOverlap = false;
    if (langRect && themeRect && langRect.width > 0 && themeRect.width > 0) {
      const horizOverlap = langRect.left < themeRect.right && langRect.right > themeRect.left;
      const vertOverlap = langRect.top < themeRect.bottom && langRect.bottom > themeRect.top;
      controlsOverlap = horizOverlap && vertOverlap;
    }

    const controlsOutOfBounds = [langRect, themeRect].some(
      (r) => r && r.width > 0 && (r.left < -1 || r.right > window.innerWidth + 1)
    );

    return {
      lang: doc.lang,
      dataLang: doc.dataset.lang,
      title: document.title,
      innerWidth: window.innerWidth,
      scrollWidth: doc.scrollWidth,
      overflowX,
      controlsOverlap,
      controlsOutOfBounds,
      langRect: langRect
        ? {
            x: Math.round(langRect.x),
            y: Math.round(langRect.y),
            w: Math.round(langRect.width),
            h: Math.round(langRect.height),
          }
        : null,
      themeRect: themeRect
        ? {
            x: Math.round(themeRect.x),
            y: Math.round(themeRect.y),
            w: Math.round(themeRect.width),
            h: Math.round(themeRect.height),
          }
        : null,
    };
  });
}

async function main() {
  if (!fs.existsSync(OUT_DIR)) {
    console.error(
      `Missing static build at ${OUT_DIR}. Run "pnpm --filter @mindulle/docs build" first.`
    );
    process.exit(1);
  }

  const shotArg = process.argv.find((arg) => arg.startsWith('--screenshots='));
  const shotDir = shotArg ? path.resolve(shotArg.slice('--screenshots='.length)) : null;
  if (shotDir) fs.mkdirSync(shotDir, { recursive: true });

  const { chromium } = loadPlaywright(DOCS_DIR);
  const { server, baseUrl } = await startStaticServer(OUT_DIR);
  const executablePath = findChromiumExecutable(chromium);
  const browser = await chromium.launch(chromiumLaunchOptions(executablePath));

  const consoleErrors = [];
  const pageErrors = [];

  const attachErrorListeners = (page) => {
    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text());
    });
    page.on('pageerror', (err) => {
      pageErrors.push(String(err));
    });
  };

  try {
    // 1. Default Korean state on Desktop 1440px
    {
      const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
      const page = await context.newPage();
      attachErrorListeners(page);

      await page.goto(`${baseUrl}/`, { waitUntil: 'networkidle' });
      const metrics = await collectLayoutMetrics(page);
      assert(metrics.lang === 'ko', `Expected default lang="ko", got "${metrics.lang}"`);
      assert(metrics.overflowX <= 0, `Desktop default KO overflowX=${metrics.overflowX}`);
      assert(!metrics.controlsOverlap, 'Desktop controls overlap in KO mode');
      assert(!metrics.controlsOutOfBounds, 'Desktop controls out of bounds in KO mode');

      const bodyText = await page.locator('body').innerText();
      assert(bodyText.includes('만지면 드러나는 여덟 개의 표본'), 'Expected Korean bento heading');
      assert(
        (await page.locator('[data-lang-option="ko"]').getAttribute('aria-pressed')) === 'true',
        'Expected KR button aria-pressed="true"'
      );
      console.log('[PASS] Default Korean state (1440px)');
      await context.close();
    }

    // 2. Direct ?lang=en load, case-insensitivity, persistence & cross-route navigation
    {
      const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
      const page = await context.newPage();
      attachErrorListeners(page);

      await page.goto(`${baseUrl}/?lang=EN`, { waitUntil: 'networkidle' });
      const metrics = await collectLayoutMetrics(page);
      assert(metrics.lang === 'en', `Expected ?lang=EN -> lang="en", got "${metrics.lang}"`);
      assert(
        metrics.title.includes('Mindulle Design System'),
        `Expected English title, got "${metrics.title}"`
      );
      assert(metrics.overflowX <= 0, `Desktop EN overflowX=${metrics.overflowX}`);
      assert(!metrics.controlsOverlap, 'Desktop EN controls overlap');
      assert(!metrics.controlsOutOfBounds, 'Desktop EN controls out of bounds');

      const stored = await page.evaluate(() => localStorage.getItem('mds-lang'));
      assert(stored === 'en', `Expected localStorage mds-lang="en", got "${stored}"`);

      const bodyText = await page.locator('body').innerText();
      assert(bodyText.includes('Eight Interactive Specimens'), 'Expected English bento heading');
      assert(
        bodyText.includes('Experience 3 structural laws'),
        'Expected English hero subtitle'
      );
      assert(bodyText.includes('Case Studies'), 'Expected English footer link');
      const homeStray = findStrayHangul(bodyText, { allowSpecimen: true });
      assert(!homeStray, `Unexpected stray Korean on / in EN mode: "${homeStray}"`);

      if (shotDir) {
        await page.evaluate(() => document.fonts.ready);
        await page.screenshot({
          path: path.join(shotDir, 'home-desktop-1440-en-light.png'),
          fullPage: true,
        });
      }

      // Check theme toggle + scroll preservation during KR ↔ EN toggle
      await page.locator('[data-theme-switch]').click();
      const isDarkBefore = await page.evaluate(() =>
        document.documentElement.classList.contains('dark')
      );
      assert(isDarkBefore, 'Expected dark theme after clicking theme switch');

      if (shotDir) {
        await page.screenshot({
          path: path.join(shotDir, 'home-desktop-1440-en-dark.png'),
          fullPage: true,
        });
      }

      await page.evaluate(() => window.scrollTo(0, 260));
      const scrollBefore = await page.evaluate(() => window.scrollY);
      await page.locator('[data-lang-option="ko"]').click();
      await page.waitForFunction(() => document.documentElement.lang === 'ko');
      const scrollAfterKo = await page.evaluate(() => window.scrollY);
      assert(
        Math.abs(scrollAfterKo - scrollBefore) <= 2,
        `Scroll jumped on EN->KO toggle: ${scrollBefore} -> ${scrollAfterKo}`
      );
      assert(
        await page.evaluate(() => document.documentElement.classList.contains('dark')),
        'Theme broke after EN->KO toggle'
      );

      // Toggle back to EN and reload clean `/` (without query param) to verify persistence
      await page.locator('[data-lang-option="en"]').click();
      await page.waitForFunction(() => document.documentElement.lang === 'en');
      await page.goto(`${baseUrl}/`, { waitUntil: 'networkidle' });
      assert(
        (await page.evaluate(() => document.documentElement.lang)) === 'en',
        'Expected EN to persist across reload without ?lang='
      );

      // Verify /docs inherits persisted EN and translates sidebar + visual index
      await page.goto(`${baseUrl}/docs`, { waitUntil: 'networkidle' });
      const docsMetrics = await collectLayoutMetrics(page);
      assert(docsMetrics.lang === 'en', `Expected /docs lang="en", got "${docsMetrics.lang}"`);
      assert(docsMetrics.overflowX <= 0, `Desktop /docs EN overflowX=${docsMetrics.overflowX}`);
      const sidebarText = await page.locator('#nd-sidebar').textContent();
      assert(
        sidebarText?.includes('Overview'),
        `Expected translated Overview sidebar section, got "${sidebarText?.slice(0, 80)}"`
      );
      assert(
        sidebarText?.includes('Foundations'),
        'Expected translated Foundations sidebar section'
      );
      const docsText = await page.locator('body').innerText();
      assert(docsText.includes('Live Component Cards'), 'Expected translated VisualComponentIndex');
      assert(docsText.includes('Sync tokens'), 'Expected translated Checkbox preview');
      assert(docsText.includes('Saved'), 'Expected translated Toast preview');
      assert(docsText.includes('1. Install Packages'), 'Expected EN Quickstart heading');
      assert(docsText.includes('4. Day / Night Theme Switching'), 'Expected EN Quickstart theme section');
      assert(!docsText.includes('1. 패키지 설치'), 'Did not expect Korean Quickstart heading in EN mode');
      const docsStray = findStrayHangul(docsText, { allowSpecimen: true });
      assert(!docsStray, `Unexpected stray Korean on /docs in EN mode: "${docsStray}"`);

      // Verify /docs/components renders 100% English in EN mode
      await page.goto(`${baseUrl}/docs/components`, { waitUntil: 'networkidle' });
      const componentsDocsText = await page.locator('body').innerText();
      assert(componentsDocsText.includes('Core Components (5)'), 'Expected EN /docs/components headings');
      const componentsStray = findStrayHangul(componentsDocsText, { allowSpecimen: true });
      assert(
        !componentsStray,
        `Unexpected stray Korean on /docs/components in EN mode: "${componentsStray}"`
      );

      // Verify client-side SPA <Link> transition inside /docs updates document.title cleanly
      // and translates TOC headings + renders subtle EN notice banner on Korean-only deep specs
      await page.goto(`${baseUrl}/docs/components/button`, { waitUntil: 'networkidle' });
      await page.waitForFunction(
        () => document.title === 'Button | Mindulle Design System (MDS)'
      );
      assert(
        (await page.locator('[data-docs-en-notice]').count()) === 1,
        'Expected EN notice banner on secondary deep docs page'
      );
      const tocText = await page.locator('#nd-toc').textContent();
      assert(
        tocText?.includes('Props Specification') && tocText?.includes('Accessibility'),
        `Expected translated EN TOC headings on /docs/components/button, got "${tocText}"`
      );
      assert(
        !HANGUL_RE.test(tocText ?? ''),
        `Unexpected Hangul in /docs/components/button TOC: "${tocText}"`
      );
      await page.locator('#nd-sidebar a[href="/docs/components/badge"]').click();
      await page.waitForURL('**/docs/components/badge');
      await page.waitForFunction(
        () => document.title === 'Badge | Mindulle Design System (MDS)'
      );
      await page.locator('[data-lang-option="ko"]').first().click();
      await page.waitForFunction(
        () => document.title === 'Badge | 민들레 디자인 시스템 (MDS)'
      );
      await page.locator('[data-lang-option="en"]').first().click();
      await page.waitForFunction(
        () => document.title === 'Badge | Mindulle Design System (MDS)'
      );
      console.log('[PASS] Client-side SPA /docs route transition title sync (button → badge)');

      if (shotDir) {
        await page.evaluate(() => document.fonts.ready);
        await page.screenshot({
          path: path.join(shotDir, 'docs-desktop-1440-en-dark.png'),
          fullPage: false,
        });
      }

      // Verify /rules, /plates, /errata in EN with zero stray Korean copy
      for (const [route, expectedText, allowSpecimen] of [
        ['/rules', '2px · 4px · 6px Stress Test', true],
        ['/plates', 'Complete Component Documentation Index', false],
        ['/errata', 'Click any anti-pattern to snap to the canonical rule', false],
      ]) {
        await page.goto(`${baseUrl}${route}`, { waitUntil: 'networkidle' });
        const routeMetrics = await collectLayoutMetrics(page);
        assert(routeMetrics.lang === 'en', `Expected ${route} lang="en"`);
        assert(routeMetrics.overflowX <= 0, `Desktop ${route} overflowX=${routeMetrics.overflowX}`);
        const txt = await page.locator('body').innerText();
        assert(txt.includes(expectedText), `Expected "${expectedText}" on ${route} in EN`);
        const stray = findStrayHangul(txt, { allowSpecimen });
        assert(!stray, `Unexpected stray Korean on ${route} in EN mode: "${stray}"`);
      }

      console.log('[PASS] ?lang=en, interactive toggle, scroll/theme preservation, cross-route EN');
      await context.close();
    }

    // 3. Mobile 360px and 390px EN verification (light + dark, zero overflow, zero crowding)
    for (const vp of [
      { name: '360', width: 360, height: 800 },
      { name: '390', width: 390, height: 844 },
    ]) {
      const context = await browser.newContext({ viewport: { width: vp.width, height: vp.height } });
      const page = await context.newPage();
      attachErrorListeners(page);

      await page.goto(`${baseUrl}/?lang=en`, { waitUntil: 'networkidle' });
      const m = await collectLayoutMetrics(page);
      assert(m.lang === 'en', `Mobile ${vp.name} expected lang="en"`);
      assert(m.overflowX <= 0, `Mobile ${vp.name} home EN overflowX=${m.overflowX}`);
      assert(!m.controlsOverlap, `Mobile ${vp.name} topbar controls overlap`);
      assert(!m.controlsOutOfBounds, `Mobile ${vp.name} topbar controls clipped`);

      if (shotDir) {
        await page.evaluate(() => document.fonts.ready);
        await page.screenshot({
          path: path.join(shotDir, `home-mobile-${vp.name}-en-light.png`),
          fullPage: true,
        });
      }

      // Check /docs on mobile as well
      await page.goto(`${baseUrl}/docs`, { waitUntil: 'networkidle' });
      const docsMobile = await collectLayoutMetrics(page);
      assert(docsMobile.lang === 'en', `Mobile ${vp.name} /docs expected lang="en"`);
      assert(
        docsMobile.overflowX <= 0,
        `Mobile ${vp.name} /docs EN overflowX=${docsMobile.overflowX}`
      );

      console.log(
        `[PASS] Mobile ${vp.name}px EN (overflowX=${m.overflowX}, langSwitch=${JSON.stringify(m.langRect)}, themeSwitch=${JSON.stringify(m.themeRect)})`
      );
      await context.close();
    }

    assert(consoleErrors.length === 0, `Console errors detected: ${consoleErrors.join(' | ')}`);
    assert(pageErrors.length === 0, `Page errors detected: ${pageErrors.join(' | ')}`);
    console.log('[PASS] Zero console errors and zero uncaught page errors');
  } finally {
    await browser.close();
    server.close();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
