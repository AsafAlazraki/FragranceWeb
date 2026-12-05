/* GSCENTO store preview.
   Static front end with hash routes (#home, #shop, #product-og, #story) so it runs on any static host.
   PRODUCTS is shaped like Shopify data (handle, title, vendor line, variants) ready to swap for the Storefront API.
   Only facts supplied by the client are used. Prices, scent notes and pack contents are left open on purpose. */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  var PRODUCTS = [
    { h: 'og', type: 'scent', title: 'OG', by: 'Kodi Nikorima', img: 'img/og.jpg', accent: '#86661f',
      gallery: ['img/og.jpg', 'img/box.jpg', 'img/campaign.jpg'], sizes: ['10 ml', '50 ml'] },
    { h: 'prosper', type: 'scent', title: 'Prosper', by: 'Isaiya Katoa', img: 'img/prosper.jpg', accent: '#0f7a43',
      gallery: ['img/prosper.jpg'], sizes: ['10 ml', '50 ml'] },
    { h: 'daily-set', type: 'pack', soon: true, title: 'A Scent for Each Day', sub: 'The player fragrances together, in 10 ml or 50 ml bottles.' },
    { h: 'pack-small', type: 'pack', soon: true, title: 'Toiletry Pack', size: 'Small', sub: 'GSCENTO essentials, packed to travel.' },
    { h: 'pack-medium', type: 'pack', soon: true, title: 'Toiletry Pack', size: 'Medium', sub: 'GSCENTO essentials, packed to travel.' },
    { h: 'pack-large', type: 'pack', soon: true, title: 'Toiletry Pack', size: 'Large', sub: 'GSCENTO essentials, packed to travel.' },
    { h: 'body-wash', type: 'range', soon: true, title: 'Body Wash', sub: 'Part of the future range.' },
    { h: 'car-freshener', type: 'range', soon: true, title: 'Car Air Freshener', sub: 'Part of the future range.' },
    { h: 'merch', type: 'range', soon: true, title: 'Merch', sub: 'Part of the future range.', img: 'img/merch.jpg' }
  ];
  var by = function (h) { return PRODUCTS.filter(function (p) { return p.h === h; })[0]; };
  var scents = PRODUCTS.filter(function (p) { return p.type === 'scent'; });

  var I = {
    menu: '<path d="M3.5 7.5h17M3.5 12h17M3.5 16.5h17"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>',
    bag: '<path d="M5.5 8.5h13l1 11.5h-15z"/><path d="M9 8.5V7a3 3 0 0 1 6 0v1.5"/>',
    arrow: '<path d="M4 12h15M13.5 6.5 19 12l-5.5 5.5"/>',
    plus: '<path d="M12 5.5v13M5.5 12h13"/>',
    minus: '<path d="M5.5 12h13"/>',
    chevron: '<path d="m6.5 9.5 5.5 5.5 5.5-5.5"/>',
    truck: '<path d="M2.5 6.5h11v10h-11zM13.5 10h4.2l3.3 3.2v3.3h-7.5"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',
    pin: '<path d="M12 21c4.5-4.6 6.5-8 6.5-11a6.5 6.5 0 0 0-13 0c0 3 2 6.4 6.5 11z"/><circle cx="12" cy="10" r="2.3"/>',
    diamond: '<path d="M6.5 4.500h11l3.5 5-9 10.500L3 9.500z"/><path d="M3 9.500h18M9 4.5 7.5 9.5 12 20l4.5-10.500L15 4.5"/>',
    shield: '<path d="M12 3.5 19 6v5.500c0 4.3-2.8 7.6-7 9-4.2-1.4-7-4.7-7-9V6z"/><path d="m8.8 12 2.3 2.3 4.2-4.5"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>',
    user: '<circle cx="12" cy="8.5" r="3.5"/><path d="M5 20c.8-3.6 3.6-5.5 7-5.500s6.2 1.9 7 5.5"/>',
    heart: '<path d="M12 20s-7.5-4.6-7.5-10.200A4.3 4.3 0 0 1 12 7.300a4.3 4.3 0 0 1 7.5 2.500C19.5 15.4 12 20 12 20z"/>',
    bell: '<path d="M6 16.500V11a6 6 0 0 1 12 0v5.500l1.5 2h-15z"/><path d="M10 20.500a2 2 0 0 0 4 0"/>'
  };
  function icon(n) {
    return '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + I[n] + '</svg>';
  }

  /* ---------- Bag ---------- */
  var KEY = 'gscento-bag-v1', bag = [];
  try { var s = JSON.parse(localStorage.getItem(KEY)); if (Array.isArray(s)) bag = s.filter(function (i) { return by(i.h) && i.qty > 0; }); } catch (e) {}
  function save() { try { localStorage.setItem(KEY, JSON.stringify(bag)); } catch (e) {} }
  function count() { return bag.reduce(function (n, i) { return n + i.qty; }, 0); }
  function add(h, size) {
    var hit = bag.filter(function (i) { return i.h === h && i.size === size; })[0];
    if (hit) hit.qty++; else bag.push({ h: h, size: size, qty: 1 });
    save(); renderBag(); openLayer('cart');
  }

  function renderBag() {
    $('#bagn').textContent = count();
    $('#bagn').hidden = !count();
    var lines = bag.map(function (i, n) {
      var p = by(i.h);
      return '<li class="line"><a class="line__img" href="#product-' + p.h + '" aria-hidden="true" tabindex="-1"><img src="' + p.img + '" alt=""></a>' +
        '<div><p class="line__t">' + p.title + '</p><p class="line__s">by ' + p.by + ' · ' + i.size + '</p>' +
        '<div class="qty"><button data-act="dec" data-i="' + n + '" aria-label="Decrease quantity">' + icon('minus') + '</button><span aria-label="Quantity">' + i.qty + '</span><button data-act="inc" data-i="' + n + '" aria-label="Increase quantity">' + icon('plus') + '</button></div></div>' +
        '<div class="line__r"><button class="rm" data-act="rm" data-i="' + n + '">Remove</button></div></li>';
    }).join('');
    var other = scents.filter(function (p) { return !bag.some(function (i) { return i.h === p.h; }); })[0];
    $('#cart').innerHTML =
      '<div class="drawer__head"><p class="cap cap--gold">Your bag' + (count() ? ' (' + count() + ')' : '') + '</p><button class="iconbtn" data-close aria-label="Close bag">' + icon('close') + '</button></div>' +
      (bag.length
        ? '<div class="drawer__body"><ul style="display:grid;gap:18px">' + lines + '</ul>' +
          (other ? '<div class="upsell"><p class="cap">Complete the line-up</p><div class="upsell__row"><span><strong style="letter-spacing:.14em;text-transform:uppercase;font-weight:500">' + other.title + '</strong> <span class="muted">by ' + other.by + '</span></span><span style="display:flex;gap:8px">' +
            other.sizes.map(function (z) { return '<button class="textbtn" data-add="' + other.h + '" data-size="' + z + '">+ ' + z + '</button>'; }).join('') + '</span></div></div>' : '') +
          '</div><div class="drawer__foot"><p class="sum"><span>Subtotal</span><span class="muted" style="text-transform:none;letter-spacing:0;font-weight:400;font-size:13px">Pricing confirmed at launch</span></p>' +
          '<button class="btn btn--gold btn--block" data-notice="checkout">Checkout ' + icon('arrow') + '</button>' +
          '<p class="tag" style="text-align:center">Secure checkout · Fast AU shipping</p></div>'
        : '<div class="drawer__body"><div class="empty"><p class="h h--m">Your bag is empty</p><p class="muted">Start with a signature scent.</p>' +
          scents.map(function (p) { return '<a class="btn btn--block" href="#product-' + p.h + '">Shop ' + p.title + ' ' + icon('arrow') + '</a>'; }).join('') + '</div></div>');
  }

  /* ---------- Wishlist ---------- */
  var WKEY = 'gscento-wish-v1', wish = [];
  try { var w = JSON.parse(localStorage.getItem(WKEY)); if (Array.isArray(w)) wish = w.filter(by); } catch (e) {}
  function heart(p) { return '<button class="wish" data-wish="' + p.h + '" aria-pressed="' + (wish.indexOf(p.h) > -1) + '" aria-label="Save ' + p.title + ' to wishlist">' + icon('heart') + '</button>'; }
  function toggleWish(h) {
    var i = wish.indexOf(h); if (i > -1) wish.splice(i, 1); else wish.push(h);
    try { localStorage.setItem(WKEY, JSON.stringify(wish)); } catch (e) {}
    toast(i > -1 ? 'Removed from wishlist' : 'Saved to wishlist');
    if ((location.hash || '') === '#wishlist') return route();
    $$('[data-wish="' + h + '"]').forEach(function (b) { b.setAttribute('aria-pressed', i === -1); });
  }

  /* ---------- Search ---------- */
  var HELP = [['shipping delivery', 'Shipping', 'Fast AU shipping. Full details at launch.'], ['returns refund', 'Returns', 'Returns details are added at launch.'], ['contact email phone', 'Contact', 'Contact details are added at launch.']];
  function href(p) { return p.type === 'scent' ? '#product-' + p.h : p.type === 'pack' ? '#shop-packs' : '#shop-soon'; }
  function searchResults(q) {
    q = q.trim().toLowerCase();
    if (!q) return '<p class="cap">Popular</p><div class="chips">' + ['OG', 'Prosper', 'Packs', 'Body wash', 'Merch', 'Shipping'].map(function (c) { return '<button class="chip" data-q="' + c + '">' + c + '</button>'; }).join('') + '</div>';
    var hits = PRODUCTS.filter(function (p) { return [p.title, p.by, p.sub, p.size, p.type === 'pack' ? 'packs toiletry' : '', p.type === 'scent' ? 'fragrance scent eau de parfum 10 ml 50 ml' : '', p.soon ? 'coming soon' : ''].join(' ').toLowerCase().indexOf(q) > -1; });
    var help = HELP.filter(function (x) { return (x[0] + ' ' + x[1]).toLowerCase().indexOf(q) > -1; });
    if (!hits.length && !help.length) return '<p class="muted">Nothing found for \u201c' + q.replace(/[<>&]/g, '') + '\u201d. Try OG, Prosper or packs.</p>';
    return '<p class="cap">' + (hits.length + help.length) + ' result' + (hits.length + help.length === 1 ? '' : 's') + '</p><div>' +
      hits.map(function (p) { return '<a class="hit" href="' + href(p) + '"><span class="line__img"><img src="' + (p.img || 'img/g.png') + '" alt=""' + (p.img ? '' : ' style="object-fit:contain;padding:18%"') + '></span><span><span class="line__t" style="display:block">' + p.title + (p.size ? ' · ' + p.size : '') + '</span><span class="line__s">' + (p.by ? 'by ' + p.by : p.soon ? 'Coming soon' : '') + '</span></span>' + icon('arrow') + '</a>'; }).join('') +
      help.map(function (x) { return '<div class="hit" style="grid-template-columns:1fr"><span><span class="line__t" style="display:block">' + x[1] + '</span><span class="line__s">' + x[2] + '</span></span></div>'; }).join('') + '</div>';
  }
  function openSearch() {
    $('#search').innerHTML = '<div class="search__in"><form class="search__bar" id="search-form" role="search">' + icon('search') + '<label for="search-input" style="position:absolute;left:-9999px">Search GSCENTO</label><input id="search-input" type="search" placeholder="Search scents, packs, help" autocomplete="off" data-autofocus><button type="button" class="iconbtn" data-close aria-label="Close search">' + icon('close') + '</button></form><div id="search-results">' + searchResults('') + '</div></div>';
    openLayer('search');
  }

  /* ---------- Layers ---------- */
  var openId = null, lastFocus = null;
  function openLayer(id) {
    if (openId === id) return;
    if (openId) hide();
    else lastFocus = document.activeElement;
    var el = $('#' + id);
    el.classList.add('open'); el.removeAttribute('inert');
    $('#scrim').classList.add('open'); document.documentElement.classList.add('locked');
    openId = id;
    var f = el.querySelector('[data-autofocus]') || el.querySelector('button,a,input');
    setTimeout(function () { if (f) f.focus(); }, 80);
  }
  function hide() { var el = $('#' + openId); el.classList.remove('open'); el.setAttribute('inert', ''); openId = null; }
  function closeLayer() {
    if (!openId) return;
    hide(); $('#scrim').classList.remove('open'); document.documentElement.classList.remove('locked');
    if (lastFocus && document.contains(lastFocus)) lastFocus.focus();
  }
  var NOTICES = {
    checkout: ['Checkout', 'This is a preview, so nothing is charged. At launch this button hands over to secure checkout.'],
    soon: ['Coming soon', 'This part of the range is on its way. Join the list at the bottom of the page to hear first.'],
    account: ['Your account', 'Sign in, order tracking and saved addresses are switched on when the store goes live.'],
    info: ['Coming with launch', 'This page is added when the store goes live.']
  };
  function notice(k) {
    var n = NOTICES[k] || NOTICES.info;
    $('#notice').innerHTML = '<p class="cap cap--gold" id="notice-t">' + n[0] + '</p><p>' + n[1] + '</p><button class="btn btn--block" data-close>Close</button>';
    openLayer('notice');
  }
  var toastT;
  function toast(m) { var t = $('#toast'); t.textContent = m; t.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(function () { t.classList.remove('show'); }, 2600); }

  /* ---------- Chrome ---------- */
  var NAV = [['#shop', 'Shop'], ['#product-og', 'OG'], ['#product-prosper', 'Prosper'], ['#shop-packs', 'Packs'], ['#story', 'Story']];
  function chrome() {
    $('#header').innerHTML = '<div class="hdr__in">' +
      '<button class="iconbtn hdr__menu" data-open="nav" aria-label="Open menu">' + icon('menu') + '</button>' +
      '<a class="logo" href="#home" aria-label="GSCENTO home"><img src="img/wordmark-ink.png" alt="GSCENTO" width="800" height="102"></a>' +
      '<nav class="hdr__nav" aria-label="Primary">' + NAV.map(function (n) { return '<a class="navlink" href="' + n[0] + '">' + n[1] + '</a>'; }).join('') + '</nav>' +
      '<div class="hdr__util"><button class="iconbtn" data-open="search" aria-label="Search">' + icon('search') + '</button><button class="iconbtn hdr__opt" data-notice="account" aria-label="Account">' + icon('user') + '</button><a class="iconbtn hdr__opt" href="#wishlist" aria-label="Wishlist">' + icon('heart') + '</a><button class="iconbtn" data-open="cart" aria-label="Open bag">' + icon('bag') + '<span class="bagn" id="bagn" hidden>0</span></button></div></div>';
    $('#nav').innerHTML = '<div class="drawer__head"><p class="cap cap--gold">Menu</p><button class="iconbtn" data-close aria-label="Close menu">' + icon('close') + '</button></div>' +
      '<div class="drawer__body"><nav class="navbig" aria-label="Mobile">' + [['#home', 'Home']].concat(NAV).map(function (n) { return '<a href="' + n[0] + '">' + n[1] + icon('arrow') + '</a>'; }).join('') + '</nav>' +
      '<div style="display:grid;gap:10px"><a class="btn btn--block" href="#wishlist">' + icon('heart') + 'Wishlist</a><button class="btn btn--block" data-notice="account">' + icon('user') + 'Account</button></div><p class="cap">Skin · Grooming · Scent</p></div>';
    $('#footer').innerHTML = '<div class="wrap"><div class="ftr__grid"><div class="ftr__brand">' +
      '<img src="img/wordmark-gold.png" alt="GSCENTO" width="800" height="102"><p class="cap">Skin · Grooming · Scent</p>' +
      '<p class="muted" style="max-width:38ch">Be first to hear about new player scents, packs and the range to come.</p>' +
      '<form class="news" id="news"><label for="news-email" style="position:absolute;left:-9999px">Email address</label><input id="news-email" type="email" required placeholder="Email address" autocomplete="email"><button type="submit">Join</button></form></div>' +
      '<div class="ftr__cols"><div><h3>Shop</h3><a href="#product-og">OG by Kodi Nikorima</a><a href="#product-prosper">Prosper by Isaiya Katoa</a><a href="#shop-packs">Packs</a><a href="#shop-soon">Coming soon</a></div>' +
      '<div><h3>GSCENTO</h3><a href="#story">Our story</a><button data-notice="info">Contact</button></div>' +
      '<div><h3>Help</h3><button data-notice="info">Shipping</button><button data-notice="info">Returns</button><button data-notice="info">FAQs</button></div></div></div>' +
      '<div class="ftr__base"><span>© GSCENTO. Australian owned.</span><span>Greatness has a scent.</span></div></div>';
  }

  /* ---------- Pieces ---------- */
  function trust() {
    return '<section class="trust" aria-label="Why GSCENTO"><ul>' +
      [['truck', 'Fast AU shipping'], ['pin', 'Australian owned'], ['diamond', 'Premium quality'], ['shield', 'Secure checkout']]
        .map(function (t) { return '<li>' + icon(t[0]) + t[1] + '</li>'; }).join('') + '</ul></section>';
  }
  function scentCard(p) {
    return '<article class="scent" style="--accent:' + p.accent + '">' + heart(p) + '<a class="scent__img" href="#product-' + p.h + '" aria-label="' + p.title + ' by ' + p.by + '"><img src="' + p.img + '" alt="' + p.title + ' by ' + p.by + ', eau de parfum bottle" loading="lazy" width="900" height="1350"></a>' +
      '<div class="scent__body"><div class="scent__name"><h3><a href="#product-' + p.h + '">' + p.title + '</a></h3><p class="cap">by ' + p.by + '</p></div>' +
      '<p class="cap" style="color:var(--fg3)">Eau de parfum · Pour homme · Price TBC</p>' +
      '<div class="sizes">' + p.sizes.map(function (z) { return '<button class="sizebtn" data-add="' + p.h + '" data-size="' + z + '" aria-label="Add ' + p.title + ' ' + z + ' to bag"><b>' + z + '</b><span>Add ' + icon('plus') + '</span></button>'; }).join('') + '</div></div></article>';
  }
  function card(p) {
    if (p.type === 'scent') {
      return '<article class="card" style="--accent:' + p.accent + '">' + heart(p) + '<a class="card__img" href="#product-' + p.h + '" tabindex="-1" aria-hidden="true"><img src="' + p.img + '" alt="" loading="lazy" style="object-position:50% 55%"></a>' +
        '<div class="card__body"><h3 class="card__title"><a href="#product-' + p.h + '">' + p.title + '</a></h3><p class="card__sub">by ' + p.by + '</p><p class="tag">' + p.sizes.join(' · ') + ' · Price TBC</p></div>' +
        '<div class="card__foot"><a class="btn btn--gold" href="#product-' + p.h + '">Select size</a></div></article>';
    }
    return '<article class="card">' + heart(p) + '<div class="card__img">' + (p.img ? '<img src="' + p.img + '" alt="GSCENTO merch" loading="lazy">' : '<img src="img/g.png" alt="" loading="lazy" style="object-fit:contain;padding:24%">') + '<span class="badge">Coming soon</span></div>' +
      '<div class="card__body"><h3 class="card__title">' + p.title + (p.size ? ' <span style="color:var(--gold)">· ' + p.size + '</span>' : '') + '</h3><p class="card__sub">' + p.sub + '</p></div>' +
      '<div class="card__foot"><button class="btn" data-notice="soon">' + icon('bell') + 'Notify me</button></div></article>';
  }
  function marquee() {
    var t = '<span>Greatness has a scent.</span><span>Skin · Grooming · Scent</span><span>Greatness has a scent.</span><span>Australian owned</span>';
    return '<div class="marq" aria-hidden="true"><div class="marq__t">' + t + t + '</div></div>';
  }
  function story() {
    return '<section class="sec dark story"><div class="wrap split"><div class="split__copy"><p class="cap cap--gold">The GSCENTO story</p><hr class="rule">' +
      '<h2 class="h h--l">Greatness has a scent.</h2>' +
      '<p class="lede">GSCENTO is a premium men’s fragrance, grooming and skincare brand created for the modern man, led by NRL star Kodi Nikorima and built on performance, discipline and individuality.</p>' +
      '<a class="btn" href="#shop">Shop the scents ' + icon('arrow') + '</a></div>' +
      '<img class="gmark" src="img/g.png" alt="GSCENTO G monogram" width="420" height="508" loading="lazy"></div></section>';
  }

  /* ---------- Views ---------- */
  function vHome() {
    var og = by('og');
    return '<section class="hero dark"><div class="hero__in">' +
      '<div class="hero__art"><img src="img/og.jpg" alt="OG by Kodi Nikorima, eau de parfum bottle" width="900" height="1350" fetchpriority="high"></div>' +
      '<div class="hero__copy"><p class="cap cap--gold rise">Skin · Grooming · Scent</p>' +
      '<h1 class="h h--xl rise">Greatness <br>has a <b>scent.</b></h1>' +
      '<p class="hero__sig rise">Introducing <strong>OG</strong> by Kodi Nikorima</p>' +
      '<div class="hero__cta rise"><a class="btn btn--gold" href="#product-og">Shop OG ' + icon('arrow') + '</a><a class="btn" href="#shop">Explore the scents</a></div></div>' +
      '</div></section>' + trust() +
      '<section class="sec"><div class="wrap"><div class="sec__head"><div><p class="cap cap--gold">NRL players’ signature scents</p><h2 class="h h--l">Choose your player</h2></div><a class="textbtn" href="#shop">View all</a></div>' +
      '<div class="scents">' + scents.map(scentCard).join('') + '</div></div></section>' + marquee() +
      '<section class="band dark"><img src="img/campaign.jpg" alt="Kodi Nikorima holding a bottle of GSCENTO OG. Greatness has a scent." width="1536" height="1024"><div class="band__cta"><a class="btn btn--gold" href="#product-og">Shop OG now ' + icon('arrow') + '</a></div></section>' +
      '<section class="sec sec--alt"><div class="wrap"><div class="sec__head"><div><p class="cap cap--gold">Packs</p><h2 class="h h--l">A scent for each day</h2><p class="lede">Player fragrances in 10 ml and 50 ml bottles, plus small, medium and large toiletry packs.</p></div><a class="textbtn" href="#shop-packs">View packs</a></div>' +
      '<div class="grid">' + PRODUCTS.filter(function (p) { return p.type === 'pack'; }).map(card).join('') + '</div></div></section>' +
      '<section class="sec"><div class="wrap split split--flip"><div class="split__img"><img src="img/merch.jpg" alt="GSCENTO hoodie, tee, cap, duffle bag, towel, bottle and socks" width="1400" height="924"></div>' +
      '<div class="split__copy"><p class="cap cap--gold">The range to come</p><hr class="rule"><h2 class="h h--l">More than a fragrance</h2>' +
      '<p class="lede">Body washes, car air fresheners, merch and more are on the way.</p><a class="btn" href="#shop-soon">See what’s coming ' + icon('arrow') + '</a></div></div></section>' +
      story();
  }

  var TABS = [['all', 'All'], ['scent', 'Signature scents'], ['pack', 'Packs'], ['soon', 'Coming soon']];
  var shopTab = 'all';
  function shopGrid() {
    var list = PRODUCTS.filter(function (p) { return shopTab === 'all' || (shopTab === 'soon' ? p.type === 'range' : p.type === shopTab); });
    return '<div class="tabs" role="group" aria-label="Filter products">' + TABS.map(function (t) { return '<button class="tab" data-tab="' + t[0] + '" aria-pressed="' + (shopTab === t[0]) + '">' + t[1] + '</button>'; }).join('') + '</div>' +
      '<p class="tag" style="margin:18px 0">' + list.length + ' item' + (list.length === 1 ? '' : 's') + '</p><div class="grid">' + list.map(card).join('') + '</div>';
  }
  function vShop(tab) {
    shopTab = tab || 'all';
    return '<div class="wrap"><div class="pagehead"><nav class="crumbs" aria-label="Breadcrumb"><a href="#home">Home</a><span>/</span><span aria-current="page">Shop</span></nav><h1 class="h h--l">Shop GSCENTO</h1><p class="lede">Signature scents by NRL players, with packs and more of the range on the way.</p></div>' +
      '<div id="shop-body" style="padding-bottom:clamp(56px,7vw,104px)">' + shopGrid() + '</div></div>';
  }

  var pd = { h: '', size: '', shot: 0 };
  function vProduct(h) {
    var p = by(h);
    if (!p || p.type !== 'scent') return vShop();
    pd = { h: h, size: p.sizes[p.sizes.length - 1], shot: 0 };
    var other = scents.filter(function (x) { return x.h !== h; });
    return '<div style="--accent:' + p.accent + '"><div class="wrap pdp"><div class="pdp__gallery"><div class="pdp__main"><img id="pdp-img" src="' + p.gallery[0] + '" alt="' + p.title + ' by ' + p.by + ', eau de parfum bottle" width="900" height="1350"></div>' +
      (p.gallery.length > 1 ? '<div class="thumbs">' + p.gallery.map(function (g, i) { return '<button class="thumb" data-shot="' + i + '" aria-pressed="' + (i === 0) + '" aria-label="Show image ' + (i + 1) + '"><img src="' + g + '" alt=""></button>'; }).join('') + '</div>' : '') + '</div>' +
      '<div class="pdp__info"><nav class="crumbs" aria-label="Breadcrumb"><a href="#home">Home</a><span>/</span><a href="#shop">Shop</a><span>/</span><span aria-current="page">' + p.title + '</span></nav>' +
      '<p class="cap">Signature fragrance</p><h1 class="pdp__title">' + p.title + '</h1><p class="cap" style="font-size:13px">by ' + p.by + '</p>' +
      '<p class="lede">Eau de parfum pour homme. The signature scent of ' + p.by + ', from GSCENTO.</p>' +
      '<fieldset style="border:0;padding:0;margin:0;display:grid;gap:10px"><legend class="cap" style="padding:0;margin-bottom:10px">Size</legend><div class="opt">' +
      p.sizes.map(function (z, i) { return '<div><input type="radio" name="size" id="size-' + i + '" value="' + z + '"' + (z === pd.size ? ' checked' : '') + '><label for="size-' + i + '"><b>' + z + '</b><span>Eau de parfum</span></label></div>'; }).join('') + '</div></fieldset>' +
      '<p class="pdp__price">$\u2014 <span class="tag" style="margin-left:8px">Placeholder · price to be confirmed</span></p>' +
      '<div class="buy"><button class="btn btn--gold btn--block" id="pdp-add" data-act="pdp-add">Add to bag · <span data-size-label>' + pd.size + '</span></button><button class="btn btn--block" data-act="pdp-buy">Buy it now</button></div>' +
      '<ul class="assure"><li>' + icon('truck') + 'Fast AU shipping</li><li>' + icon('pin') + 'Australian owned</li><li>' + icon('shield') + 'Secure checkout</li></ul>' +
      '<div><details><summary>Scent notes ' + icon('chevron') + '</summary><p><span class="ph">Placeholder</span></p><p>Top, heart and base notes for ' + p.title + ' go here once confirmed by GSCENTO.</p></details><details><summary>About ' + p.by + ' ' + icon('chevron') + '</summary><p><span class="ph">Placeholder</span></p><p>The player\u2019s story and why this scent is theirs.</p></details>' +
      '<details><summary>Shipping and returns ' + icon('chevron') + '</summary><p>Fast shipping across Australia. Full shipping and returns details are added at launch.</p></details></div>' +
      '</div></div>' +
      '<section class="sec sec--alt"><div class="wrap"><div class="sec__head"><div><p class="cap cap--gold">Complete the line-up</p><h2 class="h h--l">Another player, another scent</h2></div></div><div class="scents">' + other.map(scentCard).join('') +
      '<article class="scent"><div class="scent__img" style="display:grid;place-items:center;background:radial-gradient(70% 70% at 50% 45%,#1d1a13,#0a0a0a 75%)"><img src="img/g.png" alt="" style="width:46%;height:auto"></div><div class="scent__body"><div class="scent__name"><h3 style="font-size:clamp(18px,2vw,24px)">A scent for each day</h3><p class="cap">Coming soon</p></div><p class="muted">Player fragrances together, in 10 ml or 50 ml bottles.</p><a class="btn" href="#shop-packs">View packs ' + icon('arrow') + '</a></div></article>' +
      '</div></div></section>' +
      '<div class="buybar" id="buybar"><div><strong style="font-weight:600">' + p.title + '</strong> · <span data-size-label>' + pd.size + '</span></div><button class="btn btn--gold" data-act="pdp-add">Add to bag</button></div></div>';
  }
  function vStory() {
    return '<div class="wrap"><div class="pagehead"><nav class="crumbs" aria-label="Breadcrumb"><a href="#home">Home</a><span>/</span><span aria-current="page">Story</span></nav></div></div>' + story() +
      '<section class="band dark"><img src="img/campaign.jpg" alt="Kodi Nikorima holding a bottle of GSCENTO OG. Greatness has a scent." width="1536" height="1024"></section>' + trust() +
      '<section class="sec"><div class="wrap"><div class="sec__head"><div><p class="cap cap--gold">NRL players’ signature scents</p><h2 class="h h--l">Choose your player</h2></div></div><div class="scents">' + scents.map(scentCard).join('') + '</div></div></section>';
  }

  function vWish() {
    var list = wish.map(by).filter(Boolean);
    return '<div class="wrap"><div class="pagehead"><nav class="crumbs" aria-label="Breadcrumb"><a href="#home">Home</a><span>/</span><span aria-current="page">Wishlist</span></nav><h1 class="h h--l">Your wishlist</h1></div><div style="padding-bottom:clamp(56px,7vw,104px)">' +
      (list.length ? '<div class="grid">' + list.map(card).join('') + '</div>' : '<div class="empty"><p class="muted">Nothing saved yet. Tap the heart on any scent to keep it here.</p><a class="btn btn--gold" href="#shop">Shop the scents ' + icon('arrow') + '</a></div>') + '</div></div>';
  }

  /* Scroll reveals. Content stays visible if the observer is missing. */
  var rio;
  function reveal() {
    if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion:reduce)').matches) return;
    if (rio) rio.disconnect();
    rio = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        var el = e.target; el.classList.add('in'); rio.unobserve(el);
        setTimeout(function () { el.classList.remove('rv', 'in'); el.style.removeProperty('--d'); }, 1500);
      });
    }, { threshold: 0.08 });
    $$('.sec__head,.scent,.card,.split__copy,.split__img,.gmark,.band img,.pdp__info>*').forEach(function (el, i) {
      var sib = el.parentNode ? Array.prototype.indexOf.call(el.parentNode.children, el) : 0;
      el.style.setProperty('--d', (sib % 4) * 90 + 'ms'); el.classList.add('rv'); rio.observe(el);
    });
  }

  /* ---------- Router ---------- */
  var io;
  function route() {
    if (openId) closeLayer();
    var r = (location.hash || '#home').slice(1), html, title = 'GSCENTO Store Preview';
    if (r.indexOf('product-') === 0) { html = vProduct(r.slice(8)); var p = by(r.slice(8)); if (p) title = p.title + ' by ' + (p.by || 'GSCENTO') + ' | GSCENTO'; }
    else if (r === 'shop') html = vShop('all');
    else if (r === 'shop-packs') html = vShop('pack');
    else if (r === 'shop-soon') html = vShop('soon');
    else if (r === 'wishlist') { html = vWish(); title = 'Wishlist | GSCENTO'; }
    else if (r === 'story') { html = vStory(); title = 'Our Story | GSCENTO'; }
    else { r = 'home'; html = vHome(); }
    $('#app').innerHTML = html;
    document.title = title;
    $$('.navlink').forEach(function (a) { var on = a.getAttribute('href') === '#' + r; if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    window.scrollTo(0, 0);
    reveal();
    if (io) io.disconnect();
    var addBtn = $('#pdp-add'), bar = $('#buybar');
    if (addBtn && bar && 'IntersectionObserver' in window) {
      io = new IntersectionObserver(function (e) { bar.classList.toggle('show', !e[0].isIntersecting && e[0].boundingClientRect.top < 0); });
      io.observe(addBtn);
    }
  }

  /* ---------- Events ---------- */
  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-wish],[data-q],[data-add],[data-open],[data-close],[data-notice],[data-act],[data-tab],[data-shot]');
    if (!t) return;
    if (t.dataset.wish) { e.preventDefault(); return toggleWish(t.dataset.wish); }
    if (t.dataset.q) { var si = $('#search-input'); si.value = t.dataset.q; $('#search-results').innerHTML = searchResults(si.value); return si.focus(); }
    if (t.dataset.add) return add(t.dataset.add, t.dataset.size);
    if (t.dataset.open === 'search') return openSearch();
    if (t.dataset.open) { if (t.dataset.open === 'cart') renderBag(); return openLayer(t.dataset.open); }
    if (t.hasAttribute('data-close')) return closeLayer();
    if (t.dataset.notice) return notice(t.dataset.notice);
    if (t.dataset.tab) { shopTab = t.dataset.tab; $('#shop-body').innerHTML = shopGrid(); var f = $('[data-tab="' + shopTab + '"]'); if (f) f.focus(); return; }
    if (t.dataset.shot) {
      var p = by(pd.h); pd.shot = +t.dataset.shot; $('#pdp-img').src = p.gallery[pd.shot];
      $$('.thumb').forEach(function (b, i) { b.setAttribute('aria-pressed', i === pd.shot); }); return;
    }
    var a = t.dataset.act, i = +t.dataset.i;
    if (a === 'pdp-add') add(pd.h, pd.size);
    else if (a === 'pdp-buy') { add(pd.h, pd.size); }
    else if (a === 'inc') { bag[i].qty++; save(); renderBag(); }
    else if (a === 'dec') { bag[i].qty--; if (bag[i].qty < 1) bag.splice(i, 1); save(); renderBag(); }
    else if (a === 'rm') { bag.splice(i, 1); save(); renderBag(); }
  });
  document.addEventListener('change', function (e) {
    if (e.target.name === 'size') { pd.size = e.target.value; $$('[data-size-label]').forEach(function (n) { n.textContent = pd.size; }); }
  });
  document.addEventListener('submit', function (e) {
    e.preventDefault();
    if (e.target.id === 'news') { e.target.reset(); toast('Thanks. Sign-ups go live at launch.'); }
  });
  document.addEventListener('input', function (e) { if (e.target.id === 'search-input') $('#search-results').innerHTML = searchResults(e.target.value); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeLayer(); });
  window.addEventListener('hashchange', route);

  chrome(); renderBag(); route();

  /* Splash: shown once per visit, then lifted. CSS removes it by itself if this never runs. */
  var sp = $('#splash');
  if (sp) {
    var seen = false; try { seen = sessionStorage.getItem('gscento-splash'); sessionStorage.setItem('gscento-splash', '1'); } catch (e) {}
    if (seen) sp.remove(); else setTimeout(function () { sp.classList.add('done'); setTimeout(function () { sp.remove(); }, 900); }, 1900);
  }
})();
