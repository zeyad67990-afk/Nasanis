/* NASANIS – vanilla JS (no build step, works from file://) */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ---------- Icons (inline SVG paths, lucide/feather style) ---------- */
  var ICONS = {
    'phone': '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>',
    'map-pin': '<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',
    'clock': '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    'star': '<path d="m12 2 3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z"/>',
    'menu': '<path d="M4 6h16M4 12h16M4 18h16"/>',
    'x': '<path d="M18 6 6 18M6 6l12 12"/>',
    'chevron-down': '<path d="m6 9 6 6 6-6"/>',
    'chevron-left': '<path d="m15 18-6-6 6-6"/>',
    'chevron-right': '<path d="m9 18 6-6-6-6"/>',
    'arrow-right': '<path d="M5 12h14M12 5l7 7-7 7"/>',
    'arrow-up-right': '<path d="M7 17 17 7M7 7h10v10"/>',
    'check': '<path d="M20 6 9 17l-5-5"/>',
    'message-square': '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
    'snowflake': '<path d="M12 2v20M4.93 7l14.14 10M4.93 17 19.07 7M9 4l3 2 3-2M9 20l3-2 3 2"/>',
    'wrench': '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',
    'air-vent': '<rect x="3" y="4" width="18" height="9" rx="2"/><path d="M7 8h10M6 17c1 1 2 1 3 0s2-1 3 0 2 1 3 0 2-1 3 0M8 21c1 .8 2 .8 3 0s2-.8 3 0"/>',
    'calendar-check': '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18M9 16l2 2 4-4"/>',
    'sparkles': '<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9zM19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z"/>',
    'refrigerator': '<rect x="5" y="2" width="14" height="20" rx="2"/><path d="M5 10h14M9 6v1M9 14v3"/>',
    'flame': '<path d="M12 22c4 0 7-2.7 7-7 0-3-2-5-3-7-1 2-2 2.5-3 2 0-3-1-6-3-8-1 4-5 6-5 12 0 4.3 3 8 7 8z"/>',
    'badge-check': '<circle cx="12" cy="12" r="10"/><path d="m8 12 3 3 5-6"/>',
    'heart': '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z"/>',
    'thumbs-up': '<path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.3a2 2 0 0 0 2-1.7l1.4-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"/>',
    'zoom-in': '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3M11 8v6M8 11h6"/>',
    'navigation': '<path d="m3 11 19-9-9 19-2-8z"/>',
    'info': '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',
    'alert-circle': '<circle cx="12" cy="12" r="10"/><path d="M12 8v4M12 16h.01"/>',
    'check-circle': '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><path d="m22 4-10 10-3-3"/>',
    'send': '<path d="m22 2-7 20-4-9-9-4zM22 2 11 13"/>',
    'shield-check': '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>'
  };
  function icon(name, cls) {
    return '<svg class="i ' + (cls || '') + '" viewBox="0 0 24 24" aria-hidden="true">' + (ICONS[name] || '') + '</svg>';
  }
  function hydrateIcons(root) {
    $$('svg[data-i]', root).forEach(function (el) {
      el.setAttribute('viewBox', '0 0 24 24');
      el.setAttribute('aria-hidden', 'true');
      el.innerHTML = ICONS[el.getAttribute('data-i')] || '';
      el.removeAttribute('data-i');
    });
  }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function stars(label, big) {
    var h = ''; for (var i = 0; i < 5; i++) h += icon('star', 'fill'); return h;
  }

  /* ---------- State ---------- */
  var STORAGE_KEY = 'nasanis-lang';
  var lang = 'ar';
  try { var s = localStorage.getItem(STORAGE_KEY); if (s === 'en' || s === 'ar') lang = s; } catch (e) {}
  var t = I18N[lang];

  var PHOTOS = [
    { src: 'assets/images/technician-cleaning.jpeg', w: 678, h: 452, pos: '60% 40%' },
    { src: 'assets/images/technician-installing.jpeg', w: 606, h: 404, pos: '40% 30%' },
    { src: 'assets/images/split-unit.jpeg', w: 640, h: 359, pos: '40% 50%' },
    { src: 'assets/images/technician-servicing.jpeg', w: 620, h: 413, pos: '35% 30%' },
    { src: 'assets/images/technician-outdoor-unit.jpeg', w: 360, h: 540, pos: '50% 60%' }
  ];
  var SERVICE_ICONS = ['wrench', 'air-vent', 'calendar-check', 'sparkles', 'refrigerator', 'flame'];
  var WHY_ICONS = ['badge-check', 'message-square', 'snowflake', 'heart', 'thumbs-up'];

  function get(path) { return path.split('.').reduce(function (o, k) { return o == null ? o : o[k]; }, t); }

  /* ---------- Static i18n (data-i18n attributes) ---------- */
  function applyStatic() {
    $$('[data-i18n]').forEach(function (el) { var v = get(el.getAttribute('data-i18n')); if (typeof v === 'string') el.textContent = v; });
    $$('[data-i18n-attr]').forEach(function (el) {
      el.getAttribute('data-i18n-attr').split(';').forEach(function (pair) {
        var i = pair.indexOf(':'), attr = pair.slice(0, i), key = pair.slice(i + 1), v = get(key);
        if (typeof v === 'string') el.setAttribute(attr, v);
      });
    });
  }

  /* ---------- Dynamic sections ---------- */
  function render() {
    var rating = company.rating.value.toFixed(1);
    $$('.js-rating').forEach(function (e) { e.textContent = rating; });
    $$('.js-phone').forEach(function (e) { e.textContent = company.phone.display; });
    $$('.js-wa-display').forEach(function (e) { e.textContent = company.whatsapp.display; });
    $$('.js-tel').forEach(function (e) { e.setAttribute('href', 'tel:' + company.phone.tel); });
    $$('.js-wa').forEach(function (e) { e.setAttribute('href', waLink()); });
    $('#googleReviews').setAttribute('href', company.googleReviewsUrl);
    $('#directions').setAttribute('href', company.mapsUrl);
    $('#address').textContent = company.address[lang];
    $('#footAddr').textContent = company.address[lang];
    $('#footName').textContent = lang === 'ar' ? company.nameAr : company.name;
    $('#waFloat').setAttribute('aria-label', t.a11y.whatsapp);
    $('#year').textContent = new Date().getFullYear();

    // trust bar
    var trust = [
      { i: 'star', fill: true, v: rating, l: t.trust.rating, ltr: true },
      { i: 'message-square', v: String(company.rating.count), l: t.trust.reviews, ltr: true },
      { i: 'snowflake', v: t.trust.servicesValue, l: t.trust.servicesLabel },
      { i: 'map-pin', v: t.trust.locationValue, l: t.trust.locationLabel }
    ];
    $('#trust').innerHTML = trust.map(function (x) {
      return '<li><span class="ico">' + icon(x.i, x.fill ? 'fill' : '') + '</span><span><b' + (x.ltr ? ' dir="ltr"' : '') + '>' + esc(x.v) + '</b><small>' + esc(x.l) + '</small></span></li>';
    }).join('');

    // about
    $('#aboutBadge').textContent = t.about.tags.join(' • ');
    $('#aboutTags').innerHTML = t.about.tags.map(function (g) { return '<li>' + icon('shield-check') + esc(g) + '</li>'; }).join('');

    // services
    $('#servicesList').innerHTML = t.services.items.map(function (s, i) {
      return '<li class="reveal is-in" style="--d:' + (i % 3) * 90 + 'ms"><a href="#booking" class="card" data-service="' + i + '"><span class="cicon">' + icon(SERVICE_ICONS[i]) + '</span><h3>' + esc(s.title) + '</h3><p>' + esc(s.desc) + '</p><span class="more">' + esc(t.services.cta) + icon('arrow-right') + '</span></a></li>';
    }).join('');

    // why
    $('#whyList').innerHTML = t.why.items.map(function (s, i) {
      return '<li class="reveal is-in" style="--d:' + i * 70 + 'ms"><span class="wico">' + icon(WHY_ICONS[i]) + '</span><div><h3>' + esc(s.title) + '</h3><p>' + esc(s.desc) + '</p></div></li>';
    }).join('');

    // gallery
    $('#galleryList').innerHTML = PHOTOS.map(function (p, i) {
      return '<li class="reveal is-in"><button type="button" class="gitem" data-idx="' + i + '" aria-label="' + esc(t.a11y.openImage + ': ' + t.gallery.captions[i]) + '"><img src="' + p.src + '" width="' + p.w + '" height="' + p.h + '" loading="lazy" decoding="async" alt="' + esc(t.gallery.alts[i]) + '" style="object-position:' + p.pos + '"><span class="gcap"><span>' + esc(t.gallery.captions[i]) + '</span><span class="gzoom">' + icon('zoom-in') + '</span></span></button></li>';
    }).join('');

    // reviews
    var st = $('#scoreStars'); st.innerHTML = stars(); st.setAttribute('aria-label', t.a11y.stars);
    $('#scoreBased').textContent = t.reviews.basedOn(company.rating.count);
    $('#reviewsList').innerHTML = t.reviews.items.map(function (r, i) {
      return '<li class="review reveal is-in" style="--d:' + (i % 2) * 90 + 'ms"><svg class="i q" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 21c3 0 7-1 7-8V5H3v8h4c0 3-1 4-4 4zM14 21c3 0 7-1 7-8V5h-7v8h4c0 3-1 4-4 4z"/></svg><span class="stars" role="img" aria-label="' + esc(t.a11y.stars) + '">' + stars() + '</span><blockquote lang="' + r.lang + '" dir="' + (r.lang === 'ar' ? 'rtl' : 'ltr') + '">“' + esc(r.text) + '”</blockquote></li>';
    }).join('');

    // hours
    $('#hoursList').innerHTML = company.hours.map(function (h) {
      return '<div class="hrow"><dt>' + esc(t.contact.days[h.id]) + '</dt><dd><bdi>' + esc(h.open[lang]) + '</bdi> ' + esc(t.contact.to) + ' <bdi>' + esc(h.close[lang]) + '</bdi></dd></div>';
    }).join('');

    // social (only if confirmed accounts exist)
    $('#social').innerHTML = Object.keys(company.social).map(function (k) {
      return '<li><a href="' + esc(company.social[k]) + '" target="_blank" rel="noopener noreferrer" style="text-transform:capitalize">' + esc(k) + '</a></li>';
    }).join('');

    // booking select (keep chosen service across language change)
    var sel = $('#service'), cur = sel.value;
    sel.innerHTML = '<option value="" disabled>' + esc(t.booking.fields.servicePh) + '</option>' +
      t.services.items.map(function (s, i) { return '<option value="' + i + '">' + esc(s.title) + '</option>'; }).join('') +
      '<option value="' + t.services.items.length + '">' + esc(t.booking.fields.other) + '</option>';
    sel.value = cur || '';

    hydrateIcons(document);
    observeReveal();
    refreshErrors();
  }

  /* ---------- Apply language ---------- */
  function setLang(l, persist) {
    lang = l; t = I18N[l];
    var root = document.documentElement;
    root.lang = t.htmlLang; root.dir = t.dir;
    document.title = t.meta.title;
    $('meta[name="description"]').setAttribute('content', t.meta.description);
    $('meta[property="og:locale"]').setAttribute('content', l === 'ar' ? 'ar_SA' : 'en_US');
    if (persist) { try { localStorage.setItem(STORAGE_KEY, l); } catch (e) {} }
    applyStatic(); render(); syncSwitcher(); syncA11y();
  }
  function syncA11y() {
    $('#menuBtn').setAttribute('aria-label', $('#menuBtn').getAttribute('aria-expanded') === 'true' ? t.a11y.closeMenu : t.a11y.menu);
    $('#lang').querySelector('.lang-btn').setAttribute('aria-label', t.a11y.language + ': ' + t.label);
    $('#lbClose').setAttribute('aria-label', t.a11y.close);
    $('#lbPrev').setAttribute('aria-label', t.a11y.prev);
    $('#lbNext').setAttribute('aria-label', t.a11y.next);
    $('#lightbox').setAttribute('aria-label', t.a11y.lightbox);
    $$('.nav-desktop,.mobile-nav').forEach(function (n) { n.setAttribute('aria-label', t.a11y.mainNav); });
  }

  /* ---------- Language switcher ---------- */
  var langBox = $('#lang'), langBtn = $('#langBtn'), langMenu = $('#langMenu');
  function syncSwitcher() {
    $('#langFull').textContent = t.label; $('#langShort').textContent = t.short;
    var idx = lang === 'ar' ? 0 : 1;
    $('#langPill').style.transform = 'translateY(' + idx * 48 + 'px)';
    $$('[role=option]', langMenu).forEach(function (o) {
      var on = o.getAttribute('data-lang') === lang;
      o.setAttribute('aria-selected', on);
      $('.flag', o).classList.toggle('pop', on);
    });
  }
  function toggleLang(open) {
    langMenu.classList.toggle('open', open);
    langBtn.setAttribute('aria-expanded', open);
    $$('[role=option]', langMenu).forEach(function (o) { o.tabIndex = open ? 0 : -1; });
  }
  langBtn.addEventListener('click', function () { toggleLang(!langMenu.classList.contains('open')); });
  $$('[role=option]', langMenu).forEach(function (o) {
    o.addEventListener('click', function () {
      var l = o.getAttribute('data-lang');
      toggleLang(false);
      if (l !== lang) {
        setLang(l, true);
        var g = $('#globe'); g.classList.remove('spin'); void g.getBoundingClientRect(); g.classList.add('spin');
      }
    });
  });
  document.addEventListener('pointerdown', function (e) { if (!langBox.contains(e.target)) toggleLang(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { toggleLang(false); closeMenu(); } });

  /* ---------- Header: scroll state, mobile menu, active link ---------- */
  var header = $('#header'), menuBtn = $('#menuBtn'), mobileMenu = $('#mobileMenu');
  function updateHeader() {
    var open = mobileMenu.classList.contains('open');
    var solid = window.scrollY > 24 || open;
    header.classList.toggle('is-solid', solid);
    header.classList.toggle('is-top', !solid);
    header.classList.toggle('menu-open', open);
  }
  window.addEventListener('scroll', updateHeader, { passive: true });
  function closeMenu() {
    mobileMenu.classList.remove('open'); menuBtn.setAttribute('aria-expanded', 'false');
    mobileMenu.setAttribute('inert', ''); updateHeader(); syncA11y();
  }
  menuBtn.addEventListener('click', function () {
    var open = !mobileMenu.classList.contains('open');
    mobileMenu.classList.toggle('open', open); menuBtn.setAttribute('aria-expanded', open);
    if (open) mobileMenu.removeAttribute('inert'); else mobileMenu.setAttribute('inert', '');
    updateHeader(); syncA11y();
  });
  mobileMenu.setAttribute('inert', '');
  $$('.mobile-nav a').forEach(function (a) { a.addEventListener('click', closeMenu); });
  window.addEventListener('resize', function () { if (window.innerWidth >= 1024) closeMenu(); });

  if ('IntersectionObserver' in window) {
    var navIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) $$('[data-nav]').forEach(function (a) { a.classList.toggle('active', a.getAttribute('data-nav') === en.target.id); });
      });
    }, { rootMargin: '-40% 0px -55% 0px' });
    ['home', 'about', 'services', 'reviews', 'contact'].forEach(function (id) { var el = document.getElementById(id); if (el) navIO.observe(el); });
  }

  /* ---------- Reveal on scroll ---------- */
  var revealIO = ('IntersectionObserver' in window) ? new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-in'); revealIO.unobserve(e.target); } });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }) : null;
  function observeReveal() {
    $$('.reveal:not(.is-in)').forEach(function (el) { revealIO ? revealIO.observe(el) : el.classList.add('is-in'); });
  }

  /* ---------- Gallery lightbox ---------- */
  var lb = $('#lightbox'), lbIdx = 0, lastFocus = null, touchX = null;
  function showLb(i) {
    lbIdx = (i + PHOTOS.length) % PHOTOS.length;
    var p = PHOTOS[lbIdx], img = $('#lbImg');
    img.src = p.src; img.width = p.w; img.height = p.h; img.alt = t.gallery.alts[lbIdx];
    $('#lbCap').textContent = t.gallery.captions[lbIdx];
    $('#lbCount').textContent = (lbIdx + 1) + ' / ' + PHOTOS.length;
  }
  function openLb(i) { lastFocus = document.activeElement; showLb(i); lb.hidden = false; document.body.style.overflow = 'hidden'; $('#lbClose').focus(); }
  function closeLb() { if (lb.hidden) return; lb.hidden = true; document.body.style.overflow = ''; if (lastFocus && lastFocus.focus) lastFocus.focus(); }
  document.addEventListener('click', function (e) {
    var g = e.target.closest('.gitem'); if (g) openLb(+g.getAttribute('data-idx'));
    var c = e.target.closest('.card[data-service]'); if (c) { $('#service').value = c.getAttribute('data-service'); }
  });
  $('#lbClose').addEventListener('click', closeLb);
  $('#lbPrev').addEventListener('click', function (e) { e.stopPropagation(); showLb(lbIdx - 1); });
  $('#lbNext').addEventListener('click', function (e) { e.stopPropagation(); showLb(lbIdx + 1); });
  lb.addEventListener('click', function (e) { if (e.target === lb || e.target.classList.contains('lb-stage') || e.target.classList.contains('lb-top')) closeLb(); });
  document.addEventListener('keydown', function (e) {
    if (lb.hidden) return;
    var rtl = document.documentElement.dir === 'rtl';
    if (e.key === 'Escape') closeLb();
    if (e.key === 'ArrowRight') showLb(lbIdx + (rtl ? -1 : 1));
    if (e.key === 'ArrowLeft') showLb(lbIdx + (rtl ? 1 : -1));
  });
  lb.addEventListener('touchstart', function (e) { touchX = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', function (e) {
    if (touchX == null) return; var dx = e.changedTouches[0].clientX - touchX; touchX = null;
    if (Math.abs(dx) > 50) showLb(lbIdx + (dx < 0 ? 1 : -1));
  });

  /* ---------- Booking form → WhatsApp ---------- */
  var form = $('#bookingForm'), status = $('#formStatus'), dateInput = $('#date');
  function todayStr() { var d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  dateInput.min = todayStr();
  function latin(s) { return s.replace(/[\u0660-\u0669]/g, function (d) { return d.charCodeAt(0) - 0x660; }).replace(/[\u06F0-\u06F9]/g, function (d) { return d.charCodeAt(0) - 0x6f0; }); }
  var lastErrors = {};
  function validate() {
    var e = {}, v = function (id) { return form.elements[id].value; };
    if (v('name').trim().length < 2) e.name = 'name';
    if (!/^\d{9,15}$/.test(latin(v('phone')).replace(/[\s\-()+.]/g, ''))) e.phone = 'phone';
    if (v('service') === '') e.service = 'service';
    if (v('city').trim().length < 2) e.city = 'city';
    if (v('date') && v('date') < todayStr()) e.date = 'date';
    return e;
  }
  function showErrors(errs) {
    lastErrors = errs;
    ['name', 'phone', 'service', 'city', 'date'].forEach(function (k) {
      var inp = form.elements[k], p = $('#' + k + '-err');
      if (errs[k]) {
        inp.setAttribute('aria-invalid', 'true'); inp.setAttribute('aria-describedby', k + '-err');
        p.innerHTML = icon('alert-circle') + '<span>' + esc(t.booking.errors[k]) + '</span>'; p.hidden = false;
      } else { inp.removeAttribute('aria-invalid'); inp.removeAttribute('aria-describedby'); p.hidden = true; p.innerHTML = ''; }
    });
    hydrateIcons(form);
  }
  function refreshErrors() { if (Object.keys(lastErrors).length) { showErrors(lastErrors); status.innerHTML = '<p class="alert bad">' + icon('alert-circle') + '<span>' + esc(t.booking.errors.form) + '</span></p>'; hydrateIcons(status); } else { status.innerHTML = ''; } }
  form.addEventListener('input', function (e) {
    var k = e.target.name; status.innerHTML = '';
    if (lastErrors[k]) { delete lastErrors[k]; showErrors(lastErrors); }
  });
  form.addEventListener('submit', function (ev) {
    ev.preventDefault();
    var errs = validate(); showErrors(errs);
    if (Object.keys(errs).length) {
      status.innerHTML = '<p class="alert bad">' + icon('alert-circle') + '<span>' + esc(t.booking.errors.form) + '</span></p>';
      var first = form.querySelector('[aria-invalid="true"]'); if (first) first.focus();
      return;
    }
    var m = t.booking.msg, f = form.elements, dash = '—';
    var svc = f.service.options[f.service.selectedIndex].text;
    var text = [m.greeting, '', m.name + ': ' + f.name.value.trim(), m.phone + ': ' + latin(f.phone.value).trim(), m.service + ': ' + svc,
      m.location + ': ' + f.city.value.trim(), m.date + ': ' + (f.date.value || dash), m.details + ': ' + (f.details.value.trim() || dash)].join('\n');
    var url = waLink(text);
    status.innerHTML = '<div class="alert ok" data-testid="success"><p class="row">' + icon('check-circle') + '<span>' + esc(t.booking.success) + '</span></p><a class="btn btn-wa" href="' + esc(url) + '" target="_blank" rel="noopener noreferrer">' + esc(t.booking.openWa) + '</a></div>';
    hydrateIcons(status);
    var w = window.open(url, '_blank', 'noopener,noreferrer');
    if (!w) window.location.href = url; // popup blocked (in-app browsers)
  });

  /* ---------- Init ---------- */
  hydrateIcons(document);
  setLang(lang, false);
  updateHeader();
  observeReveal();
})();
