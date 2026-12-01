// Checks every page of the built website in dist/ with axe-core against the WCAG 2.0,
// 2.1 and 2.2 rules of levels A and AA: light and dark theme, desktop and phone width.
// Fails when axe reports a violation that is not listed under EXCEPTIONS.
//
// Usage: npm run build && npm run check:a11y
// Chrome: CHROME_PATH, otherwise /usr/bin/google-chrome (preinstalled on GitHub's Ubuntu runners).

import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { createRequire } from 'node:module';
import { chromium } from 'playwright-core';

const DIST = path.resolve('dist');
const TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];
const VIEWPORTS = { desktop: { width: 1280, height: 800 }, phone: { width: 390, height: 844 } };
const THEMES = ['light', 'dark'];

// Findings that were checked by hand and are not barriers. Each needs its reason.
const EXCEPTIONS = [
  {
    rule: 'label-content-name-mismatch',
    target: 'button[data-open-modal=""]',
    // Starlight's search button. Its visible label "Search" is its accessible name
    // (WCAG 2.5.3 is met). axe joins the label and the shortcut hint "Ctrl K" into
    // "SearchCtrlK" and looks for that in the name; the hint is not part of the label
    // and is exposed through aria-keyshortcuts.
  },
];

const TYPES = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript',
  '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png',
  '.woff2': 'font/woff2', '.xml': 'application/xml', '.txt': 'text/plain',
};

const server = http.createServer((request, response) => {
  let file = path.join(DIST, decodeURIComponent(new URL(request.url, 'http://x').pathname));
  if (!file.startsWith(DIST)) return response.writeHead(403).end();
  if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, 'index.html');
  if (!fs.existsSync(file)) return response.writeHead(404).end();
  response.writeHead(200, { 'content-type': TYPES[path.extname(file)] ?? 'application/octet-stream' });
  fs.createReadStream(file).pipe(response);
});
await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const base = `http://127.0.0.1:${server.address().port}`;

// Every page the sitemap lists, as a path.
const sitemap = fs.readFileSync(path.join(DIST, 'sitemap-0.xml'), 'utf8');
const pages = [...sitemap.matchAll(/<loc>https?:\/\/[^/<]+([^<]*)<\/loc>/g)].map((match) => match[1]);
if (pages.length === 0) throw new Error('dist/sitemap-0.xml lists no pages; build the website first');

const axeSource = fs.readFileSync(createRequire(import.meta.url).resolve('axe-core/axe.min.js'), 'utf8');
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || '/usr/bin/google-chrome' });
const isException = (rule, target) => EXCEPTIONS.some((e) => e.rule === rule && e.target === target);

const findings = [];
let excepted = 0;
for (const [width, viewport] of Object.entries(VIEWPORTS)) {
  for (const theme of THEMES) {
    // bypassCSP: axe is injected as an inline script, which the site's CSP blocks.
    const context = await browser.newContext({ viewport, colorScheme: theme, bypassCSP: true });
    await context.addInitScript((value) => localStorage.setItem('starlight-theme', value), theme);
    const page = await context.newPage();
    for (const route of pages) {
      await page.goto(base + route, { waitUntil: 'load' });
      await page.addScriptTag({ content: axeSource });
      const result = await page.evaluate((tags) => axe.run(document, { runOnly: tags }), TAGS);
      for (const violation of result.violations) {
        for (const node of violation.nodes) {
          const target = node.target.join(' ');
          if (isException(violation.id, target)) { excepted += 1; continue; }
          findings.push(`${route} (${width}, ${theme}): ${violation.id} – ${violation.help}\n    ${target}`);
        }
      }
    }
    await context.close();
  }
}
await browser.close();
server.close();

const runs = pages.length * Object.keys(VIEWPORTS).length * THEMES.length;
if (findings.length) {
  console.error(findings.join('\n'));
  throw new Error(`${findings.length} accessibility violation(s) in ${runs} page checks`);
}
console.log(`No accessibility violations: ${pages.length} pages, desktop and phone, light and dark (${runs} checks; ${excepted} findings listed as exceptions)`);
