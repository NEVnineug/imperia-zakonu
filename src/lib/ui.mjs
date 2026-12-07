// Спільні компоненти та макет сторінки
import { site } from '../content/site.mjs';
import { legal, accounting } from '../content/services.mjs';
import { practices } from '../content/practices.mjs';

export const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const stripTags = (s = '') => String(s).replace(/<[^>]+>/g, '');

// Контекст поточної сторінки (для відносних посилань)
let prefix = './';
let currentPath = '';
let assetVersion = '1';
export function setContext(path, version, absolute = false) {
  currentPath = path;
  assetVersion = version || assetVersion;
  const depth = path.split('/').filter(Boolean).length;
  prefix = absolute ? (typeof absolute === 'string' ? absolute : '/') : (depth ? '../'.repeat(depth) : './');
}
export const u = (p = '') => (p ? prefix + p : prefix);
export const asset = (p) => `${prefix}assets/${p}`;
export const fill = (html) => String(html).replace(/\{\{([^}]*)\}\}/g, (_, p) => u(p));
const isActive = (p) => (p === '' ? currentPath === '' : currentPath.startsWith(p));

export const icon = (name, cls = '') => `<svg class="i${cls ? ' ' + cls : ''}" aria-hidden="true" focusable="false"><use href="#i-${name}"/></svg>`;

export const sprite = `<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false">
<symbol id="i-arrow" viewBox="0 0 24 24"><path d="M4 12h15M13 6l6 6-6 6"/></symbol>
<symbol id="i-chevron" viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></symbol>
<symbol id="i-check" viewBox="0 0 24 24"><path d="M4.5 12.5l5 5L19.5 7"/></symbol>
<symbol id="i-phone" viewBox="0 0 24 24"><path d="M21.5 16.6v2.9a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 1.6 3.7 2 2 0 0 1 3.6 1.5h2.9a2 2 0 0 1 2 1.7c.1.9.4 1.9.7 2.8a2 2 0 0 1-.4 2.1L7.6 9.3a16 16 0 0 0 6 6l1.2-1.2a2 2 0 0 1 2.1-.4c.9.3 1.9.6 2.8.7a2 2 0 0 1 1.8 2.2z"/></symbol>
<symbol id="i-mail" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="1"/><path d="M3.5 6.5l8.5 6.5 8.5-6.5"/></symbol>
<symbol id="i-pin" viewBox="0 0 24 24"><path d="M12 21.5s-7-6.3-7-11.5a7 7 0 0 1 14 0c0 5.2-7 11.5-7 11.5z"/><circle cx="12" cy="10" r="2.6"/></symbol>
<symbol id="i-telegram" viewBox="0 0 24 24"><path d="M21.5 3.5L2.5 11l6.5 2.2M21.5 3.5L18 20.5l-9-7.3M21.5 3.5L9 13.2v6.3l3.3-3.6"/></symbol>
<symbol id="i-instagram" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.4" cy="6.6" r=".6" fill="currentColor"/></symbol>
<symbol id="i-facebook" viewBox="0 0 24 24"><path d="M14.5 21.5v-8h3l.5-3.5h-3.5V8c0-1 .4-1.8 1.8-1.8h1.8V3.1c-.4-.1-1.5-.2-2.7-.2-2.7 0-4.4 1.6-4.4 4.6V10H8v3.5h3v8"/></symbol>
<symbol id="i-plus" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></symbol>
<symbol id="i-doc" viewBox="0 0 24 24"><path d="M14 2.5H6.5a2 2 0 0 0-2 2v15a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V8z"/><path d="M14 2.5V8h5.5M8.5 13h7M8.5 17h7"/></symbol>
</svg>`;

export const mark = (cls = 'logo__mark') => `<svg class="${cls}" viewBox="0 0 30 38" aria-hidden="true" focusable="false"><g fill="currentColor"><rect x="7.5" y="0" width="15" height="1.7"/><rect x="0" y="4" width="30" height="2.3"/><path d="M13.5 6.3h3.1v26.6l2.7 4.6h-3.3l-2.5-4.3z"/></g></svg>`;

export const logo = (extra = '') => `<a class="logo ${extra}" href="${u('')}" aria-label="Імперія Закону — на головну">${mark()}<span class="logo__text"><span class="logo__kicker">Юридична компанія</span><span class="logo__name">Імперія Закону</span></span></a>`;

export const img = ({ src, alt = '', w, h, cls = '', lazy = true, srcset = '', sizes = '', priority = false }) =>
  `<img src="${asset('img/' + src)}"${srcset ? ` srcset="${srcset}"` : ''}${sizes ? ` sizes="${sizes}"` : ''} alt="${esc(alt)}"${w ? ` width="${w}"` : ''}${h ? ` height="${h}"` : ''}${cls ? ` class="${cls}"` : ''}${lazy ? ' loading="lazy" decoding="async"' : ''}${priority ? ' fetchpriority="high"' : ''}>`;

export const teamImg = (m, small = false, cls = '') => img({ src: `team/${m.id}${small ? '-s' : ''}.webp`, alt: `${m.first} ${m.last} — ${m.short.toLowerCase()}`, w: small ? 360 : 720, h: small ? 450 : 900, cls });

/* ---------- Header / navigation ---------- */
function header() {
  const practiceLinks = practices.map((p) => `<li><a href="${u(p.path)}">${esc(p.name)}</a></li>`).join('');
  const navLink = (p, label) => `<li><a class="nav__link" href="${u(p)}"${isActive(p) ? ' aria-current="page"' : ''}>${label}</a></li>`;
  const servicesActive = isActive(legal.path) || isActive(accounting.path);
  return `<header class="header">
  <div class="container header__inner">
    ${logo()}
    <nav class="nav" aria-label="Головна навігація">
      <ul class="nav__list">
        <li class="nav__item" data-dropdown>
          <button class="nav__link" type="button" aria-expanded="false" aria-controls="mega-services"${servicesActive ? ' aria-current="page"' : ''}>Послуги ${icon('chevron')}</button>
          <div class="mega" id="mega-services">
            <div class="mega__main">
              <p class="mega__label">Напрями</p>
              <a href="${u(legal.path)}"><strong>Юридичні послуги</strong><span>Договори, суди, корпоративні та податкові питання</span></a>
              <a href="${u(accounting.path)}"><strong>Бухгалтерські послуги</strong><span>Облік, звітність, кадри, КІК для ФОП та ТОВ</span></a>
              <a href="${u('abonent/')}"><strong>Абонентський супровід</strong><span>Увесь спектр правових і бухгалтерських послуг</span></a>
            </div>
            <div>
              <p class="mega__label">Практики</p>
              <ul class="mega__list">${practiceLinks}</ul>
              <a class="arrow-link mega__all" href="${u('praktyky/')}"><span>Усі практики</span>${icon('arrow')}</a>
            </div>
          </div>
        </li>
        ${navLink('praktyky/', 'Практики')}
        ${navLink('team/', 'Команда')}
        ${navLink('blog/', 'Блог')}
        ${navLink('kontakty/', 'Контакти')}
      </ul>
    </nav>
    <div class="header__actions">
      <a class="header__phone" href="${site.phones[0].href}">${icon('phone')}<span>${site.phones[0].label}</span></a>
      <a class="btn btn--sm" href="#consultation">Консультація</a>
    </div>
    <button class="burger" type="button" aria-expanded="false" aria-controls="mobile-menu" aria-label="Відкрити меню"><span class="burger__lines"></span></button>
  </div>
</header>
<div class="mobile-menu on-dark" id="mobile-menu" aria-hidden="true" inert>
  <nav class="mobile-menu__nav" aria-label="Мобільна навігація">
    <a href="${u(legal.path)}">Юридичні послуги <small>01</small></a>
    <a href="${u(accounting.path)}">Бухгалтерські послуги <small>02</small></a>
    <a href="${u('praktyky/')}">Практики <small>03</small></a>
    <a href="${u('team/')}">Команда <small>04</small></a>
    <a href="${u('blog/')}">Блог <small>05</small></a>
    <a href="${u('kontakty/')}">Контакти <small>06</small></a>
  </nav>
  <div class="mobile-menu__foot">
    ${site.phones.map((p) => `<a class="tel" href="${p.href}">${p.label}</a>`).join('')}
    <a href="mailto:${site.email}" class="muted">${site.email}</a>
    <a class="btn btn--block" href="#consultation">Отримати консультацію</a>
    <div class="socials">${socials()}</div>
  </div>
</div>`;
}

export const socials = () => site.socials.map((s) => `<a class="social" href="${s.href}" target="_blank" rel="noopener" aria-label="${s.name}">${icon(s.icon)}</a>`).join('');

function footer() {
  return `<footer class="footer on-dark">
  <div class="container">
    <div class="footer__top">
      <div class="footer__brand">
        ${logo('logo--light')}
        <p>«${site.slogan}»</p>
      </div>
      <div class="footer__col">
        <h2>Послуги</h2>
        <ul>
          <li><a href="${u(legal.path)}">Юридичні послуги</a></li>
          <li><a href="${u(accounting.path)}">Бухгалтерські послуги</a></li>
          <li><a href="${u('abonent/')}">Абонентський супровід</a></li>
          <li><a href="${u('podatky/')}">Податки та КІК</a></li>
          <li><a href="${u('korporatyvne-pravo/')}">Корпоративне право, M&amp;A</a></li>
          <li><a href="${u('sud/')}">Судові спори</a></li>
        </ul>
      </div>
      <div class="footer__col">
        <h2>Компанія</h2>
        <ul>
          <li><a href="${u('praktyky/')}">Усі практики</a></li>
          <li><a href="${u('team/')}">Наша команда</a></li>
          <li><a href="${u('blog/')}">Блог</a></li>
          <li><a href="${u('kontakty/')}">Контакти</a></li>
        </ul>
      </div>
      <div class="footer__col">
        <h2>Контакти</h2>
        <div class="footer__contacts">
          <a href="${site.address.map}" target="_blank" rel="noopener">${site.address.full}</a>
          ${site.phones.map((p) => `<a href="${p.href}">${p.label}</a>`).join('')}
          <a href="mailto:${site.email}">${site.email}</a>
          <div class="socials mt-s">${socials()}</div>
        </div>
      </div>
    </div>
    <div class="footer__bottom">
      <span>© ${site.founded}–<span data-year>${new Date().getFullYear()}</span> ${site.legalName}</span>
      <span>Львів, Україна</span>
    </div>
  </div>
</footer>
<nav class="actionbar" aria-label="Швидкі дії">
  <a class="actionbar__call" href="${site.phones[0].href}">${icon('phone')}Подзвонити</a>
  <a class="actionbar__cta" href="#consultation">Консультація</a>
</nav>`;
}

/* ---------- Reusable sections ---------- */
export const crumbs = (items) => `<nav aria-label="Навігаційний ланцюжок"><ol class="crumbs">${items
  .map((c, i) => (i === items.length - 1 ? `<li><span aria-current="page">${esc(c.name)}</span></li>` : `<li><a href="${u(c.path)}">${esc(c.name)}</a></li>`))
  .join('')}</ol></nav>`;

export const crumbsSchema = (items) => ({
  '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: items.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: `${site.url}/${c.path}` })),
});

export function consult({ title = 'Замовити консультацію', text = 'Залиште заявку на консультацію, і наші спеціалісти допоможуть вам!', eyebrow = 'Зв’язатися з нами', contacts = true } = {}) {
  return `<section class="section on-dark" id="consultation" aria-labelledby="consult-title">
  <div class="container consult">
    <div data-reveal>
      <p class="eyebrow">${eyebrow}</p>
      <h2 class="h2" id="consult-title">${title}</h2>
      <p class="lead mt-s">${text}</p>
      ${contacts ? `      <ul class="contact-list">
        <li class="contact-item"><span class="contact-item__ico">${icon('phone')}</span><div><p class="contact-item__label">Телефон</p><p class="contact-item__val">${site.phones.map((p) => `<a href="${p.href}">${p.label}</a>`).join('<br>')}</p></div></li>
        <li class="contact-item"><span class="contact-item__ico">${icon('mail')}</span><div><p class="contact-item__label">Email</p><p class="contact-item__val"><a href="mailto:${site.email}">${site.email}</a></p></div></li>
        <li class="contact-item"><span class="contact-item__ico">${icon('pin')}</span><div><p class="contact-item__label">Адреса</p><p class="contact-item__val"><a href="${site.address.map}" target="_blank" rel="noopener">${site.address.full}</a></p></div></li>
      </ul>
      <div class="socials mt-m">${socials()}</div>
` : ''}
    </div>
    <div class="form" data-reveal style="--d:.1s">
      <div class="form__body">
        <p class="form__title">Заявка на консультацію</p>
        <p class="form__sub">Поля, позначені <span aria-hidden="true">*</span>, обов’язкові.</p>
        <form data-form novalidate>
          <div class="form__grid">
            <div class="field"><label for="f-name">Ім’я та прізвище <span class="req" aria-hidden="true">*</span></label><input id="f-name" name="name" type="text" autocomplete="name" required placeholder="Як до вас звертатися"><span class="field__err" role="alert"></span></div>
            <div class="field"><label for="f-phone">Телефон <span class="req" aria-hidden="true">*</span></label><input id="f-phone" name="phone" type="tel" autocomplete="tel" inputmode="tel" required placeholder="+38 0__ ___ __ __"><span class="field__err" role="alert"></span></div>
            <div class="field field--full"><label for="f-email">Email</label><input id="f-email" name="email" type="email" autocomplete="email" placeholder="name@company.com"><span class="field__err" role="alert"></span></div>
            <div class="field field--full"><label for="f-msg">Опишіть ваше питання</label><textarea id="f-msg" name="message" rows="4" placeholder="Коротко про ситуацію або задачу"></textarea><span class="field__err" role="alert"></span></div>
            <div class="hp" aria-hidden="true"><label for="f-site">Сайт</label><input id="f-site" name="company_site" type="text" tabindex="-1" autocomplete="off"></div>
          </div>
          <div class="form__foot">
            <button class="btn" type="submit">Надіслати заявку ${icon('arrow', 'i--arrow')}</button>
            <p class="form__note">Надсилаючи форму, ви погоджуєтеся на обробку персональних даних для зв’язку з вами.</p>
          </div>
          <p class="form__status" role="status" aria-live="polite"></p>
        </form>
      </div>
      <div class="form__success" aria-live="polite">
        <span class="seal">${icon('check')}</span>
        <p class="form__title">Дякуємо за звернення!</p>
        <p class="muted" data-mail-note hidden>Ми підготували лист із вашою заявкою у поштовому клієнті — надішліть його, і наші спеціалісти зв’яжуться з вами. Якщо лист не відкрився, напишіть на <a class="link" href="mailto:${site.email}">${site.email}</a> або зателефонуйте.</p>
        <p class="muted mt-s">Також ви можете зателефонувати нам: ${site.phones.map((p) => `<a class="link" href="${p.href}">${p.label}</a>`).join(', ')}.</p>
      </div>
    </div>
  </div>
</section>`;
}

export const ctaBand = ({ title, text }) => `<div class="cta-band on-dark" data-reveal>
  <div><h2 class="h2">${title}</h2><p class="mt-s">${text}</p></div>
  <div class="cta-band__actions">
    <a class="btn" href="#consultation">Отримати консультацію ${icon('arrow', 'i--arrow')}</a>
    <a class="btn btn--ghost" href="${site.phones[0].href}">${icon('phone')} Подзвонити</a>
  </div>
</div>`;

export const romanList = (items) => {
  const r = ['I', 'II', 'III', 'IV', 'V', 'VI'];
  return `<ul class="roman">${items.map((it, i) => `<li class="roman__item" data-reveal style="--d:${(i % 2) * 0.08}s"><span class="roman__num" aria-hidden="true">${r[i]}</span><h3 class="roman__title">${esc(it.title)}</h3><p class="roman__text">${esc(it.text)}</p></li>`).join('')}</ul>`;
};

export const practiceRows = (list, light = false) => `<ul class="prows${light ? ' prows--light' : ''}">${list
  .map((p, i) => `<li><a class="prow" href="${u(p.path)}" data-reveal style="--d:${(i % 3) * 0.05}s"><span class="prow__num">${String(i + 1).padStart(2, '0')}</span><span class="prow__name">${esc(p.name)}</span><span class="prow__text">${esc(p.short)}</span><span class="prow__arrow">${icon('arrow')}</span></a></li>`)
  .join('')}</ul>`;

const months = ['січня', 'лютого', 'березня', 'квітня', 'травня', 'червня', 'липня', 'серпня', 'вересня', 'жовтня', 'листопада', 'грудня'];
export const fmtDate = (iso) => { const d = new Date(iso + 'T12:00:00Z'); return `${d.getUTCDate()} ${months[d.getUTCMonth()]} ${d.getUTCFullYear()}`; };
export const excerpt = (post) => {
  const p = post.blocks.find((b) => b.t === 'p');
  return stripTags(p ? p.text : post.description);
};

export const postCard = (post, feature = false) => `<article class="post-card${feature ? ' post-card--feature' : ''}" data-reveal>
  <a class="post-card__img" href="${u('post/' + post.slug + '/')}" tabindex="-1" aria-hidden="true">${img({ src: `blog/${post.cover}${feature ? '' : '-s'}.webp`, alt: '', w: feature ? 1200 : 640, h: feature ? 900 : 400 })}</a>
  <div>
    <p class="post-card__meta"><time datetime="${post.date}">${fmtDate(post.date)}</time><span>${post.readMinutes} хв читання</span></p>
    <h3 class="post-card__title"><a href="${u('post/' + post.slug + '/')}">${esc(post.title)}</a></h3>
    <p class="post-card__excerpt">${esc(excerpt(post))}</p>
    ${feature ? `<a class="arrow-link mt-m" href="${u('post/' + post.slug + '/')}"><span>Читати статтю</span>${icon('arrow')}</a>` : ''}
  </div>
</article>`;

/* ---------- Layout ---------- */
export function layout({ path, title, description, body, schema = [], ogImage = 'og.jpg', ogType = 'website', noindex = false }) {
  const canonical = `${site.url}/${path}`;
  const schemas = (Array.isArray(schema) ? schema : [schema]).filter(Boolean);
  return `<!DOCTYPE html>
<html lang="uk">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
${noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${canonical}">`}
<meta name="theme-color" content="#0F2227">
<meta property="og:type" content="${ogType}">
<meta property="og:site_name" content="${site.name}">
<meta property="og:locale" content="uk_UA">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${site.url}/assets/img/${ogImage}">
<meta name="twitter:card" content="summary_large_image">
<meta name="format-detection" content="telephone=no">
<link rel="icon" href="${asset('img/favicon.svg')}" type="image/svg+xml">
<link rel="icon" href="${asset('img/favicon-32.png')}" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="${asset('img/apple-touch-icon.png')}">
<link rel="preload" href="${asset('fonts/cormorant-garamond-cyrillic-wght-normal.woff2')}" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="${asset('fonts/montserrat-cyrillic-wght-normal.woff2')}" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${asset('css/main.css')}?v=${assetVersion}">
${schemas.map((s) => `<script type="application/ld+json">${JSON.stringify(s)}</script>`).join('\n')}
</head>
<body>
<a class="skip-link" href="#main">Перейти до змісту</a>
${sprite}
${header()}
<main id="main">
${body}
</main>
${footer()}
<script>window.IZ=${JSON.stringify({ formEndpoint: site.formEndpoint, email: site.email })};</script>
<script src="${asset('js/main.js')}?v=${assetVersion}" defer></script>
</body>
</html>
`;
}
