// Шаблони сторінок
import { site, about, whyHome, practicesIntro, teamIntro, team, clients } from '../content/site.mjs';
import { legal, accounting } from '../content/services.mjs';
import { practices } from '../content/practices.mjs';
import {
  esc, u, asset, fill, icon, mark, img, teamImg, crumbs, crumbsSchema, consult, ctaBand, romanList,
  practiceRows, postCard, fmtDate, socials, layout, stripTags,
} from './ui.mjs';

const byId = Object.fromEntries(team.map((m) => [m.id, m]));
const orgSchema = {
  '@context': 'https://schema.org', '@type': 'LegalService', '@id': `${site.url}/#org`,
  name: site.legalName, alternateName: site.name, url: site.url + '/', slogan: site.slogan,
  logo: `${site.url}/assets/img/apple-touch-icon.png`, image: `${site.url}/assets/img/og.jpg`,
  telephone: site.phones.map((p) => p.href.replace('tel:', '')), email: site.email, foundingDate: String(site.founded),
  address: { '@type': 'PostalAddress', streetAddress: site.address.street, addressLocality: site.address.city, postalCode: site.address.zip, addressCountry: 'UA' },
  areaServed: ['Львів', 'Україна'], sameAs: site.socials.filter((s) => s.icon !== 'telegram').map((s) => s.href),
};

/* ================= HOME ================= */
export function home(posts) {
  const latest = posts.slice(0, 3);
  const partners = team.filter((m) => m.partner);
  const body = `
<section class="hero" aria-labelledby="hero-title">
  <div class="container">
    <div class="hero__grid">
      <div>
        <p class="eyebrow">Юридична компанія · Львів · з ${site.founded} року</p>
        <h1 class="display hero__title" id="hero-title">Юридичні та бухгалтерські послуги <em>для бізнесу</em> у Львові</h1>
      </div>
      <div class="hero__side">
        <p class="lead">Комплексний підхід. Досвідчені фахівці. Практичні рішення для результату.</p>
        <div class="hero__ctas">
          <a class="btn" href="#consultation">Отримати консультацію ${icon('arrow', 'i--arrow')}</a>
          <a class="btn btn--ghost" href="#services">Наші послуги</a>
        </div>
        <p class="hero__contact"><span class="hero__contact-label">Телефонуйте</span>${site.phones.map((p) => `<a href="${p.href}">${p.label}</a>`).join('')}</p>
      </div>
    </div>
    <div class="hero__visual">
      <span class="hero__caption">Команда «Імперії Закону»</span>
      ${img({ src: 'hero-team.webp', srcset: `${asset('img/hero-team-m.webp')} 1000w, ${asset('img/hero-team.webp')} 1800w`, sizes: '(min-width: 1240px) 1180px, 100vw', alt: 'Команда юридичної компанії «Імперія Закону»', w: 1800, h: 889, cls: 'hero__img', lazy: false, priority: true })}
    </div>
    <dl class="stats">
      ${site.stats.map((s) => `<div class="stat"><dt class="stat__label">${s.label}</dt><dd class="stat__num"><span data-count="${s.value}">${s.value}</span>${s.suffix}</dd></div>`).join('')}
    </dl>
  </div>
</section>

<section class="section" id="services" aria-labelledby="services-title">
  <div class="container">
    <div class="sec-head sec-head--split" data-reveal>
      <div><p class="eyebrow">Наші послуги</p><h2 class="h2" id="services-title">Два напрями — <em>одна команда</em></h2></div>
      <p class="sec-head__aside">Юристи та бухгалтери в одній команді — комплексний супровід бізнесу: від договорів і судових спорів до обліку та звітності.</p>
    </div>
    <div class="directions" data-reveal>
      ${[legal, accounting].map((d, i) => `<article class="direction${i === 0 ? ' direction--dark on-dark' : ''}">
        <p class="direction__num">0${i + 1}</p>
        <h3 class="direction__title">${d.nav}</h3>
        <p class="direction__text">${d.homeSummary}</p>
        <ul class="direction__list">${d.services.slice(0, 5).map((s) => `<li>${esc(s.title)}</li>`).join('')}</ul>
        <a class="arrow-link" href="${u(d.path)}"><span>Детальніше</span>${icon('arrow')}</a>
      </article>`).join('')}
    </div>
  </div>
</section>

<section class="section section--paper2" aria-labelledby="why-title">
  <div class="container why">
    <div class="why__head" data-reveal>
      <p class="eyebrow">Чому ми</p>
      <h2 class="h2" id="why-title">Чому обирають <em>«Імперію Закону»</em></h2>
      <a class="btn btn--dark mt-m" href="#consultation">Обговорити задачу ${icon('arrow', 'i--arrow')}</a>
    </div>
    ${romanList(whyHome)}
  </div>
</section>

<section class="section" aria-labelledby="about-title">
  <div class="container about">
    <div data-reveal>
      <p class="eyebrow">Про компанію</p>
      <h2 class="sr-only" id="about-title">Про компанію</h2>
      <p class="about__quote">Запорука Вашого успіху <span>вже сьогодні</span></p>
      <p class="about__sign">${mark()} <span>Девіз юридичної компанії «Імперія Закону»</span></p>
    </div>
    <div data-reveal style="--d:.1s">
      <div class="prose flow">${about.paragraphs.map((p) => `<p>${esc(p)}</p>`).join('')}</div>
      <dl class="facts">${about.facts.map((f) => `<div class="fact"><dt class="fact__k">${f.k}</dt><dd class="fact__v" style="margin:0">${f.v}</dd></div>`).join('')}</dl>
    </div>
  </div>
</section>

<section class="section on-dark" aria-labelledby="practices-title">
  <div class="container">
    <div class="sec-head sec-head--split" data-reveal>
      <div><p class="eyebrow">Практики</p><h2 class="h2" id="practices-title">Десять практик для <em>захисту бізнесу</em></h2></div>
      <div class="sec-head__aside">${practicesIntro.map((p) => `<p>${esc(p)}</p>`).join('')}</div>
    </div>
    ${practiceRows(practices)}
  </div>
</section>

<section class="section" aria-labelledby="team-title">
  <div class="container">
    <div class="sec-head sec-head--split" data-reveal>
      <div><p class="eyebrow">Команда</p><h2 class="h2" id="team-title">Партнери, які <em>ведуть ваші справи</em></h2></div>
      <p class="sec-head__aside">${esc(teamIntro.home)}</p>
    </div>
    <div class="people people--3">
      ${partners.map((m, i) => `<article class="person" data-reveal style="--d:${i * 0.08}s">
        <div class="person__photo">${teamImg(m, true)}<span class="person__role-tag">${m.short}</span></div>
        <h3 class="person__name">${m.first} <b>${m.last}</b></h3>
        <p class="person__role">${esc(m.role)}</p>
        <p class="person__motto">«${esc(m.motto)}»</p>
      </article>`).join('')}
    </div>
    <div class="split mt-l" data-reveal>
      <div><h3 class="h3">У наших адвокатів ви отримаєте</h3><p class="muted mt-s max-60">${esc(teamIntro.lawyersNote)}</p><a class="arrow-link mt-m" href="${u('team/')}"><span>Уся команда</span>${icon('arrow')}</a></div>
      <ul class="checklist checklist--2">${teamIntro.lawyersDo.map((t) => `<li>${icon('check')}<span>${esc(t.charAt(0).toUpperCase() + t.slice(1))}</span></li>`).join('')}</ul>
    </div>
  </div>
</section>

<section class="section section--paper2" aria-labelledby="clients-title">
  <div class="container">
    <div class="sec-head sec-head--split" data-reveal>
      <div><p class="eyebrow">Клієнти</p><h2 class="h2" id="clients-title">Нам <em>довіряють</em></h2></div>
      <p class="sec-head__aside">Компанії з різних сфер бізнесу, які обрали «Імперію Закону» своїм юридичним та бухгалтерським партнером.</p>
    </div>
    <ul class="clients" data-reveal>
      ${clients.map((c) => `<li><a class="client" href="${c.href}" target="_blank" rel="noopener" title="${esc(c.name)}">${img({ src: `clients/${c.img}.webp`, alt: c.name, w: 280, h: 280 })}</a></li>`).join('')}
    </ul>
  </div>
</section>

<section class="section" aria-labelledby="blog-title">
  <div class="container">
    <div class="sec-head sec-head--split" data-reveal>
      <div><p class="eyebrow">Блог</p><h2 class="h2" id="blog-title">Корисне для <em>бізнесу</em></h2></div>
      <div class="sec-head__aside"><p>Новини у сфері податкового обліку та законодавства — простою мовою, з практичними порадами.</p><a class="arrow-link mt-s" href="${u('blog/')}"><span>Усі статті</span>${icon('arrow')}</a></div>
    </div>
    <div class="posts">${latest.map((p) => postCard(p)).join('')}</div>
  </div>
</section>

${consult()}`;
  return layout({
    path: '',
    title: 'Юридичні та бухгалтерські послуги у Львові | ІМПЕРІЯ ЗАКОНУ',
    description: 'Юридичні та бухгалтерські послуги для бізнесу у Львові: адвокат, юрист, податкові консультації, аудит обліку, реєстрація та ліквідація компаній і ФОП, аутсорсинг.',
    body,
    schema: [orgSchema, { '@context': 'https://schema.org', '@type': 'WebSite', name: site.name, url: site.url + '/', inLanguage: 'uk' }],
  });
}

/* ================= DIRECTION (legal / accounting) ================= */
export function direction(d) {
  const trail = [{ name: 'Головна', path: '' }, { name: d.nav, path: d.path }];
  const isLegal = d === legal;
  const related = isLegal
    ? practices
    : practices.filter((p) => ['podatky/', 'abonent/', 'it-pravo/', 'korporatyvne-pravo/'].includes(p.path));

  const services = `<section class="section section--white" aria-labelledby="svc-title">
  <div class="container">
    <div class="sec-head sec-head--split" data-reveal>
      <div><p class="eyebrow">Що ми робимо</p><h2 class="h2" id="svc-title">${d.servicesTitle}</h2></div>
      <p class="sec-head__aside">Оберіть окрему послугу або комплексний супровід — формат співпраці підбираємо під задачу.</p>
    </div>
    <ol class="svc">${d.services.map((s, i) => `<li class="svc__item" data-reveal style="--d:${(i % 2) * 0.06}s"><span class="svc__num">${String(i + 1).padStart(2, '0')}</span><div><h3 class="svc__title">${esc(s.title)}</h3><p class="svc__text">${esc(s.text)}</p>${s.link ? `<a class="arrow-link svc__link" href="${u(s.link)}"><span>Детальніше</span>${icon('arrow')}</a>` : ''}</div></li>`).join('')}</ol>
    <div class="mt-l">${ctaBand(d.cta)}</div>
  </div>
</section>`;

  let article;
  if (isLegal) {
    article = `<section class="section" aria-labelledby="art-title">
  <div class="container">
    <div class="split" data-reveal>
      <div><p class="eyebrow">Для ФОП та ТОВ</p><h2 class="h2" id="art-title">${d.article.title}</h2></div>
      <div class="prose flow">${d.article.intro.map((p) => `<p>${esc(p)}</p>`).join('')}</div>
    </div>
    <div class="cols cols--2 mt-l" data-reveal>
      ${d.article.blocks.map((b, i) => `<div class="col"><p class="col__k">0${i + 1}</p><h3 class="col__title">${b.title}</h3><p>${fill(b.text)}</p></div>`).join('')}
    </div>
  </div>
</section>`;
  } else {
    article = `<section class="section" aria-labelledby="art-title">
  <div class="container">
    <div class="split" data-reveal>
      <div><p class="eyebrow">Про напрям</p><h2 class="h2" id="art-title">${d.article.title}</h2></div>
      <div class="prose flow">${d.article.intro.map((p) => `<p>${esc(p)}</p>`).join('')}</div>
    </div>
  </div>
</section>
<section class="section section--paper2" aria-labelledby="out-title">
  <div class="container">
    <div class="sec-head sec-head--split" data-reveal>
      <div><p class="eyebrow">Аутсорсинг</p><h2 class="h2" id="out-title">${d.outsourcing.title}</h2></div>
      <p class="sec-head__aside">${esc(d.outsourcing.intro)}</p>
    </div>
    <div class="cols cols--4" data-reveal>
      ${d.outsourcing.points.map((p, i) => `<div class="col"><p class="col__k">0${i + 1}</p><h3 class="col__title">${p.title}</h3><p>${esc(p.text)}</p></div>`).join('')}
    </div>
  </div>
</section>
<section class="section" aria-labelledby="inc-title">
  <div class="container split">
    <div data-reveal><p class="eyebrow">Склад супроводу</p><h2 class="h2" id="inc-title">${d.includes.title}</h2><p class="muted mt-m max-60">${esc(d.includes.intro)}</p></div>
    <div data-reveal style="--d:.1s">
      <ul class="checklist checklist--2">${d.includes.list.map((t) => `<li>${icon('check')}<span>${esc(t.charAt(0).toUpperCase() + t.slice(1))}</span></li>`).join('')}</ul>
      <div class="prose flow mt-m muted"><p>${esc(d.includes.complex)}</p><p>${esc(d.includes.outro)}</p></div>
    </div>
  </div>
</section>`;
  }

  const why = `<section class="section ${isLegal ? 'section--paper2' : 'section--white'}" aria-labelledby="why-title">
  <div class="container why">
    <div class="why__head" data-reveal><p class="eyebrow">Переваги</p><h2 class="h2" id="why-title">${isLegal ? 'Чому обирають <em>«Імперію Закону»</em>' : 'Переваги бухгалтерського супроводу <em>від «Імперії Закону»</em>'}</h2></div>
    ${romanList(d.why)}
  </div>
</section>`;

  const audience = isLegal ? `<section class="section on-dark" aria-labelledby="aud-title">
  <div class="container">
    <div class="sec-head sec-head--split" data-reveal>
      <div><p class="eyebrow">Клієнти</p><h2 class="h2" id="aud-title">Для кого <em>ми працюємо</em></h2></div>
      <p class="sec-head__aside">Від підприємця-одинака до компанії, що виходить на новий масштаб, — супровід під ваш етап розвитку.</p>
    </div>
    <ul class="aud">${d.audience.map((a) => `<li class="aud__item" data-reveal><h3 class="aud__title">${a.title}</h3><p class="aud__text">${esc(a.text)}</p></li>`).join('')}</ul>
  </div>
</section>` : '';

  const relatedBlock = `<section class="section section--tight" aria-labelledby="rel-title">
  <div class="container">
    <div class="split" data-reveal>
      <div><p class="eyebrow">Практики</p><h2 class="h3" id="rel-title">${isLegal ? 'Детально про кожну практику' : 'Пов’язані практики'}</h2></div>
      <div class="chips">${related.map((p) => `<a class="chip" href="${u(p.path)}">${esc(p.name)}</a>`).join('')}${isLegal ? '' : `<a class="chip" href="${u(legal.path)}">Юридичні послуги</a>`}</div>
    </div>
  </div>
</section>`;

  const body = `
<section class="page-hero" aria-labelledby="ph-title">
  <div class="container">
    ${crumbs(trail)}
    <div class="page-hero__grid">
      <div>
        <p class="eyebrow">${d.eyebrow}</p>
        <h1 class="h1" id="ph-title">${d.h1}</h1>
        <p class="lead">${esc(d.lead)}</p>
        <div class="page-hero__ctas">
          <a class="btn" href="#consultation">Отримати консультацію ${icon('arrow', 'i--arrow')}</a>
          <a class="btn btn--ghost" href="${site.phones[0].href}">${icon('phone')} ${site.phones[0].label}</a>
        </div>
      </div>
      <div class="panel" data-reveal>
        <p class="panel__title">Коротко про напрям</p>
        <ul>${d.highlights.map((h) => `<li>${icon('check')}<span>${h}</span></li>`).join('')}</ul>
      </div>
    </div>
  </div>
</section>
${services}
${article}
${why}
${audience}
${relatedBlock}
${consult({ title: d.cta.title, text: d.cta.text })}`;
  return layout({
    path: d.path, title: d.title, description: d.description, body,
    schema: [crumbsSchema(trail), { '@context': 'https://schema.org', '@type': 'Service', name: d.nav, serviceType: d.nav, description: d.description, provider: { '@id': `${site.url}/#org` }, areaServed: ['Львів', 'Україна'] }],
  });
}

/* ================= PRACTICES INDEX ================= */
export function practicesIndex() {
  const trail = [{ name: 'Головна', path: '' }, { name: 'Практики', path: 'praktyky/' }];
  const body = `
<section class="page-hero" aria-labelledby="ph-title">
  <div class="container">
    ${crumbs(trail)}
    <div class="page-hero__grid">
      <div>
        <p class="eyebrow">Практики</p>
        <h1 class="h1" id="ph-title">Правова допомога <em>в усіх сферах</em> бізнесу</h1>
        <p class="lead">${esc(practicesIntro[0])}</p>
      </div>
      <p class="muted" data-reveal>${esc(practicesIntro[1])}</p>
    </div>
  </div>
</section>
<section class="section section--white" aria-label="Перелік практик">
  <div class="container">${practiceRows(practices, true)}</div>
</section>
<section class="section section--tight" aria-labelledby="dir-title">
  <div class="container">
    <h2 class="sr-only" id="dir-title">Основні напрями</h2>
    <div class="cols cols--2" data-reveal>
      ${[legal, accounting].map((d, i) => `<div class="col"><p class="col__k">0${i + 1}</p><h3 class="col__title">${d.nav}</h3><p>${d.homeSummary}</p><a class="arrow-link mt-m" href="${u(d.path)}"><span>Детальніше</span>${icon('arrow')}</a></div>`).join('')}
    </div>
  </div>
</section>
${consult()}`;
  return layout({ path: 'praktyky/', title: 'Практики | ІМПЕРІЯ ЗАКОНУ', description: 'Практики юридичної компанії «Імперія Закону»: антимонопольне, судове, митне, господарське, корпоративне, кримінальне та IT-право, податки, інтелектуальна власність.', body, schema: crumbsSchema(trail) });
}

/* ================= PRACTICE PAGE ================= */
export function practicePage(p) {
  const trail = [{ name: 'Головна', path: '' }, { name: 'Практики', path: 'praktyky/' }, { name: p.name, path: p.path }];
  const experts = p.experts.map((id) => byId[id]);
  const others = practices.filter((x) => x !== p);
  const list = `<ol class="plist">${p.services.map((s) => (typeof s === 'string'
    ? `<li><p class="plist__plain">${esc(s)}</p></li>`
    : `<li><div><p class="plist__title">${esc(s.title)}</p><ul class="plist__sub">${s.items.map((it) => `<li>${esc(it)}</li>`).join('')}</ul></div></li>`)).join('')}</ol>`;

  const side = `<aside class="layout-aside__side" aria-label="Консультація">
    ${experts.length ? `<div class="side-card"><p class="eyebrow eyebrow--plain">${experts.length > 1 ? 'Профільні фахівці' : 'Профільний фахівець'}</p><div class="experts">${experts.map((m) => `<a class="expert" href="${u('team/')}#${m.id}"><span class="expert__img">${teamImg(m, true)}</span><span><span class="expert__name">${m.first} ${m.last}</span><span class="expert__role" style="display:block">${esc(m.role.split(',').slice(0, 2).join(',').replace(/\.$/, ''))}</span></span></a>`).join('')}</div></div>` : ''}
    <div class="side-card">
      <p class="side-card__title">Потрібна консультація?</p>
      <p class="muted small">Опишіть ситуацію — підкажемо варіанти дій та наступні кроки.</p>
      <a class="btn btn--block" href="#consultation">Залишити заявку</a>
      <div class="side-card__phones">${site.phones.map((ph) => `<a href="${ph.href}">${icon('phone')}${ph.label}</a>`).join('')}</div>
    </div>
  </aside>`;

  const body = `
<section class="page-hero" aria-labelledby="ph-title">
  <div class="container">
    ${crumbs(trail)}
    <p class="eyebrow">Практика</p>
    <h1 class="h1" id="ph-title">${esc(p.name)}</h1>
    <p class="lead" style="max-width:62ch">${esc(p.intro[0])}</p>
    <div class="page-hero__ctas"><a class="btn" href="#consultation">Отримати консультацію ${icon('arrow', 'i--arrow')}</a><a class="btn btn--ghost" href="#scope">Що входить</a></div>
  </div>
</section>
<section class="section section--white" id="scope" aria-labelledby="scope-title">
  <div class="container layout-aside">
    <div>
      ${p.intro.length > 1 ? `<div class="prose flow mb-l" data-reveal>${p.intro.slice(1).map((t) => `<p>${esc(t)}</p>`).join('')}</div>` : ''}
      <p class="eyebrow">Послуги практики</p>
      <h2 class="h2 mb-m" id="scope-title">Чим ми допомагаємо</h2>
      <div data-reveal>${list}</div>
      ${p.note ? `<p class="mt-m muted">${esc(p.note)}</p>` : ''}
    </div>
    ${side}
  </div>
</section>
<section class="section section--tight" aria-labelledby="other-title">
  <div class="container">
    <div class="split" data-reveal>
      <div><p class="eyebrow">Інші практики</p><h2 class="h3" id="other-title">Комплексний захист — в одній команді</h2></div>
      <div class="chips">${others.map((x) => `<a class="chip" href="${u(x.path)}">${esc(x.name)}</a>`).join('')}<a class="chip" href="${u(legal.path)}">Юридичні послуги</a><a class="chip" href="${u(accounting.path)}">Бухгалтерські послуги</a></div>
    </div>
  </div>
</section>
${consult()}`;
  return layout({
    path: p.path, title: p.title, description: p.description, body,
    schema: [crumbsSchema(trail), { '@context': 'https://schema.org', '@type': 'Service', name: p.name, description: p.description, provider: { '@id': `${site.url}/#org` }, areaServed: ['Львів', 'Україна'] }],
  });
}

/* ================= TEAM ================= */
export function teamPage() {
  const trail = [{ name: 'Головна', path: '' }, { name: 'Наша команда', path: 'team/' }];
  const body = `
<section class="page-hero" aria-labelledby="ph-title">
  <div class="container">
    ${crumbs(trail)}
    <div class="page-hero__grid">
      <div>
        <p class="eyebrow">Наша команда</p>
        <h1 class="h1" id="ph-title">Давайте знайомитись <em>ближче</em></h1>
        <p class="lead" style="max-width:60ch">${esc(teamIntro.page[0])}</p>
      </div>
      <div data-reveal><p class="muted">${esc(teamIntro.page[1])}</p><a class="btn mt-m" href="#consultation">Отримати консультацію ${icon('arrow', 'i--arrow')}</a></div>
    </div>
  </div>
</section>
<section class="section section--white" aria-label="Профілі фахівців">
  <div class="container">
    ${team.map((m) => `<article class="profile" id="${m.id}" data-reveal>
      <div class="profile__photo">${teamImg(m)}</div>
      <div>
        <p class="eyebrow">${m.short}</p>
        <h2 class="profile__name">${m.first} <b>${m.last}</b></h2>
        <p class="profile__role">${esc(m.role)}</p>
        <p class="profile__bio">${esc(m.bio)}</p>
        <blockquote class="profile__motto"><small>Мій девіз</small>«${esc(m.motto)}»</blockquote>
        ${(() => { const ps = practices.filter((p) => p.experts.includes(m.id)); return ps.length ? `<div class="profile__links chips">${ps.map((p) => `<a class="chip" href="${u(p.path)}">${esc(p.name)}</a>`).join('')}</div>` : ''; })()}
      </div>
    </article>`).join('')}
  </div>
</section>
<section class="section" aria-labelledby="more-title">
  <div class="container split">
    <div data-reveal><p class="eyebrow">Більше, ніж партнери</p><h2 class="h2" id="more-title">Команда, націлена <em>на результат</em></h2></div>
    <div class="prose flow" data-reveal style="--d:.1s">${teamIntro.more.map((t) => `<p>${esc(t)}</p>`).join('')}</div>
  </div>
</section>
${consult()}`;
  return layout({ path: 'team/', title: 'Наша команда | ІМПЕРІЯ ЗАКОНУ', description: 'Команда юридичної компанії «Імперія Закону»: адвокати, юристи та бухгалтери у Львові. Комплексний юридичний та бухгалтерський супровід вашого бізнесу.', body, schema: crumbsSchema(trail) });
}

/* ================= BLOG ================= */
export function blogIndex(posts) {
  const trail = [{ name: 'Головна', path: '' }, { name: 'Блог', path: 'blog/' }];
  const [first, ...rest] = posts;
  const body = `
<section class="page-hero" aria-labelledby="ph-title" style="padding-bottom:clamp(40px,5vw,72px)">
  <div class="container">
    ${crumbs(trail)}
    <p class="eyebrow">Блог</p>
    <h1 class="h1" id="ph-title">Новини та <em>поради юриста</em></h1>
    <p class="lead">Новини у сфері податкового обліку та законодавства — з практичними висновками для бізнесу.</p>
  </div>
</section>
<section class="section section--white" style="padding-top:clamp(48px,5vw,80px)" aria-label="Статті">
  <div class="container">
    ${postCard(first, true)}
    <div class="posts">${rest.map((p) => postCard(p)).join('')}</div>
  </div>
</section>
${consult()}`;
  return layout({ path: 'blog/', title: 'Блог | ІМПЕРІЯ ЗАКОНУ', description: 'Новини у сфері податкового обліку та законодавства. Практичні поради юристів компанії «Імперія Закону» для бізнесу.', body, schema: crumbsSchema(trail) });
}

export function postPage(post, posts) {
  const path = `post/${post.slug}/`;
  const trail = [{ name: 'Головна', path: '' }, { name: 'Блог', path: 'blog/' }, { name: post.title, path }];
  const author = team.find((m) => `${m.first} ${m.last}` === post.author);
  const blocks = post.blocks.map((b) => {
    if (b.t === 'h2') return `<h2>${b.text}</h2>`;
    if (b.t === 'h3') return `<h3>${b.text}</h3>`;
    if (b.t === 'ul') return `<ul>${b.items.map((i) => `<li>${i}</li>`).join('')}</ul>`;
    if (b.t === 'img') return `<figure>${img({ src: `blog/${b.src}.webp`, alt: b.alt, w: 1200, h: 686 })}</figure>`;
    if (b.t === 'callout') return `<p class="callout">${b.text}</p>`;
    return `<p>${b.text}</p>`;
  }).join('\n');
  const others = posts.filter((p) => p !== post).slice(0, 3);
  const body = `
<article>
  <header class="page-hero" style="padding-bottom:0">
    <div class="container">
      ${crumbs(trail.slice(0, 2).concat([{ name: 'Стаття', path }]))}
      <div class="article-head">
        <p class="eyebrow">Блог</p>
        <h1 class="h1" id="ph-title">${esc(post.title)}</h1>
        <p class="article-meta"><span>Автор: <strong>${esc(post.author)}</strong></span><time datetime="${post.date}">${fmtDate(post.date)}</time><span>${post.readMinutes} хв читання</span></p>
      </div>
      <div class="article-cover">${img({ src: `blog/${post.cover}.webp`, alt: post.title, w: 1200, h: 800, lazy: false, priority: true })}</div>
    </div>
  </header>
  <div class="section">
    <div class="container layout-aside">
      <div class="article">${blocks}</div>
      <aside class="layout-aside__side" aria-label="Про автора та консультація">
        ${author ? `<div class="side-card"><p class="eyebrow eyebrow--plain">Автор</p><a class="author-card" href="${u('team/')}#${author.id}"><span class="author-card__img">${teamImg(author, true)}</span><span><span class="author-card__name" style="display:block">${author.first} ${author.last}</span><span class="author-card__role" style="display:block">${esc(author.role.replace(/\.$/, ''))}</span></span></a></div>` : ''}
        <div class="side-card">
          <p class="side-card__title">Маєте схожу ситуацію?</p>
          <p class="muted small">Перевіримо документи та підкажемо, як діяти без зайвих ризиків.</p>
          <a class="btn btn--block" href="#consultation">Отримати консультацію</a>
          <div class="side-card__phones">${site.phones.map((ph) => `<a href="${ph.href}">${icon('phone')}${ph.label}</a>`).join('')}</div>
        </div>
      </aside>
    </div>
  </div>
</article>
<section class="section section--paper2" aria-labelledby="more-posts">
  <div class="container">
    <div class="sec-head sec-head--split" data-reveal><div><p class="eyebrow">Блог</p><h2 class="h2" id="more-posts">Інші статті</h2></div><a class="arrow-link" href="${u('blog/')}"><span>Усі статті</span>${icon('arrow')}</a></div>
    <div class="posts">${others.map((p) => postCard(p)).join('')}</div>
  </div>
</section>
${consult()}`;
  return layout({
    path, title: post.title.length > 100 ? `${post.title.split('.')[0]} | ІМПЕРІЯ ЗАКОНУ` : post.title.length > 58 ? post.title : `${post.title} | ІМПЕРІЯ ЗАКОНУ`, description: post.description.length > 40 ? post.description : stripTags(post.blocks.find((b) => b.t === 'p')?.text || '').slice(0, 155), body, ogType: 'article',
    schema: [crumbsSchema(trail), {
      '@context': 'https://schema.org', '@type': 'BlogPosting', headline: post.title, datePublished: post.date, inLanguage: 'uk',
      image: `${site.url}/assets/img/blog/${post.cover}.webp`, author: { '@type': author ? 'Person' : 'Organization', name: post.author },
      publisher: { '@id': `${site.url}/#org` }, mainEntityOfPage: `${site.url}/${path}`,
    }],
  });
}

/* ================= CONTACTS ================= */
export function contactsPage() {
  const trail = [{ name: 'Головна', path: '' }, { name: 'Контакти', path: 'kontakty/' }];
  const body = `
<section class="page-hero" aria-labelledby="ph-title">
  <div class="container">
    ${crumbs(trail)}
    <div class="page-hero__grid page-hero__grid--even">
      <div>
        <p class="eyebrow">Контакти</p>
        <h1 class="h1" id="ph-title">Зв’яжіться <em>з нами</em></h1>
        <p class="lead">Офіс компанії розташований у Львові. Працюємо з клієнтами у Львові та по всій Україні.</p>
        <dl class="facts mt-l">
          <div class="fact"><dt class="fact__k" style="font-size:1.25rem">Адреса</dt><dd class="fact__v" style="margin:0"><a class="link" href="${site.address.map}" target="_blank" rel="noopener">${site.address.full}</a></dd></div>
          <div class="fact"><dt class="fact__k" style="font-size:1.25rem">Телефон</dt><dd class="fact__v" style="margin:0">${site.phones.map((p) => `<a class="link" href="${p.href}">${p.label}</a>`).join('<br>')}</dd></div>
          <div class="fact"><dt class="fact__k" style="font-size:1.25rem">Email</dt><dd class="fact__v" style="margin:0"><a class="link" href="mailto:${site.email}">${site.email}</a></dd></div>
          <div class="fact"><dt class="fact__k" style="font-size:1.25rem">Соцмережі</dt><dd class="fact__v light-socials" style="margin:0"><div class="socials">${socials()}</div></dd></div>
        </dl>
      </div>
      <div class="map" data-map="${site.address.embed}" data-title="${esc(site.address.full)}" data-reveal>
        <div class="map__grid" aria-hidden="true"></div>
        <div class="map__placeholder">
          ${icon('pin')}
          <p class="h3">${site.address.street}</p>
          <p class="muted small">${site.address.zip}, м. ${site.address.city}</p>
          <button class="btn btn--dark btn--sm" type="button">Показати карту</button>
          <a class="arrow-link" href="${site.address.map}" target="_blank" rel="noopener"><span>Відкрити в Google Maps</span>${icon('arrow')}</a>
        </div>
      </div>
    </div>
  </div>
</section>
${consult({ title: 'Залиште заявку', text: 'Опишіть коротко ваше питання — наші спеціалісти зв’яжуться з вами та допоможуть.', contacts: false })}`;
  return layout({ path: 'kontakty/', title: 'Контакти | ІМПЕРІЯ ЗАКОНУ', description: `Контакти юридичної компанії «Імперія Закону»: ${site.address.full}. Телефон ${site.phones[0].label}, ${site.phones[1].label}, email ${site.email}.`, body, schema: [crumbsSchema(trail), orgSchema] });
}

/* ================= 404 ================= */
// Терези Феміди: у шальках — дві «4», опора коромисла — кільце «0». Усе зважено, а сторінки немає.
export function notFound() {
  const links = [
    [legal.path, 'Юридичні послуги'],
    [accounting.path, 'Бухгалтерські послуги'],
    ['praktyky/', 'Практики'],
    ['sud/', 'Судові спори'],
    ['podatky/', 'Податки'],
    ['team/', 'Команда'],
    ['blog/', 'Блог'],
    ['kontakty/', 'Контакти'],
  ];
  const digit = (x) => `<text x="${x}" y="248" text-anchor="middle" font-family="Cormorant, Georgia, serif" font-size="112" font-weight="500" fill="#16323A" style="font-variant-numeric:lining-nums">4</text>`;
  const pan = (x) => `<path d="M${x} 150L${x - 52} 252M${x} 150L${x + 52} 252" stroke="#96723F" stroke-width="1.4"/>
      <circle cx="${x}" cy="150" r="4" fill="#B08A57"/>
      ${digit(x)}
      <path d="M${x - 62} 252H${x + 62}Q${x + 52} 282 ${x} 284Q${x - 52} 282 ${x - 62} 252Z" fill="#B08A57"/>
      <path d="M${x - 62} 252H${x + 62}" stroke="#7A5B30" stroke-width="1.5"/>`;
  const body = `
<style>
.iz404{position:relative;overflow:hidden;padding-block:clamp(48px,7vw,112px)}
.iz404__grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:clamp(32px,5vw,88px);align-items:center}
.iz404__title{font-family:var(--serif);font-size:clamp(2.6rem,1.7rem + 3.4vw,4.6rem);line-height:1.02;font-weight:500}
.iz404__title em{color:var(--gold-700)}
.iz404 .lead{max-width:50ch}
.iz404__actions{display:flex;flex-wrap:wrap;gap:12px}
.iz404__label{margin:40px 0 14px;font-size:var(--fs-xs);font-weight:600;letter-spacing:.18em;text-transform:uppercase;color:var(--gold-700)}
.iz404__phones{display:flex;flex-wrap:wrap;align-items:center;gap:8px 20px;margin-top:28px;color:var(--muted);font-size:var(--fs-small)}
.iz404__phones .i{width:18px;height:18px;color:var(--gold-600)}
.iz404__phones a{color:var(--ink-900);font-weight:600;white-space:nowrap;text-decoration:none}
.iz404__phones a:hover{color:var(--gold-700)}
.iz404__art{position:relative;margin:0;width:100%;max-width:540px;justify-self:center}
.iz404__art svg{display:block;width:100%;height:auto;overflow:visible}
.iz404__beam{transform-box:view-box;transform-origin:260px 150px;animation:iz404Beam 6s ease-in-out infinite}
.iz404__panL{animation:iz404PanL 6s ease-in-out infinite}
.iz404__panR{animation:iz404PanR 6s ease-in-out infinite}
.iz404__shine{animation:iz404Shine 6s ease-in-out infinite}
@keyframes iz404Beam{0%,100%{transform:rotate(-3deg)}50%{transform:rotate(3deg)}}
@keyframes iz404PanL{0%,100%{transform:translateY(9.4px)}50%{transform:translateY(-9.4px)}}
@keyframes iz404PanR{0%,100%{transform:translateY(-9.4px)}50%{transform:translateY(9.4px)}}
@keyframes iz404Shine{0%,100%{opacity:.25}50%{opacity:.8}}
@media (max-width:960px){
  .iz404__grid{grid-template-columns:1fr}
  .iz404__art{order:-1;max-width:460px}
}
@media (max-width:520px){
  .iz404__actions .btn{flex:1 1 100%}
}
@media (prefers-reduced-motion:reduce){
  .iz404 *{animation:none!important}
}
</style>
<section class="section iz404" aria-labelledby="iz404-title">
  <div class="container iz404__grid">
    <div>
      <p class="eyebrow">Помилка 404</p>
      <h1 class="iz404__title" id="iz404-title">Ми все зважили: <em>такої сторінки немає</em></h1>
      <p class="lead mt-s">Аргументи на обох шальках рівні — за цією адресою нічого не знайдено. Можливо, сторінку перенесли або в посиланні помилка. Оберіть потрібний розділ або зверніться до нас напряму.</p>
      <div class="iz404__actions mt-m">
        <a class="btn" href="${u('')}">На головну ${icon('arrow', 'i--arrow')}</a>
        <a class="btn btn--ghost" href="#consultation">Отримати консультацію</a>
      </div>
      <p class="iz404__label">Основні розділи</p>
      <nav class="chips" aria-label="Основні розділи сайту">
        ${links.map(([p, label]) => `<a class="chip" href="${u(p)}">${label}</a>`).join('\n        ')}
      </nav>
      <p class="iz404__phones">${icon('phone')}${site.phones.map((p) => `<a href="${p.href}">${p.label}</a>`).join('')}</p>
    </div>
    <figure class="iz404__art" aria-hidden="true">
      <svg viewBox="0 0 520 440" focusable="false">
        <circle cx="260" cy="214" r="196" fill="#EFE9DF"/>
        <circle cx="260" cy="214" r="196" fill="none" stroke="#D4BC93" stroke-width="1"/>
        <circle cx="260" cy="214" r="178" fill="none" stroke="#E3DBCD" stroke-width="1" stroke-dasharray="2 6"/>
        <!-- pedestal and column -->
        <path d="M170 404H350V420H170Z" fill="#16323A"/>
        <path d="M190 390H330V404H190Z" fill="#224D56"/>
        <path d="M212 378H308V390H212Z" fill="#16323A"/>
        <path d="M246 196H274V378H246Z" fill="#224D56"/>
        <path d="M253 202V372M260 202V372M267 202V372" stroke="#16323A" stroke-width="1.2"/>
        <path d="M238 188H282V198H238Z" fill="#B08A57"/>
        <!-- beam with the pans -->
        <g class="iz404__beam">
          <path d="M84 146Q260 136 436 146L436 154Q260 144 84 154Z" fill="#B08A57"/>
          <circle cx="84" cy="150" r="7" fill="#96723F"/>
          <circle cx="436" cy="150" r="7" fill="#96723F"/>
        </g>
        <g class="iz404__panL">${pan(84)}</g>
        <g class="iz404__panR">${pan(436)}</g>
        <!-- the "0": fulcrum ring -->
        <ellipse cx="260" cy="148" rx="34" ry="46" fill="#F7F4EF" stroke="#B08A57" stroke-width="13"/>
        <ellipse cx="260" cy="148" rx="34" ry="46" fill="none" stroke="#7A5B30" stroke-width="1.2"/>
        <path class="iz404__shine" d="M240 120Q246 106 258 104" stroke="#fff" stroke-width="3" stroke-linecap="round" fill="none"/>
        <path d="M260 84V74" stroke="#B08A57" stroke-width="3"/>
        <circle cx="260" cy="66" r="8" fill="#B08A57"/>
        <circle cx="257" cy="63" r="2.5" fill="#EFE5D3"/>
      </svg>
    </figure>
  </div>
</section>
${consult()}`;
  return layout({ path: '404.html', title: 'Сторінку не знайдено | ІМПЕРІЯ ЗАКОНУ', description: 'Сторінку не знайдено.', body, noindex: true });
}
