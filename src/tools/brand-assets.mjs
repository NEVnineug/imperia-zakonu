// Генерація favicon та OG-зображення з фірмових елементів (потрібен Playwright).
// node src/tools/brand-assets.mjs
import { writeFileSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const root = dirname(dirname(dirname(fileURLToPath(import.meta.url))));
const imgDir = join(root, 'src/static/img');
const fonts = pathToFileURL(join(root, 'src/static/fonts')).href;

const markPaths = '<rect x="7.5" y="0" width="15" height="1.7"/><rect x="0" y="4" width="30" height="2.3"/><path d="M13.5 6.3h3.1v26.6l2.7 4.6h-3.3l-2.5-4.3z"/>';

// SVG favicon: золотий знак на глибокому морському
writeFileSync(join(imgDir, 'favicon.svg'), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="12" fill="#0F2227"/><g transform="translate(17 11) scale(1)" fill="#C9A574">${markPaths}</g></svg>\n`);

const css = `
@font-face{font-family:C;font-style:italic;font-weight:300 700;src:url(${fonts}/cormorant-garamond-cyrillic-wght-italic.woff2)}
@font-face{font-family:C;font-style:normal;font-weight:300 700;src:url(${fonts}/cormorant-garamond-cyrillic-wght-normal.woff2)}
@font-face{font-family:M;font-weight:300 700;src:url(${fonts}/montserrat-cyrillic-wght-normal.woff2)}
@font-face{font-family:M;font-weight:300 700;src:url(${fonts}/montserrat-latin-wght-normal.woff2);unicode-range:U+0000-00FF}
*{margin:0;box-sizing:border-box}body{width:1200px;height:630px;background:#0F2227;color:#fff;font-family:M;position:relative;overflow:hidden}
.frame{position:absolute;inset:24px;border:1px solid rgba(212,188,147,.3)}
.wrap{position:absolute;left:96px;top:0;bottom:0;display:flex;flex-direction:column;justify-content:center}
.kick{font-size:18px;letter-spacing:.3em;text-transform:uppercase;color:#D4BC93;font-weight:600;margin-bottom:28px;display:flex;align-items:center;gap:18px}
.kick:before{content:"";width:48px;height:1px;background:#D4BC93}
.name{font-family:C;font-style:italic;font-weight:600;font-size:118px;line-height:.95;color:#fff}
.tag{margin-top:34px;font-family:C;font-size:40px;font-weight:500;color:#D4BC93}
.foot{margin-top:46px;font-size:20px;letter-spacing:.08em;color:#A9B6B8}
.mark{position:absolute;right:110px;top:110px;width:330px;height:418px;fill:#B08A57;opacity:.95}
`;
const og = `<html><head><style>${css}</style></head><body><div class="frame"></div>
<svg class="mark" viewBox="0 0 30 38">${markPaths}</svg>
<div class="wrap"><p class="kick">Юридична компанія · Львів</p><p class="name">Імперія<br>Закону</p><p class="tag">Запорука Вашого успіху вже сьогодні</p><p class="foot">Юридичні та бухгалтерські послуги для бізнесу</p></div></body></html>`;

const icon = (size) => `<html><body style="margin:0;width:${size}px;height:${size}px;background:#0F2227;display:grid;place-items:center">
<svg viewBox="0 0 30 38" style="width:${Math.round(size * 0.48)}px;fill:#C9A574">${markPaths}</svg></body></html>`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
const tmp = join(mkdtempSync(join(tmpdir(), 'iz-')), 'og.html');
writeFileSync(tmp, og);
await page.goto(pathToFileURL(tmp).href, { waitUntil: 'load' });
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: join(imgDir, 'og.jpg'), type: 'jpeg', quality: 88 });
for (const [size, name] of [[180, 'apple-touch-icon.png'], [32, 'favicon-32.png'], [512, 'icon-512.png']]) {
  await page.setViewportSize({ width: size, height: size });
  await page.setContent(icon(size));
  await page.screenshot({ path: join(imgDir, name), omitBackground: false });
}
await browser.close();
console.log('Brand assets generated in src/static/img');
