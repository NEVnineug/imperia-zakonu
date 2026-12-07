// Збірка статичного сайту: node src/build.mjs  →  dist/
import { readFileSync, writeFileSync, mkdirSync, rmSync, cpSync, readdirSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { site } from './content/site.mjs';
import { legal, accounting } from './content/services.mjs';
import { practices } from './content/practices.mjs';
import { setContext } from './lib/ui.mjs';
import * as P from './lib/pages.mjs';

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const out = join(root, 'dist');
const src = join(root, 'src');

const posts = readdirSync(join(src, 'content/posts'))
  .filter((f) => f.endsWith('.json'))
  .map((f) => JSON.parse(readFileSync(join(src, 'content/posts', f), 'utf8')))
  .sort((a, b) => b.date.localeCompare(a.date));

const version = createHash('md5')
  .update(readFileSync(join(src, 'static/css/main.css')))
  .update(readFileSync(join(src, 'static/js/main.js')))
  .digest('hex').slice(0, 8);

rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
cpSync(join(src, 'static'), join(out, 'assets'), { recursive: true });

const pages = [];
function emit(path, render, { absolute = false, file } = {}) {
  setContext(path, version, absolute);
  const html = render();
  const target = file ? join(out, file) : join(out, path, 'index.html');
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, html);
  if (!file) pages.push(path);
}

emit('', () => P.home(posts));
emit(legal.path, () => P.direction(legal));
emit(accounting.path, () => P.direction(accounting));
emit('praktyky/', () => P.practicesIndex());
practices.forEach((p) => emit(p.path, () => P.practicePage(p)));
emit('team/', () => P.teamPage());
emit('blog/', () => P.blogIndex(posts));
posts.forEach((post) => emit(`post/${post.slug}/`, () => P.postPage(post, posts)));
emit('kontakty/', () => P.contactsPage());
// 404 відкривається за будь-якою адресою, тому посилання в ньому абсолютні від кореня сайту.
// На GitHub Pages сайт лежить у підпапці (/imperia-zakonu/) — її передає змінна BASE_PATH.
const basePath = ('/' + (process.env.BASE_PATH || '').replace(/^\/+|\/+$/g, '') + '/').replace('//', '/');
emit('404/', () => P.notFound(), { absolute: basePath, file: '404.html' });

const today = new Date().toISOString().slice(0, 10);
writeFileSync(join(out, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map((p) => `  <url><loc>${site.url}/${p}</loc><lastmod>${(posts.find((x) => `post/${x.slug}/` === p) || {}).date || today}</lastmod><priority>${p === '' ? '1.0' : p.split('/').length > 2 ? '0.6' : '0.8'}</priority></url>`).join('\n')}
</urlset>
`);
writeFileSync(join(out, '.nojekyll'), '');
writeFileSync(join(out, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap.xml\n`);

console.log(`Built ${pages.length} pages + 404 → dist/ (assets v${version})`);
if (!existsSync(join(out, 'assets/img/og.jpg'))) console.warn('⚠ assets/img/og.jpg missing — run: node src/tools/brand-assets.mjs');
