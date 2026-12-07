# Імперія Закону — новий сайт

Редизайн сайту юридичної компанії «Імперія Закону» (imperia-zakonu.com): статичний, швидкий, адаптивний сайт без залежностей у браузері.

## Структура

```
src/
  content/         увесь текстовий контент (з оригінального сайту)
    site.mjs       контакти, статистика, команда, клієнти, тексти «Про компанію»
    services.mjs   сторінки «Юридичні послуги» та «Бухгалтерські послуги»
    practices.mjs  10 практик
    posts/*.json   статті блогу
  lib/ui.mjs       макет, шапка, меню, футер, форма, спільні компоненти
  lib/pages.mjs    шаблони сторінок
  static/          CSS, JS, шрифти (self-hosted), зображення (WebP)
  tools/brand-assets.mjs  генерація favicon та OG-зображення (Playwright)
  build.mjs        збірка → dist/
dist/              готовий сайт для публікації
```

## Збірка

```bash
node src/build.mjs
```

Потрібен лише Node.js 18+. Результат — папка `dist/`, яку можна розмістити на будь-якому статичному хостингу (Netlify, Cloudflare Pages, Vercel, nginx). Посилання відносні, тож сайт працює і в підпапці.

Локальний перегляд:

```bash
cd dist && python3 -m http.server 8080
```

## Форма заявки

У `src/content/site.mjs` поле `formEndpoint`:

- порожнє (за замовчуванням) — форма валідує дані й відкриває поштовий клієнт із готовим листом на `imperiyazakonu@gmail.com`;
- URL обробника (Formspree, Make, власний API) — заявка надсилається `POST` у форматі JSON: `name`, `phone`, `email`, `message`, `page`.

## Сторінки

| URL | Сторінка |
| --- | --- |
| `/` | Головна |
| `/yurydychni-posluhy-u-lvovi/` | Юридичні послуги |
| `/bukhhalterski-posluhy-u-lvovi/` | Бухгалтерські послуги |
| `/praktyky/` | Усі практики (нова) |
| `/antimonopolne-pravo/`, `/sud/`, `/mytne-pravo/`, `/gospodarske-pravo/`, `/abonent/`, `/podatky/`, `/korporatyvne-pravo/`, `/intelektualna-vlasnist/`, `/kryminal/`, `/it-pravo/` | Практики |
| `/team/` | Команда |
| `/blog/`, `/post/<slug>/` | Блог і статті |
| `/kontakty/` | Контакти (нова) |

Адреси сторінок збережено з оригінального сайту (для SEO). Генеруються `sitemap.xml`, `robots.txt`, `404.html`, мета-теги, Open Graph і schema.org (LegalService, BreadcrumbList, Service, BlogPosting).

## Шрифти

Cormorant Garamond та Montserrat (SIL Open Font License, файли ліцензій у `src/static/fonts/`).
