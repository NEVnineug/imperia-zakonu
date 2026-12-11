// Шаблони сторінок
import { site, about, whyHome, practicesIntro, teamIntro, team, clients } from '../content/site.mjs';
import { legal, accounting } from '../content/services.mjs';
import { practices } from '../content/practices.mjs';
import {
  esc, u, asset, fill, icon, mark, img, teamImg, crumbs, crumbsSchema, consult, ctaBand, whyTiles,
  practiceCards, postCard, fmtDate, socials, layout, stripTags, btnIco, pageHero, consultCtas,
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
const ucfirst = (t) => t.charAt(0).toUpperCase() + t.slice(1);
const avatars = (list) => `<span class="avatars" aria-hidden="true">${list.map((m) => `<span>${img({ src: `team/${m.id}-s.webp`, alt: '', w: 360, h: 450 })}</span>`).join('')}</span>`;
// Розбиває текст на слова для анімації появи під час прокручування
const words = (html) => html.split(/(<em>.*?<\/em>)/).map((part) => {
  if (part.startsWith('<em>')) return `<em>${part.slice(4, -5).split(' ').map((w) => `<span class="w">${w}</span>`).join(' ')}</em>`;
  return part.split(' ').map((w) => (w ? `<span class="w">${w}</span>` : '')).join(' ');
}).join('');

export function home(posts) {
  const latest = posts.slice(0, 3);
  const partners = team.filter((m) => m.partner);
  const statCls = ['hstat--ink', '', '', 'hstat--gold'];
  const logos = clients.map((c) => `<li><a class="logo-tile" href="${c.href}" target="_blank" rel="noopener" title="${esc(c.name)}">${img({ src: `clients/${c.img}.webp`, alt: c.name, w: 280, h: 280 })}</a></li>`).join('');
  const body = `
<section class="hero" aria-labelledby="hero-title">
  <div class="container">
    <div class="bento-hero">
      <div class="hcard hcard--main dark">
        <span class="hcard__glow" aria-hidden="true"></span>
        ${mark('hcard__mark')}
        <div class="hcard__head">
          <p class="chip">Юридична компанія · з ${site.founded} року</p>
          <p class="hcard__loc">${icon('pin')} ${site.address.city}, ${site.address.street}</p>
        </div>
        <div class="hcard__body">
          <h1 class="display hero__title" id="hero-title">Юридичні та бухгалтерські послуги <em>для бізнесу</em> у Львові</h1>
          <div>
            <p class="hero__lead">Комплексний підхід. Досвідчені фахівці. Практичні рішення для результату.</p>
            <div class="hero__ctas">
              <a class="btn" href="#consultation" data-magnetic>Отримати консультацію ${btnIco()}</a>
              <a class="btn btn--ghost btn--plain" href="#services">Наші послуги</a>
            </div>
            <div class="hero__trust">
              ${avatars(partners)}
              <p><strong>${team.length} фахівців в одній команді</strong>адвокати, юристи та бухгалтери</p>
            </div>
          </div>
        </div>
      </div>
      <figure class="hcard hcard--photo" style="margin:0">
        <span class="hcard__arch" aria-hidden="true"></span>
        <figcaption class="chip hcard__tag">Команда «Імперії Закону»</figcaption>
        ${img({ src: 'hero-team.webp', srcset: `${asset('img/hero-team-m.webp')} 1000w, ${asset('img/hero-team.webp')} 1800w`, sizes: '(min-width: 1000px) 66vw, 150vw', alt: 'Команда юридичної компанії «Імперія Закону»', w: 1800, h: 889, lazy: false, priority: true })}
      </figure>
      <dl class="hstats">
        ${site.stats.map((s, i) => `<div class="hstat ${statCls[i]}"><dt class="hstat__label">${s.label}</dt><dd class="hstat__num"><span data-count="${s.value}">${s.value}</span>${s.suffix}</dd></div>`).join('')}
      </dl>
    </div>
  </div>
</section>

<section aria-labelledby="clients-title">
  <div class="container marquee-wrap">
    <p class="marquee-wrap__label" id="clients-title"><strong>Нам довіряють</strong>компанії з різних сфер бізнесу</p>
    <div class="marquee" data-marquee>
      <ul class="marquee__track">${logos}</ul>
    </div>
  </div>
</section>

<section class="section section--flush-top" id="services" aria-labelledby="services-title">
  <div class="container">
    <div class="sec-head sec-head--split" data-reveal>
      <div><p class="chip">Наші послуги</p><h2 class="h2" id="services-title">Два напрями — <em>одна команда</em></h2></div>
      <p class="sec-head__aside">Юристи та бухгалтери в одній команді — комплексний супровід бізнесу: від договорів і судових спорів до обліку та звітності.</p>
    </div>
    <div class="directions">
      ${[legal, accounting].map((d, i) => `<article class="dcard ${i === 0 ? 'dcard--dark dark' : 'dcard--light'}" data-reveal style="--d:${i * 0.1}s">
        <div class="dcard__top"><span class="ico${i === 0 ? '' : ''}">${icon(i === 0 ? 'scale' : 'ledger')}</span><span class="round-arrow">${icon('arrow')}</span></div>
        <h3 class="dcard__title"><a class="stretched" href="${u(d.path)}">${d.nav}</a></h3>
        <p class="dcard__text">${d.homeSummary}</p>
        <ul class="tags">${d.services.slice(0, 5).map((s) => `<li class="tag">${esc(s.title)}</li>`).join('')}</ul>
      </article>`).join('')}
    </div>
  </div>
</section>

<section class="section section--flush-top" aria-labelledby="why-title">
  <div class="container why-grid">
    <div class="why-lead dark grain" data-reveal style="background:var(--ink-950)">
      <p class="chip">Чому ми</p>
      <h2 class="h2" id="why-title">Чому обирають <em>«Імперію Закону»</em></h2>
      <p class="muted">${esc(about.paragraphs[1])}</p>
      <a class="btn" href="#consultation" data-magnetic>Обговорити задачу ${btnIco()}</a>
    </div>
    ${whyTiles(whyHome)}
  </div>
</section>

<section class="section section--white" aria-labelledby="about-title">
  <div class="container">
    <p class="chip">Про компанію</p>
    <h2 class="sr-only" id="about-title">Про компанію</h2>
    <p class="statement" data-words>${words(esc(about.paragraphs[0]).replace('висококваліфікованих професіоналів', '<em>висококваліфікованих професіоналів</em>'))}</p>
    <div class="about-cards">
      <div class="acard acard--slogan" data-reveal>${mark()}<p class="q">«${site.slogan}»</p></div>
      ${about.facts.map((f, i) => `<div class="acard" data-reveal style="--d:${(i + 1) * 0.06}s"><p class="acard__k">${f.k}</p><p>${ucfirst(f.v)}</p></div>`).join('')}
    </div>
    <p class="muted mt-l max-60" data-reveal>${esc(about.paragraphs[2])}</p>
  </div>
</section>

<section class="section dark practices-sec grain" aria-labelledby="practices-title">
  <div class="container">
    <div class="sec-head sec-head--split" data-reveal>
      <div><p class="chip">Практики</p><h2 class="h2" id="practices-title">Десять практик для <em>захисту бізнесу</em></h2></div>
      <div class="sec-head__aside">${practicesIntro.map((p) => `<p>${esc(p)}</p>`).join('')}</div>
    </div>
    ${practiceCards(practices)}
  </div>
</section>

<section class="section" aria-labelledby="team-title">
  <div class="container">
    <div class="sec-head sec-head--split" data-reveal>
      <div><p class="chip">Команда</p><h2 class="h2" id="team-title">Партнери, які <em>ведуть ваші справи</em></h2></div>
      <p class="sec-head__aside">${esc(teamIntro.home)}</p>
    </div>
    <div class="tgrid">
      ${partners.map((m, i) => `<article class="tcard" data-reveal style="--d:${i * 0.08}s">
        ${teamImg(m, true)}
        <div class="tcard__info">
          <h3 class="tcard__name"><a class="stretched" href="${u('team/')}#${m.id}">${m.first} ${m.last}</a></h3>
          <p class="tcard__role">${m.short}</p>
          <div class="tcard__motto"><p>«${esc(m.motto)}»</p></div>
        </div>
      </article>`).join('')}
      <a class="tcard tcard--cta dark" href="${u('team/')}" data-reveal style="--d:.24s">
        <span class="big">${team.length}</span>
        <span><span class="h3" style="display:block">Уся команда</span><span class="muted small" style="display:block;margin-top:8px">Адвокати, юристи та бухгалтери — познайомтеся з кожним.</span></span>
        <span class="round-arrow">${icon('arrow')}</span>
      </a>
    </div>
    <div class="lawyers" data-reveal>
      <div><h3 class="h3">У наших адвокатів ви отримаєте</h3><p class="muted mt-s">${esc(teamIntro.lawyersNote)}</p></div>
      <ul class="checks checks--2">${teamIntro.lawyersDo.map((t) => `<li>${icon('check')}<span>${esc(ucfirst(t))}</span></li>`).join('')}</ul>
    </div>
  </div>
</section>

<section class="section section--flush-top" aria-labelledby="blog-title">
  <div class="container">
    <div class="sec-head sec-head--split" data-reveal>
      <div><p class="chip">Блог</p><h2 class="h2" id="blog-title">Корисне для <em>бізнесу</em></h2></div>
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
const glassList = (title, items) => `<div class="glass" data-reveal><p class="glass__title">${title}</p><ul>${items.map((h) => `<li>${icon('check')}<span>${h}</span></li>`).join('')}</ul></div>`;
const linkChips = (list) => `<div class="links">${list.map((x) => `<a href="${u(x.path)}">${esc(x.name)} ${icon('arrow')}</a>`).join('')}</div>`;

export function direction(d) {
  const trail = [{ name: 'Головна', path: '' }, { name: d.nav, path: d.path }];
  const isLegal = d === legal;
  const related = isLegal
    ? practices
    : practices.filter((p) => ['podatky/', 'abonent/', 'it-pravo/', 'korporatyvne-pravo/'].includes(p.path));

  const services = `<section class="section" aria-labelledby="svc-title">
  <div class="container">
    <div class="sec-head sec-head--split" data-reveal>
      <div><p class="chip">Що ми робимо</p><h2 class="h2" id="svc-title">${d.servicesTitle}</h2></div>
      <p class="sec-head__aside">Оберіть окрему послугу або комплексний супровід — формат співпраці підбираємо під задачу.</p>
    </div>
    <ol class="svc-grid">${d.services.map((s, i) => `<li class="svc-card" data-reveal style="--d:${(i % 2) * 0.06}s">
      <div class="svc-card__top"><span class="svc-card__num">${String(i + 1).padStart(2, '0')}</span>${s.link ? `<span class="round-arrow">${icon('arrow')}</span>` : ''}</div>
      <h3 class="svc-card__title">${s.link ? `<a class="stretched" href="${u(s.link)}">${esc(s.title)}</a>` : esc(s.title)}</h3>
      <p class="svc-card__text">${esc(s.text)}</p>
    </li>`).join('')}</ol>
    <div class="mt-l">${ctaBand(d.cta)}</div>
  </div>
</section>`;

  let article;
  if (isLegal) {
    article = `<section class="section section--white" aria-labelledby="art-title">
  <div class="container">
    <div class="split" data-reveal>
      <div><p class="chip">Для ФОП та ТОВ</p><h2 class="h2" id="art-title">${d.article.title}</h2></div>
      <div class="prose flow muted">${d.article.intro.map((p) => `<p>${esc(p)}</p>`).join('')}</div>
    </div>
    <div class="cards-2 mt-l">
      ${d.article.blocks.map((b, i) => `<div class="icard" data-reveal style="background:var(--paper);--d:${i * 0.08}s"><span class="svc-card__num" style="align-self:flex-start">0${i + 1}</span><h3 class="icard__title">${b.title}</h3><p>${fill(b.text)}</p></div>`).join('')}
    </div>
  </div>
</section>`;
  } else {
    article = `<section class="section section--white" aria-labelledby="art-title">
  <div class="container">
    <div class="split" data-reveal>
      <div><p class="chip">Про напрям</p><h2 class="h2" id="art-title">${d.article.title}</h2></div>
      <div class="prose flow muted">${d.article.intro.map((p) => `<p>${esc(p)}</p>`).join('')}</div>
    </div>
  </div>
</section>
<section class="section" aria-labelledby="out-title">
  <div class="container">
    <div class="sec-head sec-head--split" data-reveal>
      <div><p class="chip">Аутсорсинг</p><h2 class="h2" id="out-title">${d.outsourcing.title}</h2></div>
      <p class="sec-head__aside">${esc(d.outsourcing.intro)}</p>
    </div>
    <div class="cards-4">
      ${d.outsourcing.points.map((p, i) => `<div class="icard" data-reveal style="--d:${i * 0.06}s"><span class="ico">${icon(['clock', 'shield', 'target', 'ledger'][i % 4])}</span><h3 class="icard__title">${p.title}</h3><p>${esc(p.text)}</p></div>`).join('')}
    </div>
  </div>
</section>
<section class="section section--flush-top" aria-labelledby="inc-title">
  <div class="container">
    <div class="panel-card split">
      <div data-reveal><p class="chip">Склад супроводу</p><h2 class="h2" id="inc-title">${d.includes.title}</h2><p class="muted mt-m">${esc(d.includes.intro)}</p></div>
      <div data-reveal style="--d:.1s">
        <ul class="checks checks--2">${d.includes.list.map((t) => `<li>${icon('check')}<span>${esc(t.charAt(0).toUpperCase() + t.slice(1))}</span></li>`).join('')}</ul>
        <div class="prose flow mt-m muted"><p>${esc(d.includes.complex)}</p><p>${esc(d.includes.outro)}</p></div>
      </div>
    </div>
  </div>
</section>`;
  }

  const why = `<section class="section${isLegal ? '' : ' section--flush-top'}" aria-labelledby="why-title">
  <div class="container why-grid">
    <div class="why-lead dark grain" data-reveal style="background:var(--ink-950)">
      <p class="chip">Переваги</p>
      <h2 class="h2" id="why-title">${isLegal ? 'Чому обирають <em>«Імперію Закону»</em>' : 'Переваги супроводу <em>від «Імперії Закону»</em>'}</h2>
      <p class="muted">${esc(d.cta.text)}</p>
      <a class="btn" href="#consultation" data-magnetic>Обговорити задачу ${btnIco()}</a>
    </div>
    ${whyTiles(d.why)}
  </div>
</section>`;

  const audience = isLegal ? `<section class="section dark aud-sec grain" aria-labelledby="aud-title">
  <div class="container">
    <div class="sec-head sec-head--split" data-reveal>
      <div><p class="chip">Клієнти</p><h2 class="h2" id="aud-title">Для кого <em>ми працюємо</em></h2></div>
      <p class="sec-head__aside">Від підприємця-одинака до компанії, що виходить на новий масштаб, — супровід під ваш етап розвитку.</p>
    </div>
    <ul class="aud-grid">${d.audience.map((a, i) => `<li class="aud" data-reveal style="--d:${i * 0.06}s"><span class="pcard__num">${String(i + 1).padStart(2, '0')}</span><h3 class="aud__title">${a.title}</h3><p class="aud__text">${esc(a.text)}</p></li>`).join('')}</ul>
  </div>
</section>` : '';

  const relatedBlock = `<section class="section section--tight" aria-labelledby="rel-title">
  <div class="container">
    <div class="split" data-reveal>
      <div><p class="chip">Практики</p><h2 class="h3" id="rel-title">${isLegal ? 'Детально про кожну практику' : 'Пов’язані практики'}</h2></div>
      ${linkChips(isLegal ? related : related.concat([{ name: 'Юридичні послуги', path: legal.path }]))}
    </div>
  </div>
</section>`;

  const body = `
${pageHero({ trail, chip: d.eyebrow, title: d.h1, lead: esc(d.lead), ctas: consultCtas(), side: glassList('Коротко про напрям', d.highlights) })}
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
${pageHero({ trail, chip: 'Практики', title: 'Правова допомога <em>в усіх сферах</em> бізнесу', lead: esc(practicesIntro[0]), ctas: consultCtas(), side: `<div class="glass" data-reveal><p class="glass__title">${practices.length} практик</p><p class="small" style="color:var(--ink-200);margin-top:10px">${esc(practicesIntro[1])}</p></div>` })}
<section class="section" aria-label="Перелік практик">
  <div class="container">${practiceCards(practices, true)}</div>
</section>
<section class="section section--flush-top" aria-labelledby="dir-title">
  <div class="container">
    <h2 class="sr-only" id="dir-title">Основні напрями</h2>
    <div class="directions">
      ${[legal, accounting].map((d, i) => `<article class="dcard ${i === 0 ? 'dcard--dark dark' : 'dcard--light'}" style="min-height:380px" data-reveal>
        <div class="dcard__top"><span class="ico">${icon(i === 0 ? 'scale' : 'ledger')}</span><span class="round-arrow">${icon('arrow')}</span></div>
        <h3 class="dcard__title"><a class="stretched" href="${u(d.path)}">${d.nav}</a></h3>
        <p class="dcard__text">${d.homeSummary}</p>
      </article>`).join('')}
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

  const expertsBox = experts.length ? `<div class="glass" data-reveal><p class="glass__title">${experts.length > 1 ? 'Профільні фахівці' : 'Профільний фахівець'}</p><div class="experts mt-s">${experts.map((m) => `<a class="expert" href="${u('team/')}#${m.id}"><span class="expert__img">${teamImg(m, true)}</span><span><span class="expert__name">${m.first} ${m.last}</span><span class="expert__role">${esc(m.role.split(',').slice(0, 2).join(',').replace(/\.$/, ''))}</span></span></a>`).join('')}</div></div>` : '';

  const side = `<aside class="layout-aside__side" aria-label="Консультація">
    <div class="side-card side-card--dark">
      <p class="side-card__title">Потрібна консультація?</p>
      <p class="muted small">Опишіть ситуацію — підкажемо варіанти дій та наступні кроки.</p>
      <a class="btn btn--block" href="#consultation">Залишити заявку ${btnIco()}</a>
      <div class="side-card__phones">${site.phones.map((ph) => `<a href="${ph.href}">${icon('phone')}${ph.label}</a>`).join('')}</div>
    </div>
  </aside>`;

  const body = `
${pageHero({ trail, chip: 'Практика', title: esc(p.name), lead: esc(p.intro[0]), ctas: `<a class="btn" href="#consultation" data-magnetic>Отримати консультацію ${btnIco()}</a><a class="btn btn--ghost btn--plain" href="#scope">Що входить</a>`, side: expertsBox })}
<section class="section" id="scope" aria-labelledby="scope-title">
  <div class="container layout-aside">
    <div>
      ${p.intro.length > 1 ? `<div class="panel-card prose flow muted mb-m" style="max-width:none" data-reveal>${p.intro.slice(1).map((t) => `<p>${esc(t)}</p>`).join('')}</div>` : ''}
      <p class="chip">Послуги практики</p>
      <h2 class="h2 mb-m" id="scope-title">Чим ми <em>допомагаємо</em></h2>
      <div data-reveal>${list}</div>
      ${p.note ? `<p class="mt-m muted">${esc(p.note)}</p>` : ''}
    </div>
    ${side}
  </div>
</section>
<section class="section section--tight" aria-labelledby="other-title">
  <div class="container">
    <div class="split" data-reveal>
      <div><p class="chip">Інші практики</p><h2 class="h3" id="other-title">Комплексний захист — в одній команді</h2></div>
      ${linkChips(others.concat([{ name: 'Юридичні послуги', path: legal.path }, { name: 'Бухгалтерські послуги', path: accounting.path }]))}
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
${pageHero({ trail, chip: 'Наша команда', title: 'Давайте знайомитись <em>ближче</em>', lead: esc(teamIntro.page[0]), ctas: `<a class="btn" href="#consultation" data-magnetic>Отримати консультацію ${btnIco()}</a>`, side: `<div class="glass" data-reveal><div class="avatars" style="margin-bottom:16px">${team.map((m) => `<span>${img({ src: `team/${m.id}-s.webp`, alt: '', w: 360, h: 450 })}</span>`).join('')}</div><p class="small" style="color:var(--ink-200)">${esc(teamIntro.page[1])}</p></div>` })}
<section class="section" aria-label="Профілі фахівців">
  <div class="container profiles">
    ${team.map((m) => `<article class="profile" id="${m.id}" data-reveal>
      <div class="profile__photo">${teamImg(m)}<p class="chip profile__tag">${m.short}</p></div>
      <div class="profile__body">
        <h2 class="profile__name">${m.first} <br>${m.last}</h2>
        <p class="profile__role">${esc(m.role)}</p>
        <p class="profile__bio">${esc(m.bio)}</p>
        <blockquote class="profile__motto"><small>Мій девіз</small>«${esc(m.motto)}»</blockquote>
        ${(() => { const ps = practices.filter((p) => p.experts.includes(m.id)); return ps.length ? linkChips(ps) : ''; })()}
      </div>
    </article>`).join('')}
  </div>
</section>
<section class="section section--flush-top" aria-labelledby="more-title">
  <div class="container">
    <div class="panel-card split">
      <div data-reveal><p class="chip">Більше, ніж партнери</p><h2 class="h2" id="more-title">Команда, націлена <em>на результат</em></h2></div>
      <div class="prose flow muted" data-reveal style="--d:.1s">${teamIntro.more.map((t) => `<p>${esc(t)}</p>`).join('')}</div>
    </div>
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
${pageHero({ trail, chip: 'Блог', title: 'Новини та <em>поради юриста</em>', lead: 'Новини у сфері податкового обліку та законодавства — з практичними висновками для бізнесу.' })}
<section class="section" style="padding-top:var(--gap)" aria-label="Статті">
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
  const meta = `<p class="article-meta"><span>Автор: ${esc(post.author)}</span><time datetime="${post.date}">${fmtDate(post.date)}</time><span>${post.readMinutes} хв читання</span></p>`;
  const body = `
<article>
  ${pageHero({ trail: trail.slice(0, 2).concat([{ name: 'Стаття', path }]), chip: 'Блог', title: esc(post.title), extra: meta })}
  <div class="container"><div class="article-cover">${img({ src: `blog/${post.cover}.webp`, alt: post.title, w: 1200, h: 800, lazy: false, priority: true })}</div></div>
  <div class="section">
    <div class="container layout-aside">
      <div class="article">${blocks}</div>
      <aside class="layout-aside__side" aria-label="Про автора та консультація">
        ${author ? `<div class="side-card"><p class="chip chip--plain mb-m">Автор</p><a class="author-card" href="${u('team/')}#${author.id}"><span class="author-card__img">${teamImg(author, true)}</span><span><span class="author-card__name">${author.first} ${author.last}</span><span class="author-card__role">${esc(author.role.replace(/\.$/, ''))}</span></span></a></div>` : ''}
        <div class="side-card side-card--dark">
          <p class="side-card__title">Маєте схожу ситуацію?</p>
          <p class="muted small">Перевіримо документи та підкажемо, як діяти без зайвих ризиків.</p>
          <a class="btn btn--block" href="#consultation">Отримати консультацію ${btnIco()}</a>
          <div class="side-card__phones">${site.phones.map((ph) => `<a href="${ph.href}">${icon('phone')}${ph.label}</a>`).join('')}</div>
        </div>
      </aside>
    </div>
  </div>
</article>
<section class="section section--flush-top" aria-labelledby="more-posts">
  <div class="container">
    <div class="sec-head sec-head--split" data-reveal><div><p class="chip">Блог</p><h2 class="h2" id="more-posts">Інші <em>статті</em></h2></div><a class="arrow-link" href="${u('blog/')}"><span>Усі статті</span>${icon('arrow')}</a></div>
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
${pageHero({ trail, chip: 'Контакти', title: 'Зв’яжіться <em>з нами</em>', lead: 'Офіс компанії розташований у Львові. Працюємо з клієнтами у Львові та по всій Україні.', ctas: consultCtas() })}
<section class="section" style="padding-top:var(--gap)" aria-label="Контактна інформація">
  <div class="container cgrid">
    <div class="ctile" data-reveal><span class="ico">${icon('phone')}</span><p class="ctile__label">Телефон</p><p class="ctile__val">${site.phones.map((p) => `<a href="${p.href}">${p.label}</a>`).join('<br>')}</p></div>
    <div class="ctile" data-reveal style="--d:.06s"><span class="ico">${icon('mail')}</span><p class="ctile__label">Email</p><p class="ctile__val" style="font-size:1.35rem;word-break:break-all"><a href="mailto:${site.email}">${site.email}</a></p></div>
    <div class="ctile" data-reveal><span class="ico">${icon('pin')}</span><p class="ctile__label">Адреса</p><p class="ctile__val"><a href="${site.address.map}" target="_blank" rel="noopener">${site.address.street}, ${site.address.city}</a></p></div>
    <div class="ctile" data-reveal style="--d:.06s"><span class="ico">${icon('instagram')}</span><p class="ctile__label">Соцмережі</p><div class="socials socials--light" style="margin-top:auto">${socials()}</div></div>
    <div class="map" data-map="${site.address.embed}" data-title="${esc(site.address.full)}" data-reveal>
      <div class="map__grid" aria-hidden="true"></div>
      <div class="map__placeholder">
        <span class="map__pin">${icon('pin')}</span>
        <p class="h3">${site.address.street}</p>
        <p class="muted small">${site.address.zip}, м. ${site.address.city}</p>
        <button class="btn btn--dark btn--plain" type="button">Показати карту</button>
        <a class="arrow-link" href="${site.address.map}" target="_blank" rel="noopener"><span>Відкрити в Google Maps</span>${icon('arrow')}</a>
      </div>
    </div>
  </div>
</section>
${consult({ title: 'Залиште <em>заявку</em>', text: 'Опишіть коротко ваше питання — наші спеціалісти зв’яжуться з вами та допоможуть.', contacts: false })}`;
  return layout({ path: 'kontakty/', title: 'Контакти | ІМПЕРІЯ ЗАКОНУ', description: `Контакти юридичної компанії «Імперія Закону»: ${site.address.full}. Телефон ${site.phones[0].label}, ${site.phones[1].label}, email ${site.email}.`, body, schema: [crumbsSchema(trail), orgSchema] });
}

/* ================= 404 ================= */
export function notFound() {
  const body = `
<section class="phero" aria-labelledby="nf-title">
  <div class="container">
    <div class="phero__card phero__card--single dark">
      <span class="hcard__glow" aria-hidden="true"></span>
      <div>
        <p class="notfound__code gold-text" aria-hidden="true">404</p>
        <h1 class="h2 mt-s" id="nf-title">Сторінку не знайдено</h1>
        <p class="lead mt-s">Можливо, її було переміщено. Перейдіть на головну або оберіть потрібний розділ.</p>
        <div class="links mt-m">
          ${[['', 'Головна'], [legal.path, 'Юридичні послуги'], [accounting.path, 'Бухгалтерські послуги'], ['praktyky/', 'Практики'], ['team/', 'Команда'], ['kontakty/', 'Контакти']].map(([p, n]) => `<a href="${u(p)}">${n} ${icon('arrow')}</a>`).join('')}
        </div>
      </div>
    </div>
  </div>
</section>
${consult()}`;
  return layout({ path: '404.html', title: 'Сторінку не знайдено | ІМПЕРІЯ ЗАКОНУ', description: 'Сторінку не знайдено.', body, noindex: true });
}
