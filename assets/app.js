/* Abayati storefront — hash-routed single-page app. */
(function () {
  'use strict';
  var D = window.AB, P = D.products;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var store = {
    get: function (k, d) { try { var v = JSON.parse(localStorage.getItem('ab_' + k)); return v == null ? d : v; } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem('ab_' + k, JSON.stringify(v)); } catch (e) {} }
  };
  var S = {
    lang: store.get('lang', 'ar'), mode: store.get('mode', 'light'),
    cart: store.get('cart', []), saved: store.get('saved', []),
    sort: 'new', sizeF: 'all'
  };
  var T = function (k, vars) { var s = D.t[S.lang][k]; if (s == null) s = k; if (vars) for (var v in vars) s = s.replace('{' + v + '}', vars[v]); return s; };
  var L = function (o) { return o ? (o[S.lang] || o.ar) : ''; };
  var fmt = function (n) { return Number(n).toLocaleString('en-US'); };
  var money = function (n) { return fmt(n) + '<span class="cur">' + T('egp') + '</span>'; };
  var byId = function (id) { return P.filter(function (p) { return p.id === id; })[0]; };
  var bySlug = function (s) { return P.filter(function (p) { return p.slug === s; })[0]; };
  var pct = function (p) { return Math.round((1 - p.price / p.compare) * 100); };
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };

  /* ---------- icons ---------- */
  var I = {
    search: '<path d="M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16Zm10 2-4.35-4.35"/>',
    heart: '<path d="M12 20.5s-7.5-4.6-9.3-9.2C1.4 8 3.6 4.5 7.1 4.5c2 0 3.4 1.1 4.9 2.9 1.5-1.8 2.9-2.9 4.9-2.9 3.5 0 5.7 3.5 4.4 6.8-1.8 4.6-9.3 9.2-9.3 9.2Z"/>',
    bag: '<path d="M5 8h14l-1.2 12.1a1 1 0 0 1-1 .9H7.2a1 1 0 0 1-1-.9L5 8Z"/><path d="M8.5 10V7a3.5 3.5 0 0 1 7 0v3"/>',
    menu: '<path d="M3 7h18M3 12h18M3 17h12"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    minus: '<path d="M5 12h14"/>',
    arrow: '<path d="M5 12h14m-6-6 6 6-6 6"/>',
    left: '<path d="m15 6-6 6 6 6"/>',
    right: '<path d="m9 6 6 6-6 6"/>',
    moon: '<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    truck: '<path d="M2 6h11v10H2zM13 9h4l4 4v3h-8z"/><circle cx="6" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',
    fabric: '<path d="M4 5c3 0 3 2 6 2s3-2 6-2 4 1 4 1v13s-1-1-4-1-3 2-6 2-3-2-6-2V5Z"/><path d="M4 11c3 0 3 2 6 2s3-2 6-2 4 1 4 1"/>',
    cash: '<rect x="2.5" y="6" width="19" height="12" rx="1"/><circle cx="12" cy="12" r="2.6"/><path d="M6 9.5v5M18 9.5v5"/>',
    gem: '<path d="M6 3h12l3 6-9 12L3 9l3-6Z"/><path d="M3 9h18M12 21 8.5 9 12 3l3.5 6L12 21"/>',
    star: '<path d="m12 2.8 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17l-5.6 3 1.1-6.2L3 9.4l6.2-.9L12 2.8Z"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    ig: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".6" fill="currentColor"/>',
    fb: '<path d="M14 21v-8h3l.5-3.5H14V7.6c0-1 .3-1.7 1.8-1.7h1.8V2.8A24 24 0 0 0 15 2.7c-2.6 0-4.4 1.6-4.4 4.5v2.3H7.7V13h2.9v8"/>',
    tt: '<path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5"/><path d="M14 3c.4 2.8 2.2 4.6 5 5"/>',
    wa: '<path d="M4 20l1.2-3.8A8 8 0 1 1 8 19l-4 1Z"/><path d="M9 9.2c.3 2.6 2.4 4.8 5 5.4l1.2-1.2 2 .9-.5 1.6c-4 .3-8.4-4-8.3-8l1.6-.5.9 2-1.2 1.1"/>',
    home: '<path d="M3 11 12 4l9 7"/><path d="M5 9.5V20h14V9.5"/>',
    grid: '<rect x="4" y="4" width="7" height="7"/><rect x="13" y="4" width="7" height="7"/><rect x="4" y="13" width="7" height="7"/><rect x="13" y="13" width="7" height="7"/>'
  };
  var ico = function (n, cls) { return '<svg class="ico ' + (cls || '') + '" viewBox="0 0 24 24" aria-hidden="true">' + I[n] + '</svg>'; };

  /* ---------- state helpers ---------- */
  function cartCount() { return S.cart.reduce(function (a, l) { return a + l.q; }, 0); }
  function cartTotals() {
    var sub = 0, comp = 0;
    S.cart.forEach(function (l) { var p = byId(l.id); if (p) { sub += p.price * l.q; comp += p.compare * l.q; } });
    return { sub: sub, save: comp - sub, total: sub };
  }
  function saveCart() { store.set('cart', S.cart); paintCounts(true); }
  function addToCart(id, size, q) {
    var line = S.cart.filter(function (l) { return l.id === id && l.size === size; })[0];
    if (line) line.q += q; else S.cart.push({ id: id, size: size, q: q });
    saveCart();
  }
  function toggleSave(id) {
    var i = S.saved.indexOf(id);
    if (i > -1) S.saved.splice(i, 1); else S.saved.push(id);
    store.set('saved', S.saved); paintCounts();
    $$('[data-save="' + id + '"]').forEach(function (b) { b.classList.toggle('on', i < 0); b.setAttribute('aria-label', i < 0 ? T('unsave') : T('save')); });
    toast(T(i < 0 ? 'toast_saved' : 'toast_unsaved'), byId(id).images[0]);
    if (location.hash.indexOf('#/saved') === 0) render();
  }
  function paintCounts(bump) {
    var n = cartCount(), s = S.saved.length;
    $$('[data-count=bag]').forEach(function (e) { e.textContent = n; e.classList.toggle('on', n > 0); if (bump && n) { e.classList.remove('bump'); void e.offsetWidth; e.classList.add('bump'); } });
    $$('[data-count=saved]').forEach(function (e) { e.textContent = s; e.classList.toggle('on', s > 0); });
  }

  /* ---------- shell ---------- */
  function shell() {
    var ann = D.t[S.lang].announce, a = '';
    for (var k = 0; k < 4; k++) ann.forEach(function (x) { a += '<span>' + x + '</span>'; });
    $('#app').innerHTML =
      '<div class="ann" role="region" aria-label="announcements"><div class="ann__track">' + a + '</div></div>' +
      '<header class="hdr" id="hdr"><div class="wrap hdr__in">' +
        '<div style="display:flex;align-items:center;gap:6px"><button class="ib hdr__burger" data-act="menu" aria-label="' + T('menu') + '">' + ico('menu') + '</button>' +
        '<nav aria-label="primary"><a href="#/" data-nav="home">' + T('nav_home') + '</a><a href="#/shop" data-nav="shop">' + T('nav_shop') + '</a><a href="#/" data-goto="craft">' + T('nav_craft') + '</a><a href="#/" data-goto="reviews">' + T('nav_reviews') + '</a><a href="#/about" data-nav="about">' + T('nav_about') + '</a></nav></div>' +
        '<a class="hdr__logo" href="#/" aria-label="Abayati"><img src="' + D.IMG.logo + '" alt="عبايتي – Abayati" width="64" height="64"></a>' +
        '<div class="hdr__acts">' +
          '<button class="ib ib--txt hide-m" data-act="lang" aria-label="language">' + T('lang') + '</button>' +
          '<button class="ib hide-m" data-act="mode" aria-label="theme">' + ico(S.mode === 'dark' ? 'sun' : 'moon') + '</button>' +
          '<button class="ib" data-act="search" aria-label="' + T('search') + '">' + ico('search') + '</button>' +
          '<a class="ib hide-m" href="#/saved" aria-label="' + T('saved') + '">' + ico('heart') + '<span class="ib__n" data-count="saved"></span></a>' +
          '<button class="ib" data-act="bag" aria-label="' + T('bag') + '">' + ico('bag') + '<span class="ib__n" data-count="bag"></span></button>' +
        '</div></div></header>' +
      '<main id="view"></main>' +
      footer() +
      '<nav class="tabbar" aria-label="mobile">' +
        '<a href="#/" data-tab="home">' + ico('home') + T('nav_home') + '</a>' +
        '<a href="#/shop" data-tab="shop">' + ico('grid') + T('nav_shop') + '</a>' +
        '<a href="#/saved" data-tab="saved">' + ico('heart') + T('saved') + '<span class="ib__n" data-count="saved"></span></a>' +
        '<button data-act="bag">' + ico('bag') + T('bag') + '<span class="ib__n" data-count="bag"></span></button>' +
      '</nav>' +
      '<div class="scrim" id="scrim"></div>' +
      '<aside class="drawer" id="bag" aria-label="' + T('bag_t') + '" aria-hidden="true"></aside>' +
      '<aside class="drawer drawer--start" id="menu" aria-hidden="true">' +
        '<div class="drawer__hd"><img src="' + D.IMG.logo + '" alt="" width="54" height="54"><button class="ib" data-act="close" aria-label="' + T('close') + '">' + ico('x') + '</button></div>' +
        '<nav class="mnav"><a href="#/">' + T('nav_home') + '</a><a href="#/shop">' + T('nav_shop') + '</a><a href="#/" data-goto="craft">' + T('nav_craft') + '</a><a href="#/" data-goto="reviews">' + T('nav_reviews') + '</a><a href="#/about">' + T('nav_about') + '</a><a href="#/saved">' + T('saved') + '</a></nav>' +
        '<div class="mnav__ft"><button class="btn btn--ghost" data-act="lang" style="flex:1">' + (S.lang === 'ar' ? 'English' : 'العربية') + '</button><button class="btn btn--ghost" data-act="mode" aria-label="theme">' + ico(S.mode === 'dark' ? 'sun' : 'moon') + '</button></div>' +
      '</aside>' +
      '<div class="search" id="search" aria-hidden="true"><div class="search__row">' + ico('search') + '<input id="q" type="search" placeholder="' + T('search_ph') + '" autocomplete="off"><button class="ib" data-act="close" aria-label="' + T('close') + '">' + ico('x') + '</button></div><div class="search__res" id="qres"></div></div>' +
      '<div class="modal" id="modal" role="dialog" aria-modal="true"><div class="modal__box"></div></div>' +
      '<div class="toast" id="toast" role="status"></div>';
    paintCounts();
  }

  function footer() {
    return '<footer class="ftr"><div class="wrap">' +
      '<div class="ftr__top">' +
        '<div><img class="ftr__logo" src="' + D.IMG.logo + '" alt="عبايتي" width="110" height="110"><p class="ftr__tag">' + T('foot_tag') + '</p>' +
          '<div class="ftr__soc"><a href="#" aria-label="Instagram">' + ico('ig') + '</a><a href="#" aria-label="Facebook">' + ico('fb') + '</a><a href="#" aria-label="TikTok">' + ico('tt') + '</a><a href="#" aria-label="WhatsApp">' + ico('wa') + '</a></div></div>' +
        '<div><h4>' + T('foot_shop') + '</h4><ul>' + P.map(function (p) { return '<li><a href="#/p/' + p.slug + '">' + L(p.name) + '</a></li>'; }).join('') + '<li><a href="#/shop">' + T('view_all') + '</a></li></ul></div>' +
        '<div><h4>' + T('foot_help') + '</h4><ul><li><a href="#/about">' + T('foot_ship') + '</a></li><li><a href="#/about">' + T('foot_returns') + '</a></li><li><button data-act="sizeguide">' + T('foot_size') + '</button></li><li><a href="#/about">' + T('foot_contact') + '</a></li></ul></div>' +
        '<div><h4>' + T('nav_about') + '</h4><ul><li><a href="#/about">' + T('about_k') + '</a></li><li><a href="#/saved">' + T('saved') + '</a></li></ul></div>' +
      '</div>' +
      '<div class="ftr__bot"><span>© ' + new Date().getFullYear() + ' Abayati · عبايتي — ' + T('rights') + '</span><span>' + T('trust1') + ' · ' + T('trust3') + '</span></div>' +
      '<div class="ftr__mark" aria-hidden="true">Abayati</div>' +
    '</div></footer>';
  }

  /* ---------- pieces ---------- */
  function card(p, i) {
    var on = S.saved.indexOf(p.id) > -1;
    return '<article class="pc rv" style="transition-delay:' + (i * 90) + 'ms">' +
      '<a href="#/p/' + p.slug + '" class="pc__m" aria-label="' + esc(L(p.name)) + '">' +
        '<span class="pc__badge"><b>−' + pct(p) + '%</b></span>' +
        '<img src="' + p.images[0] + '" alt="' + esc(L(p.name)) + '" loading="lazy" width="900" height="1200">' +
        (p.images[1] ? '<img src="' + p.images[1] + '" alt="" loading="lazy" width="900" height="1200">' : '') +
      '</a>' +
      '<button class="pc__save' + (on ? ' on' : '') + '" data-save="' + p.id + '" aria-label="' + (on ? T('unsave') : T('save')) + '">' + ico('heart') + '</button>' +
      '<div class="pc__quick">' + p.sizes.map(function (s) { return '<button data-quick="' + p.id + '|' + s + '" aria-label="' + T('add') + ' ' + s + '">' + s + '</button>'; }).join('') + '</div>' +
      '<div class="pc__b"><div><a href="#/p/' + p.slug + '" class="pc__n">' + L(p.name) + '</a><div class="pc__t">' + L(p.tag) + '</div></div>' +
        '<div class="price"><b>' + money(p.price) + '</b><s>' + money(p.compare) + '</s></div></div>' +
    '</article>';
  }
  function countdown(cls) {
    return '<div class="cd ' + (cls || '') + '" data-cd>' +
      ['d', 'h', 'm', 's'].map(function (u, i) { return (i ? '<span class="cd__sep">:</span>' : '') + '<div class="cd__u"><b data-u="' + u + '">00</b><small>' + T(u) + '</small></div>'; }).join('') + '</div>';
  }
  function stars(n) { var s = ''; for (var i = 0; i < (n || 5); i++) s += ico('star'); return '<span class="rev__stars">' + s + '</span>'; }
  function splitWords(txt) { return txt.split(' ').map(function (w, i) { return '<span class="w"><span style="--i:' + i + '">' + w + '</span></span>'; }).join(' '); }

  /* ---------- views ---------- */
  var V = {};
  V.home = function () {
    document.body.classList.add('has-hero');
    return '' +
    '<section class="hero">' +
      '<div class="hero__media"><img src="' + D.IMG.hero + '" alt="' + esc(L(P[0].name)) + '" fetchpriority="high"></div>' +
      '<div class="wrap hero__in">' +
        '<span class="kicker hero__k rv" style="--d:0">' + T('hero_kicker') + '</span>' +
        '<h1 class="disp split">' + splitWords(T('hero_t1')) + '<em>' + splitWords(T('hero_t2')) + '</em></h1>' +
        '<p class="hero__p rv" style="--d:3">' + T('hero_p') + '</p>' +
        '<div class="hero__cta rv" style="--d:4"><a class="btn btn--light" href="#/shop">' + T('hero_cta') + ico('arrow', 'flip') + '</a><a class="btn btn--line" href="#/" data-goto="craft">' + T('hero_cta2') + '</a></div>' +
      '</div>' +
      '<div class="hero__side" aria-hidden="true"><span>' + T('scroll') + '</span><i></i></div>' +
    '</section>' +
    '<section class="trust"><div class="wrap trust__in">' +
      [['truck', 'trust1', 'trust1b'], ['fabric', 'trust2', 'trust2b'], ['cash', 'trust3', 'trust3b'], ['gem', 'trust4', 'trust4b']].map(function (x) {
        return '<div class="trust__i rv">' + ico(x[0]) + '<div><b>' + T(x[1]) + '</b><small>' + T(x[2]) + '</small></div></div>';
      }).join('') +
    '</div></section>' +
    '<section class="sec" id="new"><div class="wrap">' +
      '<div class="sec__hd"><div><span class="kicker rv">' + T('new_k') + '</span><h2 class="disp h2 rv">' + T('new_t') + '</h2></div><a class="link rv" href="#/shop">' + T('view_all') + ico('arrow', 'flip') + '</a></div>' +
      '<div class="grid">' + P.map(card).join('') + '</div>' +
    '</div></section>' +
    (D.saleEnds > Date.now() ? '<section class="sale"><div class="wrap sale__in">' +
      '<div class="rv"><span class="kicker">' + T('sale_k') + '</span><h3 class="disp">' + T('sale_t') + '</h3></div>' +
      '<div class="rv">' + countdown() + '</div>' +
      '<a class="btn btn--light rv" href="#/shop">' + T('hero_cta') + ico('arrow', 'flip') + '</a>' +
    '</div></section>' : '') +
    '<section class="sec" id="craft"><div class="wrap ed">' +
      '<div class="ed__wrap rv"><div class="ed__m"><img data-par=".08" src="' + D.IMG.embroidery + '" alt="' + T('craft_k') + '" loading="lazy"></div><div class="ed__m2"><img src="' + D.IMG.sleeve + '" alt="" loading="lazy"></div></div>' +
      '<div><span class="kicker rv">' + T('craft_k') + '</span><h2 class="disp h2 rv" style="margin-top:14px">' + T('craft_t') + '</h2><p class="lead rv">' + T('craft_p') + '</p>' +
        '<dl class="specs rv">' + D.specs.map(function (s) { return '<div><dt>' + L(s.k) + '</dt><dd>' + L(s.v) + '</dd></div>'; }).join('') + '</dl>' +
        '<a class="btn rv" href="#/p/' + P[0].slug + '">' + L(P[0].name) + ico('arrow', 'flip') + '</a></div>' +
    '</div></section>' +
    '<section class="bleed"><img data-par=".12" src="' + D.IMG.noirLife + '" alt="' + esc(L(P[1].name)) + '" loading="lazy"><div class="bleed__in">' +
      '<span class="kicker rv" style="color:#E0C38C">' + L(P[1].tag) + '</span><h2 class="disp rv" style="margin-top:14px">' + L(P[1].name) + '</h2><p class="rv">' + L(P[1].short) + '</p>' +
      '<div class="rv"><a class="btn btn--light" href="#/p/' + P[1].slug + '">' + T('buy') + ' — ' + fmt(P[1].price) + ' ' + T('egp') + '</a></div>' +
    '</div></section>' +
    '<section class="sec" id="reviews"><div class="wrap">' +
      '<div class="sec__hd"><div><span class="kicker rv">' + T('ugc_k') + '</span><h2 class="disp h2 rv">' + T('reviews_t') + '</h2></div></div>' +
      '<div class="ugc">' +
        '<figure class="rv"><img src="' + D.IMG.ugc1 + '" alt="" loading="lazy"><figcaption>' + T('ugc_t') + '</figcaption></figure>' +
        '<figure class="rv" style="transition-delay:90ms"><img src="' + D.IMG.ugc2 + '" alt="" loading="lazy"><figcaption>' + T('ugc_t') + '</figcaption></figure>' +
        '<div class="rev rv" style="transition-delay:180ms">' + stars() + '<p class="rev__q" id="revq"></p><div class="rev__f"><span class="rev__n" id="revn"></span><div class="rev__nav"><button data-rev="-1" aria-label="prev">' + ico('right', 'flip') + '</button><button data-rev="1" aria-label="next">' + ico('left', 'flip') + '</button></div></div></div>' +
      '</div>' +
    '</div></section>' +
    club();
  };

  function club() {
    return '<section class="club"><div class="wrap club__in"><div class="rv"><h3 class="disp">' + T('club_t') + '</h3><p>' + T('club_p') + '</p></div>' +
      '<form class="rv" data-form="club" novalidate><div class="field-row"><input name="c" placeholder="' + T('club_ph') + '" aria-label="' + T('club_ph') + '" required><button type="submit">' + T('club_btn') + ico('arrow', 'flip') + '</button></div><p class="club__ok" aria-live="polite"></p></form></div></section>';
  }

  V.shop = function () {
    var list = P.filter(function (p) { return S.sizeF === 'all' || p.sizes.indexOf(S.sizeF) > -1; }).slice();
    if (S.sort === 'low') list.sort(function (a, b) { return a.price - b.price; });
    if (S.sort === 'high') list.sort(function (a, b) { return b.price - a.price; });
    return '<section class="ph"><div class="wrap"><div class="crumbs"><a href="#/">' + T('nav_home') + '</a><span>/</span><span>' + T('nav_shop') + '</span></div><h1 class="disp rv">' + T('shop_t') + '</h1><p class="lead rv">' + T('shop_p') + '</p></div></section>' +
      '<div class="wrap"><div class="bar"><div class="chips"><span>' + T('size_f') + '</span>' +
        ['all', 'M', 'L', 'XL'].map(function (s) { return '<button class="chip' + (S.sizeF === s ? ' on' : '') + '" data-sizef="' + s + '">' + (s === 'all' ? T('all') : s) + '</button>'; }).join('') +
      '</div><div class="chips"><span class="count">' + list.length + ' ' + T('items') + '</span><select class="sel" data-sort aria-label="' + T('sort') + '">' +
        [['new', 'sort_new'], ['low', 'sort_low'], ['high', 'sort_high']].map(function (o) { return '<option value="' + o[0] + '"' + (S.sort === o[0] ? ' selected' : '') + '>' + T(o[1]) + '</option>'; }).join('') +
      '</select></div></div>' +
      '<div class="grid" style="padding-bottom:clamp(64px,8vw,120px)">' + list.map(card).join('') + '</div></div>' + club();
  };

  V.product = function (slug) {
    var p = bySlug(slug); if (!p) return V.notfound();
    var on = S.saved.indexOf(p.id) > -1, rel = P.filter(function (x) { return x.id !== p.id; });
    var avg = p.ratings.reduce(function (a, b) { return a + b; }, 0) / p.ratings.length;
    return '<div class="wrap"><div class="crumbs" style="padding-top:22px"><a href="#/">' + T('nav_home') + '</a><span>/</span><a href="#/shop">' + T('nav_shop') + '</a><span>/</span><span>' + L(p.name) + '</span></div>' +
      '<div class="pd">' +
        '<div class="gal"><div class="gal__th">' + p.images.map(function (src, i) { return '<button class="' + (i ? '' : 'on') + '" data-th="' + i + '" aria-label="image ' + (i + 1) + '"><img src="' + src + '" alt="" loading="lazy"></button>'; }).join('') + '</div>' +
          '<div><div class="gal__main" id="gm">' + p.images.map(function (src, i) { return '<img src="' + src + '" alt="' + esc(L(p.name)) + '" style="opacity:' + (i ? 0 : 1) + '"' + (i ? ' loading="lazy"' : '') + '>'; }).join('') + '</div>' +
          '<div class="gal__dots">' + p.images.map(function (s, i) { return '<i class="' + (i ? '' : 'on') + '"></i>'; }).join('') + '</div></div></div>' +
        '<div class="info">' +
          '<span class="kicker">' + L(p.tag) + '</span>' +
          '<h1 class="disp">' + L(p.name) + '</h1>' +
          '<a class="info__rate" href="#" data-goto="prev">' + stars() + '<span>' + avg.toFixed(1) + ' · ' + T('reviews_n', { n: p.ratings.length }) + '</span></a>' +
          '<div class="info__price"><b>' + money(p.price) + '</b><s>' + money(p.compare) + '</s><em>−' + pct(p) + '%</em></div>' +
          '<p class="info__short">' + L(p.short) + '</p>' +
          '<div class="opt" id="opt"><div class="opt__hd"><b id="sizeLbl">' + T('choose_size') + '</b><button data-act="sizeguide">' + T('size_guide') + '</button></div>' +
            '<div class="sizes" role="radiogroup" aria-label="' + T('choose_size') + '">' + p.sizes.map(function (s) { return '<button class="size" role="radio" aria-checked="false" data-size="' + s + '">' + s + '</button>'; }).join('') + '</div></div>' +
          '<div class="buy"><div class="qty"><button data-q="-1" aria-label="-">' + ico('minus') + '</button><span id="qn">1</span><button data-q="1" aria-label="+">' + ico('plus') + '</button></div>' +
            '<button class="btn" data-add="' + p.id + '">' + ico('bag') + T('add') + '</button>' +
            '<button class="save-btn' + (on ? ' on' : '') + '" data-save="' + p.id + '" aria-label="' + (on ? T('unsave') : T('save')) + '">' + ico('heart') + '</button></div>' +
          '<button class="btn btn--ghost btn--block" data-buynow="' + p.id + '">' + T('buy') + '</button>' +
          (D.saleEnds > Date.now() ? '<div class="mini-cd"><span>' + T('sale_k') + ' · ' + T('sale_t') + '</span>' + countdown() + '</div>' : '') +
          '<div class="perks"><div>' + ico('truck') + T('trust1') + ' — ' + T('trust1b') + '</div><div>' + ico('cash') + T('trust3') + '</div></div>' +
          '<div class="acc">' +
            '<details open><summary>' + T('acc_details') + ico('plus') + '</summary><div class="acc__b">' + L(p.story) + '<dl>' + D.specs.map(function (s) { return '<dt>' + L(s.k) + '</dt><dd>' + L(s.v) + '</dd>'; }).join('') + '</dl></div></details>' +
            '<details><summary>' + T('acc_ship') + ico('plus') + '</summary><div class="acc__b">' + T('ship_txt') + '</div></details>' +
            '<details><summary>' + T('acc_care') + ico('plus') + '</summary><div class="acc__b">' + T('care_txt') + '</div></details>' +
            '<details id="prev"><summary>' + T('reviews_h') + ' (' + p.ratings.length + ')' + ico('plus') + '</summary><div class="acc__b prv">' + p.reviews.map(function (r) { return '<div class="prv__i">' + stars(r.r) + '<b>' + esc(r.n) + '</b>' + (r.c ? '<p>' + esc(r.c) + '</p>' : '') + '</div>'; }).join('') + '</div></details>' +
          '</div>' +
        '</div>' +
      '</div>' +
      (rel.length ? '<section style="padding-bottom:clamp(64px,8vw,120px)"><div class="sec__hd"><h2 class="disp h2" style="font-size:clamp(30px,3.4vw,48px)">' + T('related') + '</h2></div><div class="grid grid--3">' + rel.map(card).join('') + '</div></section>' : '') +
    '</div>' +
    '<div class="stickybuy" id="sb"><img src="' + p.images[0] + '" alt=""><div>' + L(p.name) + '<b>' + money(p.price) + '</b></div><button class="btn" data-sbadd="1">' + T('add') + '</button></div>';
  };

  V.saved = function () {
    var list = S.saved.map(byId).filter(Boolean);
    return '<section class="ph"><div class="wrap"><h1 class="disp">' + T('saved_t') + '</h1></div></section><div class="wrap" style="padding-block:40px clamp(64px,8vw,120px)">' +
      (list.length ? '<div class="grid grid--3">' + list.map(card).join('') + '</div>' : '<div class="empty">' + ico('heart') + '<h4>' + T('saved_empty') + '</h4><p><a class="link" href="#/shop">' + T('hero_cta') + '</a></p></div>') + '</div>';
  };

  V.about = function () {
    return '<div class="wrap ab"><div><span class="kicker rv">' + T('about_k') + '</span><h1 class="disp h2 rv" style="margin:14px 0 22px">' + T('about_t') + '</h1><p class="rv">' + T('about_p1') + '</p><p class="rv">' + T('about_p2') + '</p>' +
      '<dl class="specs rv" style="margin-top:30px">' + D.specs.map(function (s) { return '<div><dt>' + L(s.k) + '</dt><dd>' + L(s.v) + '</dd></div>'; }).join('') + '</dl><a class="btn rv" href="#/shop">' + T('hero_cta') + '</a></div>' +
      '<img class="rv" src="' + D.IMG.layanStudio + '" alt="" loading="lazy"></div>' + club();
  };

  V.checkout = function () {
    if (!S.cart.length) { location.hash = '#/shop'; return ''; }
    var t = cartTotals();
    return '<section class="ph"><div class="wrap"><div class="crumbs"><a href="#/">' + T('nav_home') + '</a><span>/</span><span>' + T('co_t') + '</span></div><h1 class="disp">' + T('co_t') + '</h1></div></section>' +
      '<div class="wrap co"><form data-form="co" novalidate>' +
        '<fieldset><h2>' + T('co_contact') + '</h2>' +
          fld('name', T('co_name'), 'text', 'name', true) +
          '<div class="f2">' + fld('phone', T('co_phone'), 'tel', 'tel', true) + fld('phone2', T('co_phone2'), 'tel', 'tel', false) + '</div></fieldset>' +
        '<fieldset><h2>' + T('co_address') + '</h2>' +
          '<div class="f2"><div class="fld"><select name="gov" id="f-gov" required><option value=""></option>' + D.governorates.map(function (g) { return '<option>' + g + '</option>'; }).join('') + '</select><label for="f-gov">' + T('co_gov') + ' *</label></div>' + fld('area', T('co_area'), 'text', 'address-level2', true) + '</div>' +
          fld('street', T('co_street'), 'text', 'street-address', true) +
          '<div class="fld"><textarea name="notes" id="f-notes" placeholder=" "></textarea><label for="f-notes">' + T('co_notes') + '</label></div></fieldset>' +
        '<fieldset><h2>' + T('co_pay') + '</h2><div class="pay"><i></i><div>' + T('co_cod') + '<small>' + T('trust3b') + '</small></div></div></fieldset>' +
        '<p class="co__err" id="coerr" aria-live="polite"></p>' +
        '<button class="btn btn--block" type="submit">' + T('co_place') + ' — ' + fmt(t.total) + ' ' + T('egp') + '</button>' +
      '</form>' +
      '<aside class="co__sum"><h2 style="font-size:24px">' + T('co_summary') + '</h2>' + lines(false) + '<div class="sum" style="margin-top:18px">' + sumRows(t) + '</div></aside></div>';
  };
  function fld(n, label, type, ac, req) {
    return '<div class="fld"><input id="f-' + n + '" name="' + n + '" type="' + type + '" autocomplete="' + ac + '" placeholder=" "' + (req ? ' required' : '') + (type === 'tel' ? ' inputmode="tel" dir="ltr"' : '') + '><label for="f-' + n + '">' + label + (req ? ' *' : '') + '</label></div>';
  }

  V.thanks = function (id) {
    return '<div class="wrap ty"><div class="ty__ring">' + ico('check') + '</div><h1 class="disp">' + T('ty_t') + '</h1><p>' + T('ty_p', { id: '#' + esc(id || '') }) + '</p><a class="btn" href="#/">' + T('ty_btn') + '</a></div>';
  };
  V.notfound = function () { return '<div class="wrap ty"><h1 class="disp">404</h1><p></p><a class="btn" href="#/">' + T('ty_btn') + '</a></div>'; };

  /* ---------- bag ---------- */
  function lines(editable) {
    return S.cart.map(function (l, i) {
      var p = byId(l.id); if (!p) return '';
      return '<div class="li"><img src="' + p.images[0] + '" alt="">' +
        '<div><div class="li__t"><div><div class="li__n">' + L(p.name) + '</div><div class="li__m">' + T('size_f') + ': ' + l.size + (editable ? '' : ' · ×' + l.q) + '</div></div><div class="price"><b>' + money(p.price * l.q) + '</b></div></div>' +
        (editable ? '<div class="li__a"><div class="qty"><button data-lq="' + i + '|-1" aria-label="-">' + ico('minus') + '</button><span>' + l.q + '</span><button data-lq="' + i + '|1" aria-label="+">' + ico('plus') + '</button></div><button class="li__rm" data-lrm="' + i + '">' + T('remove') + '</button></div>' : '') +
        '</div></div>';
    }).join('');
  }
  function sumRows(t) {
    return '<div><span>' + T('subtotal') + '</span><span>' + money(t.sub) + '</span></div>' +
      '<div><span>' + T('shipping') + '</span><span>' + T('free') + '</span></div>' +
      (t.save > 0 ? '<div class="save"><span>' + T('you_save') + '</span><span>' + money(t.save) + '</span></div>' : '') +
      '<div class="tot"><span>' + T('total') + '</span><span>' + money(t.total) + '</span></div>';
  }
  function paintBag() {
    var el = $('#bag'), n = cartCount(), t = cartTotals();
    el.innerHTML = '<div class="drawer__hd"><h3>' + T('bag_t') + '<sup>' + n + '</sup></h3><button class="ib" data-act="close" aria-label="' + T('close') + '">' + ico('x') + '</button></div>' +
      (n ? '<div class="drawer__bd"><div class="ship-note">' + ico('truck') + T('trust1') + ' — ' + T('trust1b') + '</div>' + lines(true) + '</div>' +
        '<div class="drawer__ft"><div class="sum">' + sumRows(t) + '</div><a class="btn btn--block" href="#/checkout" data-act="close">' + T('checkout') + ico('arrow', 'flip') + '</a></div>'
      : '<div class="drawer__bd"><div class="empty">' + ico('bag') + '<h4>' + T('bag_empty') + '</h4><p>' + T('bag_empty_p') + '</p><a class="btn" href="#/shop" data-act="close" style="margin-top:14px">' + T('hero_cta') + '</a></div></div>');
  }

  /* ---------- overlays ---------- */
  var openEl = null;
  function open(id) {
    close(true);
    var el = $('#' + id); if (!el) return;
    if (id === 'bag') paintBag();
    el.classList.add('on'); el.setAttribute('aria-hidden', 'false'); openEl = el;
    $('#scrim').classList.add('on'); document.body.style.overflow = 'hidden';
    if (id === 'search') setTimeout(function () { $('#q').focus(); }, 300);
  }
  function close(silent) {
    $$('.drawer.on,.search.on,.modal.on').forEach(function (e) { e.classList.remove('on'); e.setAttribute('aria-hidden', 'true'); });
    if (!silent || openEl) { $('#scrim') && $('#scrim').classList.remove('on'); document.body.style.overflow = ''; }
    openEl = null;
  }
  function modal(html) {
    var m = $('#modal'); $('.modal__box', m).innerHTML = '<button class="ib modal__x" data-act="close" aria-label="' + T('close') + '">' + ico('x') + '</button>' + html;
    close(true); m.classList.add('on'); $('#scrim').classList.add('on'); document.body.style.overflow = 'hidden'; openEl = m;
  }
  function sizeGuide() {
    modal('<h3>' + T('sg_t') + '</h3><table class="tbl"><thead><tr><th>' + T('sg_size') + '</th><th>' + T('sg_height') + ' (cm)</th><th>' + T('sg_len') + ' (cm)</th></tr></thead><tbody>' +
      D.sizeGuide.map(function (r) { return '<tr><td>' + r.s + '</td><td>' + r.h + '</td><td>' + r.l + '</td></tr>'; }).join('') + '</tbody></table><p class="note">' + T('sg_note') + '</p>');
  }
  var toastT;
  function toast(msg, img, link) {
    var el = $('#toast');
    el.innerHTML = (img ? '<img src="' + img + '" alt="">' : '') + '<span>' + msg + '</span>' + (link ? '<a href="#" data-act="bag">' + T('bag') + '</a>' : '');
    el.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(function () { el.classList.remove('on'); }, 2800);
  }

  /* ---------- router ---------- */
  var timers = [], revI = 0;
  function render() {
    timers.forEach(clearInterval); timers = [];
    document.body.classList.remove('has-hero');
    var h = location.hash.replace(/^#\/?/, ''), parts = h.split('/'), html, name = parts[0] || 'home';
    if (name === 'home') html = V.home();
    else if (name === 'shop') html = V.shop();
    else if (name === 'p') html = V.product(parts[1]);
    else if (name === 'saved') html = V.saved();
    else if (name === 'about') html = V.about();
    else if (name === 'checkout') html = V.checkout();
    else if (name === 'thanks') html = V.thanks(parts[1]);
    else html = V.notfound();
    var v = $('#view'); v.style.animation = 'none'; void v.offsetWidth; v.style.animation = '';
    v.innerHTML = html;
    $$('[data-nav]').forEach(function (a) { a.classList.toggle('on', a.dataset.nav === name); });
    $$('[data-tab]').forEach(function (a) { a.classList.toggle('on', a.dataset.tab === name); });
    var p = name === 'p' ? bySlug(parts[1]) : null;
    document.title = p ? L(p.name) + ' | عبايتي Abayati' : (name === 'home' ? 'عبايتي | Abayati — ' + T('hero_t1') + ' ' + T('hero_t2') : T('nav_' + name) !== 'nav_' + name ? T('nav_' + name) + ' | عبايتي Abayati' : 'عبايتي | Abayati');
    afterRender(name);
  }
  function afterRender(name) {
    observe();
    $$('[data-cd]').length && tick() && timers.push(setInterval(tick, 1000));
    if (name === 'home') { rev(0); timers.push(setInterval(function () { rev(1); }, 7000)); requestAnimationFrame(function () { $$('.hero .split, .hero .rv').forEach(function (e) { e.classList.add('in'); }); }); }
    if (name === 'p') productInit();
    onScroll();
    if (!pendingGoto) window.scrollTo(0, 0);
    else { var g = document.getElementById(pendingGoto); pendingGoto = null; if (g) setTimeout(function () { g.scrollIntoView({ behavior: 'smooth' }); }, 60); }
  }

  /* ---------- behaviours ---------- */
  var io;
  function observe() {
    if (io) io.disconnect();
    io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); var w = $('[data-w]', e.target); if (w) w.style.width = w.dataset.w + '%'; } }); }, { rootMargin: '0px 0px -8% 0px' });
    $$('#view .rv:not(.in)').forEach(function (e) { io.observe(e); });
  }
  function tick() {
    var ms = Math.max(0, D.saleEnds - Date.now()), u = { d: Math.floor(ms / 864e5), h: Math.floor(ms / 36e5) % 24, m: Math.floor(ms / 6e4) % 60, s: Math.floor(ms / 1e3) % 60 };
    $$('[data-cd] [data-u]').forEach(function (b) { var v = String(u[b.dataset.u]).padStart(2, '0'); if (b.textContent !== v) b.textContent = v; });
    return true;
  }
  function rev(step) {
    var q = $('#revq'), n = $('#revn'); if (!q) return;
    revI = (revI + step + D.reviews.length) % D.reviews.length;
    var r = D.reviews[revI];
    if (!step) { q.textContent = '“' + L(r.q) + '”'; n.textContent = L(r.n); return; }
    q.classList.add('out');
    setTimeout(function () { q.textContent = '“' + L(r.q) + '”'; n.textContent = L(r.n); q.classList.remove('out'); }, 450);
  }
  var pd = { size: null, q: 1, img: 0 };
  function productInit() {
    pd = { size: null, q: 1, img: 0 };
    var gm = $('#gm');
    if (gm) {
      gm.addEventListener('mousemove', function (e) { if (!gm.classList.contains('zoom')) return; var r = gm.getBoundingClientRect(); $$('img', gm)[pd.img].style.transformOrigin = ((e.clientX - r.left) / r.width * 100) + '% ' + ((e.clientY - r.top) / r.height * 100) + '%'; });
      gm.addEventListener('click', function () { if (window.innerWidth > 700) gm.classList.toggle('zoom'); });
      gm.addEventListener('mouseleave', function () { gm.classList.remove('zoom'); });
      gm.addEventListener('scroll', function () { var i = Math.round(Math.abs(gm.scrollLeft) / gm.clientWidth); $$('.gal__dots i').forEach(function (d, k) { d.classList.toggle('on', k === i); }); }, { passive: true });
    }
  }
  function showImg(i) {
    pd.img = i;
    $$('#gm img').forEach(function (im, k) { im.style.opacity = k === i ? 1 : 0; });
    $$('[data-th]').forEach(function (b, k) { b.classList.toggle('on', k === i); });
  }
  function needSize() {
    var o = $('#opt'); o.classList.remove('err'); void o.offsetWidth; o.classList.add('err');
    o.scrollIntoView({ behavior: 'smooth', block: 'center' });
    return false;
  }

  var lastY = 0, ticking = false, pendingGoto = null;
  function onScroll() {
    var y = window.scrollY, h = $('#hdr'); if (!h) return;
    var hero = document.body.classList.contains('has-hero'), heroH = hero ? window.innerHeight * .82 : 0;
    h.classList.toggle('solid', !hero || y > heroH - 80);
    h.classList.toggle('over', hero && y <= heroH - 80);
    h.classList.toggle('hide', y > 400 && y > lastY + 4 && !openEl);
    if (y < lastY - 4) h.classList.remove('hide');
    lastY = y;
    var sb = $('#sb'), add = $('[data-add]'); if (sb && add) sb.classList.toggle('on', add.getBoundingClientRect().bottom < 0);
    $$('[data-par]').forEach(function (im) { var r = im.parentNode.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return; var k = parseFloat(im.dataset.par); im.style.transform = 'translate3d(0,' + ((r.top + r.height / 2 - innerHeight / 2) * -k).toFixed(1) + 'px,0) scale(1.12)'; });
    ticking = false;
  }

  /* ---------- events ---------- */
  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-act],[data-save],[data-quick],[data-add],[data-buynow],[data-size],[data-q],[data-th],[data-lq],[data-lrm],[data-sizef],[data-rev],[data-goto],[data-sbadd]');
    if (!t) { if (e.target.id === 'scrim' || e.target.id === 'modal') close(); return; }
    var d = t.dataset;
    if (d.goto === 'prev') { e.preventDefault(); var pv = $('#prev'); pv.open = true; pv.scrollIntoView({ behavior: 'smooth', block: 'center' }); return; }
    if (d.goto) { e.preventDefault(); close(); if (location.hash === '' || location.hash === '#/') { var g = document.getElementById(d.goto); g && g.scrollIntoView({ behavior: 'smooth' }); } else { pendingGoto = d.goto; location.hash = '#/'; } return; }
    if (d.act) {
      var a = d.act;
      if (a === 'close') { close(); return; }
      e.preventDefault();
      if (a === 'menu' || a === 'search' || a === 'bag') open(a);
      if (a === 'sizeguide') sizeGuide();
      if (a === 'lang') { S.lang = S.lang === 'ar' ? 'en' : 'ar'; store.set('lang', S.lang); document.documentElement.lang = S.lang; document.documentElement.dir = S.lang === 'ar' ? 'rtl' : 'ltr'; close(); shell(); render(); }
      if (a === 'mode') { S.mode = S.mode === 'dark' ? 'light' : 'dark'; store.set('mode', S.mode); document.documentElement.dataset.mode = S.mode; $('meta[name=theme-color]').content = S.mode === 'dark' ? '#12100D' : '#F5F0E8'; $$('[data-act=mode]').forEach(function (b) { b.innerHTML = ico(S.mode === 'dark' ? 'sun' : 'moon'); }); }
      return;
    }
    if (d.save) { e.preventDefault(); toggleSave(d.save); return; }
    if (d.quick) { var qq = d.quick.split('|'); addToCart(qq[0], qq[1], 1); toast(T('added') + ' · ' + qq[1], byId(qq[0]).images[0], true); return; }
    if (d.size) { pd.size = d.size; $$('[data-size]').forEach(function (b) { b.classList.toggle('on', b === t); b.setAttribute('aria-checked', b === t); }); $('#sizeLbl').textContent = T('size_f') + ': ' + d.size; $('#opt').classList.remove('err'); return; }
    if (d.q) { pd.q = Math.max(1, Math.min(10, pd.q + +d.q)); $('#qn').textContent = pd.q; return; }
    if (d.th) { showImg(+d.th); return; }
    if (d.add || d.sbadd) { var id = d.add || $('[data-add]').dataset.add; if (!pd.size) return needSize(); addToCart(id, pd.size, pd.q); toast(T('added') + ' · ' + pd.size, byId(id).images[0], true); return; }
    if (d.buynow) { if (!pd.size) return needSize(); addToCart(d.buynow, pd.size, pd.q); location.hash = '#/checkout'; return; }
    if (d.lq) { var lq = d.lq.split('|'), l = S.cart[+lq[0]]; l.q = Math.max(1, Math.min(10, l.q + +lq[1])); saveCart(); paintBag(); return; }
    if (d.lrm) { S.cart.splice(+d.lrm, 1); saveCart(); paintBag(); return; }
    if (d.sizef) { S.sizeF = d.sizef; render(); return; }
    if (d.rev) { rev(+d.rev); return; }
  });
  document.addEventListener('change', function (e) { if (e.target.matches('[data-sort]')) { S.sort = e.target.value; render(); } });
  document.addEventListener('input', function (e) {
    if (e.target.id === 'q') {
      var q = e.target.value.trim().toLowerCase(), box = $('#qres');
      if (!q) { box.innerHTML = ''; return; }
      var res = P.filter(function (p) { return (p.name.ar + ' ' + p.name.en + ' ' + p.tag.ar + ' ' + p.tag.en + ' عباية abaya').toLowerCase().indexOf(q) > -1; });
      box.innerHTML = res.length ? res.map(function (p) { return '<a href="#/p/' + p.slug + '" data-act="close"><img src="' + p.images[0] + '" alt=""><div><b>' + L(p.name) + '</b><span class="price" style="flex-direction:row;gap:8px"><b>' + money(p.price) + '</b><s>' + money(p.compare) + '</s></span></div></a>'; }).join('') : '<p class="note">' + T('search_none') + '</p>';
    }
    var f = e.target.closest('.fld'); if (f) f.classList.remove('bad');
  });
  document.addEventListener('submit', function (e) {
    var f = e.target; e.preventDefault();
    if (f.dataset.form === 'club') { var v = f.c.value.trim(); if (!v) { f.c.focus(); return; } $('.club__ok', f).textContent = T('club_ok'); f.reset(); }
    if (f.dataset.form === 'co') {
      var ok = true, err = $('#coerr');
      $$('[required]', f).forEach(function (i) { var bad = !i.value.trim(); i.closest('.fld').classList.toggle('bad', bad); if (bad) ok = false; });
      if (!ok) { err.textContent = T('co_err'); $('.fld.bad input, .fld.bad select', f).focus(); return; }
      var ph = f.phone.value.replace(/[\s-]/g, '').replace(/^\+?20/, '0');
      if (!/^01[0125]\d{8}$/.test(ph)) { f.phone.closest('.fld').classList.add('bad'); err.textContent = T('co_phone_err'); f.phone.focus(); return; }
      var id = 'AB' + Date.now().toString().slice(-6);
      var order = { id: id, at: new Date().toISOString(), items: S.cart, totals: cartTotals(), name: f.name.value, phone: ph, phone2: f.phone2.value, gov: f.gov.value, area: f.area.value, street: f.street.value, notes: f.notes.value, pay: 'COD' };
      var orders = store.get('orders', []); orders.push(order); store.set('orders', orders);
      /* TODO(integration): send `order` to EasyOrders / the store backend here. */
      S.cart = []; saveCart();
      location.hash = '#/thanks/' + id;
    }
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); if (e.key === '/' && !/input|textarea|select/i.test(document.activeElement.tagName)) { e.preventDefault(); open('search'); } });
  window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  window.addEventListener('hashchange', function () { close(); render(); });

  /* ---------- boot ---------- */
  document.documentElement.lang = S.lang; document.documentElement.dir = S.lang === 'ar' ? 'rtl' : 'ltr'; document.documentElement.dataset.mode = S.mode;
  shell(); render();
  var done = function () { document.body.classList.add('loaded'); };
  if (document.readyState === 'complete') setTimeout(done, 900); else window.addEventListener('load', function () { setTimeout(done, 500); });
  setTimeout(done, 3500);
})();
