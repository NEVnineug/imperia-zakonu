/* ІМПЕРІЯ ЗАКОНУ — інтерактивність без залежностей */
(function () {
  'use strict';
  var doc = document.documentElement;
  doc.classList.add('js');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Header state: ховається при прокручуванні вниз ---------- */
  var header = document.querySelector('.header');
  var actionbar = document.querySelector('.actionbar');
  var ticking = false;
  var lastY = window.scrollY || 0;
  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    var menuOpen = document.body.classList.contains('menu-open');
    var megaOpen = document.querySelector('.nav__item.is-open');
    if (header) {
      header.classList.toggle('is-scrolled', y > 8);
      if (menuOpen || megaOpen || y < 160 || y < lastY - 4) header.classList.remove('is-hidden');
      else if (y > lastY + 4) header.classList.add('is-hidden');
    }
    if (Math.abs(y - lastY) > 4) lastY = y;
    if (actionbar) actionbar.classList.toggle('is-visible', y > 480 && !menuOpen);
    ticking = false;
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { window.requestAnimationFrame(onScroll); ticking = true; }
  }, { passive: true });
  onScroll();
  if (header) header.addEventListener('focusin', function () { header.classList.remove('is-hidden'); });

  /* ---------- Mobile menu ---------- */
  var burger = document.querySelector('.burger');
  var mobileMenu = document.getElementById('mobile-menu');
  function setMenu(open) {
    if (!burger || !mobileMenu) return;
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Закрити меню' : 'Відкрити меню');
    mobileMenu.classList.toggle('is-open', open);
    mobileMenu.setAttribute('aria-hidden', String(!open));
    if (open) { mobileMenu.removeAttribute('inert'); } else { mobileMenu.setAttribute('inert', ''); }
    document.body.classList.toggle('menu-open', open);
    if (open) {
      var first = mobileMenu.querySelector('a');
      if (first) first.focus({ preventScroll: true });
    }
    onScroll();
  }
  if (burger && mobileMenu) {
    burger.addEventListener('click', function () { setMenu(burger.getAttribute('aria-expanded') !== 'true'); });
    mobileMenu.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && burger.getAttribute('aria-expanded') === 'true') { setMenu(false); burger.focus(); }
    });
    window.addEventListener('resize', function () { if (window.innerWidth >= 1120) setMenu(false); });
  }

  /* ---------- Mega menu (desktop) ---------- */
  document.querySelectorAll('[data-dropdown]').forEach(function (item) {
    var btn = item.querySelector('[aria-controls]');
    var panel = item.querySelector('.mega');
    var timer;
    function open() { clearTimeout(timer); item.classList.add('is-open'); btn.setAttribute('aria-expanded', 'true'); }
    function close() { item.classList.remove('is-open'); btn.setAttribute('aria-expanded', 'false'); }
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      if (item.classList.contains('is-open')) close(); else open();
    });
    item.addEventListener('mouseenter', function () { if (window.matchMedia('(hover: hover)').matches) open(); });
    item.addEventListener('mouseleave', function () { if (window.matchMedia('(hover: hover)').matches) timer = setTimeout(close, 160); });
    item.addEventListener('focusout', function (e) { if (!item.contains(e.relatedTarget)) close(); });
    item.addEventListener('keydown', function (e) { if (e.key === 'Escape') { close(); btn.focus(); } });
    document.addEventListener('click', function (e) { if (!item.contains(e.target)) close(); });
    if (panel) panel.addEventListener('click', function (e) { if (e.target.closest('a')) close(); });
  });

  /* ---------- Reveal on scroll ---------- */
  var reveals = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* ---------- Counters ---------- */
  var counters = document.querySelectorAll('[data-count]');
  function animateCount(el) {
    var target = parseInt(el.getAttribute('data-count'), 10) || 0;
    if (reduce) { el.textContent = target; return; }
    var start = null, dur = 1400;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased);
      if (p < 1) window.requestAnimationFrame(step);
    }
    window.requestAnimationFrame(step);
  }
  if (counters.length) {
    if ('IntersectionObserver' in window) {
      var cio = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { animateCount(en.target); cio.unobserve(en.target); }
        });
      }, { threshold: 0.6 });
      counters.forEach(function (c) { cio.observe(c); });
    }
  }

  /* ---------- Map (click to load) ---------- */
  document.querySelectorAll('[data-map]').forEach(function (box) {
    var btn = box.querySelector('button');
    if (!btn) return;
    btn.addEventListener('click', function () {
      var f = document.createElement('iframe');
      f.src = box.getAttribute('data-map');
      f.title = 'Карта: ' + (box.getAttribute('data-title') || 'офіс компанії');
      f.loading = 'lazy';
      f.referrerPolicy = 'no-referrer-when-downgrade';
      f.setAttribute('allowfullscreen', '');
      box.appendChild(f);
      var ph = box.querySelector('.map__placeholder');
      if (ph) ph.remove();
      var grid = box.querySelector('.map__grid');
      if (grid) grid.remove();
    });
  });

  /* ---------- Forms ---------- */
  var cfg = window.IZ || {};
  var phoneRe = /^[+\d][\d\s()\-]{8,}$/;
  var emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function validateField(field) {
    var input = field.querySelector('input, textarea');
    if (!input) return true;
    var v = input.value.trim();
    var ok = true, msg = '';
    if (input.required && !v) { ok = false; msg = 'Заповніть, будь ласка, це поле'; }
    else if (v && input.type === 'tel' && !phoneRe.test(v)) { ok = false; msg = 'Вкажіть коректний номер телефону'; }
    else if (v && input.type === 'email' && !emailRe.test(v)) { ok = false; msg = 'Вкажіть коректну електронну адресу'; }
    field.classList.toggle('is-invalid', !ok);
    input.setAttribute('aria-invalid', String(!ok));
    var err = field.querySelector('.field__err');
    if (err) err.textContent = msg;
    return ok;
  }

  document.querySelectorAll('form[data-form]').forEach(function (form) {
    var wrap = form.closest('.form');
    var status = form.querySelector('.form__status');
    var submit = form.querySelector('[type="submit"]');
    var fields = form.querySelectorAll('.field');

    fields.forEach(function (f) {
      var input = f.querySelector('input, textarea');
      if (!input) return;
      input.addEventListener('blur', function () { if (input.value.trim() || f.classList.contains('is-invalid')) validateField(f); });
      input.addEventListener('input', function () { if (f.classList.contains('is-invalid')) validateField(f); });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (status) status.textContent = '';
      var valid = true, firstBad = null;
      fields.forEach(function (f) { if (!validateField(f)) { valid = false; if (!firstBad) firstBad = f; } });
      if (!valid) { var i = firstBad.querySelector('input, textarea'); if (i) i.focus(); return; }
      if (form.querySelector('.hp input') && form.querySelector('.hp input').value) return; // спам-бот

      var data = {};
      new FormData(form).forEach(function (val, key) { if (key !== 'company_site') data[key] = String(val).trim(); });
      data.page = document.title;

      function done(mode) {
        if (wrap) {
          wrap.classList.add('is-sent');
          var note = wrap.querySelector('[data-mail-note]');
          if (note) note.hidden = mode !== 'mail';
          var s = wrap.querySelector('.form__success');
          if (s) { s.setAttribute('tabindex', '-1'); s.focus({ preventScroll: true }); }
        }
      }

      if (cfg.formEndpoint) {
        submit.disabled = true;
        fetch(cfg.formEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
          body: JSON.stringify(data)
        }).then(function (r) {
          if (!r.ok) throw new Error('HTTP ' + r.status);
          done('api');
        }).catch(function () {
          if (status) status.textContent = 'Не вдалося надіслати заявку. Зателефонуйте нам або напишіть на ' + (cfg.email || 'email') + '.';
        }).then(function () { submit.disabled = false; });
      } else {
        var lines = [
          'Ім’я: ' + (data.name || ''),
          'Телефон: ' + (data.phone || ''),
          data.email ? 'Email: ' + data.email : '',
          '',
          data.message ? 'Питання:\n' + data.message : '',
          '',
          'Сторінка: ' + data.page
        ].filter(function (l, idx, arr) { return l !== '' || (arr[idx - 1] !== ''); });
        var href = 'mailto:' + (cfg.email || '') +
          '?subject=' + encodeURIComponent('Заявка на консультацію — ' + (data.name || 'сайт')) +
          '&body=' + encodeURIComponent(lines.join('\n'));
        window.location.href = href;
        done('mail');
      }
    });
  });

  /* ---------- Word-by-word statement ---------- */
  var statements = document.querySelectorAll('[data-words]');
  if (statements.length && !reduce) {
    var wordTick = false;
    var onWords = function () {
      var vh = window.innerHeight;
      statements.forEach(function (st) {
        var ws = st.querySelectorAll('.w');
        var r = st.getBoundingClientRect();
        var start = vh * 0.85, end = vh * 0.35;
        var p = (start - r.top) / (start - end + r.height * 0.6);
        p = Math.max(0, Math.min(1, p));
        var n = Math.round(p * ws.length);
        for (var i = 0; i < ws.length; i++) ws[i].classList.toggle('on', i < n);
      });
      wordTick = false;
    };
    window.addEventListener('scroll', function () { if (!wordTick) { wordTick = true; window.requestAnimationFrame(onWords); } }, { passive: true });
    window.addEventListener('resize', onWords);
    onWords();
  }

  /* ---------- Marquee: дублюємо стрічку для безшовної прокрутки ---------- */
  document.querySelectorAll('[data-marquee] .marquee__track').forEach(function (track) {
    if (reduce) return;
    Array.prototype.slice.call(track.children).forEach(function (li) {
      var c = li.cloneNode(true);
      c.setAttribute('aria-hidden', 'true');
      c.querySelectorAll('a').forEach(function (a) { a.setAttribute('tabindex', '-1'); });
      track.appendChild(c);
    });
  });

  /* ---------- Spotlight (курсор підсвічує картки) ---------- */
  var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (finePointer) {
    document.querySelectorAll('[data-spotlight]').forEach(function (grid) {
      grid.addEventListener('pointermove', function (e) {
        grid.querySelectorAll('.pcard').forEach(function (c) {
          var r = c.getBoundingClientRect();
          c.style.setProperty('--mx', (e.clientX - r.left) + 'px');
          c.style.setProperty('--my', (e.clientY - r.top) + 'px');
        });
      });
    });
    /* Світіння в темних шапках слідує за курсором */
    document.querySelectorAll('.hcard--main, .phero__card').forEach(function (card) {
      var glow = card.querySelector('.hcard__glow');
      if (!glow || reduce) return;
      card.addEventListener('pointermove', function (e) {
        var r = card.getBoundingClientRect();
        glow.style.setProperty('--gx', ((e.clientX - r.left) / r.width * 100) + '%');
        glow.style.setProperty('--gy', ((e.clientY - r.top) / r.height * 100) + '%');
      });
    });
    /* Магнітні кнопки */
    if (!reduce) {
      document.querySelectorAll('[data-magnetic]').forEach(function (b) {
        b.addEventListener('pointermove', function (e) {
          var r = b.getBoundingClientRect();
          var x = (e.clientX - r.left - r.width / 2) * 0.18;
          var y = (e.clientY - r.top - r.height / 2) * 0.28;
          b.style.transform = 'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px)';
        });
        b.addEventListener('pointerleave', function () { b.style.transform = ''; });
      });
    }
  }

  /* ---------- Current year ---------- */
  document.querySelectorAll('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });
})();
