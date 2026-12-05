/* GSCENTO store preview.
   Static front end with hash routes (#home, #shop, #product-og, #story) so it runs on any static host.
   PRODUCTS is shaped like Shopify data (handle, title, variants, price) ready to swap for the Storefront API.
   Each player has a signature scent and his own range: add a player by adding one entry of type "scent".
   Brand, players, sizes and range come from the client. Prices, scent notes, pack contents and FAQ answers
   are dummy data for the preview. */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var money = function (n) { return '$' + n; };
  var FREE_SHIP = 150;

  var PRODUCTS = [
    { h: 'ascend', type: 'scent', title: 'Ascend', by: 'Isaiya Katoa', img: 'img/ascend.jpg', face: 'img/p-ascend.jpg?v=3', accent: '#6f9cf0',
      persona: 'The Rise', stands: 'Ambition, growth and the hunger to go further.',
      gallery: ['img/ascend.jpg'], sizes: ['10 ml', '50 ml'], prices: { '10 ml': 39, '50 ml': 129 },
      line: 'Ascend is the scent of the climb: cool, clean and never finished.', mood: 'Cool, clean and driven', notes: { top: ['Grapefruit', 'Sea salt'], heart: ['Juniper', 'Lavender'], base: ['Cedarwood', 'Grey amber', 'White musk'] }, lasts: 4, trail: 3 },
    { h: 'og', type: 'scent', title: 'OG', by: 'Kodi Nikorima', img: 'img/og.jpg', face: 'img/p-og.jpg?v=3', accent: '#d4a94e',
      photo: 'img/hero.jpg', persona: 'The Original', stands: 'Confidence, presence and the standard everyone else chases.',
      gallery: ['img/og.jpg', 'img/box.jpg', 'img/campaign.jpg'], sizes: ['10 ml', '50 ml'], prices: { '10 ml': 39, '50 ml': 129 },
      line: 'OG is where the collection began: dark, warm and unmistakable.', mood: 'Dark, warm and confident', notes: { top: ['Bergamot', 'Black pepper'], heart: ['Leather', 'Lavender'], base: ['Amber', 'Oud', 'Vanilla'] }, lasts: 5, trail: 4 },
    { h: 'prosper', type: 'scent', title: 'Prosper', by: 'Jamayne Isaako', img: 'img/prosper.jpg?v=2', face: 'img/p-prosper.jpg?v=3', accent: '#e8694a',
      persona: 'The Reward', stands: 'Hard work, composure and enjoying what you have earned.',
      gallery: ['img/prosper.jpg?v=2'], sizes: ['10 ml', '50 ml'], prices: { '10 ml': 39, '50 ml': 129 },
      line: 'Prosper is the scent of the payoff: warm, spiced and magnetic.', mood: 'Warm, spiced and magnetic', notes: { top: ['Blood orange', 'Pink pepper'], heart: ['Cinnamon', 'Tobacco leaf'], base: ['Tonka bean', 'Sandalwood', 'Amber'] }, lasts: 5, trail: 4 },
    { h: 'legacy', type: 'scent', title: 'Legacy', by: 'Tyrone Peachey', img: 'img/legacy.jpg', face: 'img/p-legacy.jpg?v=3', accent: '#35c878',
      persona: 'The Mark', stands: 'Family, roots and what you leave behind.',
      gallery: ['img/legacy.jpg'], sizes: ['10 ml', '50 ml'], prices: { '10 ml': 39, '50 ml': 129 },
      line: 'Legacy is the scent that stays: fresh, green and grounded.', mood: 'Fresh, green and grounded', notes: { top: ['Green apple', 'Mint'], heart: ['Geranium', 'Clary sage'], base: ['Vetiver', 'Cedarwood', 'White musk'] }, lasts: 4, trail: 3 },
    { h: 'stand-10', type: 'pack', img: 'img/stand.jpg', cimg: 'img/stand-card.jpg', title: 'Players Collection Stand', size: '10 ml', pair: 'stand-50', sub: 'All four signature scents on one display stand.', price: 149,
      inside: ['Ascend, OG, Prosper and Legacy, 10 ml each', 'Black and gold display stand', 'Made for the bedside table or the bathroom bench'] },
    { h: 'stand-50', type: 'pack', img: 'img/stand.jpg', cimg: 'img/stand-card.jpg', title: 'Players Collection Stand', size: '50 ml', pair: 'stand-10', sub: 'All four signature scents on one display stand.', price: 469,
      inside: ['Ascend, OG, Prosper and Legacy, 50 ml each', 'Black and gold display stand', 'Made for the bedside table or the bathroom bench'] },
    { h: 'pack-small', type: 'pack', choose: true, soon: true, title: 'Toiletry Pack', size: 'Small', sub: 'The essentials, packed to travel.', price: 89,
      inside: ['Signature scent of your choice, 10 ml', 'Body wash', 'GSCENTO toiletry bag'] },
    { h: 'pack-medium', type: 'pack', choose: true, soon: true, title: 'Toiletry Pack', size: 'Medium', sub: 'A full routine in one bag.', price: 139,
      inside: ['Signature scent of your choice, 50 ml', 'Body wash', 'Car air freshener', 'GSCENTO toiletry bag'] },
    { h: 'pack-large', type: 'pack', choose: true, soon: true, title: 'Toiletry Pack', size: 'Large', sub: 'Everything GSCENTO, ready to hang.', price: 199,
      inside: ['Signature scent of your choice, 50 ml and 10 ml', 'Body wash', 'Car air freshener', 'Hanging toiletry bag'] },
    { h: 'hoodie', type: 'merch', soon: true, title: 'Hoodie', sub: 'Black, gold wordmark.', price: 99, img: 'img/merch-hoodie.jpg' },
    { h: 'tee', type: 'merch', soon: true, title: 'Tee', sub: 'White, black wordmark.', price: 49, img: 'img/merch-tee.jpg' },
    { h: 'cap', type: 'merch', soon: true, title: 'Cap', sub: 'Black trucker, gold wordmark.', price: 39, img: 'img/merch-cap.jpg' },
    { h: 'duffle', type: 'merch', soon: true, title: 'Duffle Bag', sub: 'Black, gold hardware.', price: 119, img: 'img/merch-duffle.jpg' },
    { h: 'towel', type: 'merch', soon: true, title: 'Gym Towel', sub: 'Black, gold wordmark.', price: 35, img: 'img/merch-towel.jpg' },
    { h: 'socks', type: 'merch', soon: true, title: 'Crew Socks', sub: 'Black, gold stripe.', price: 19, img: 'img/merch-socks.jpg' },
    { h: 'shampoo', type: 'range', cat: 'grooming', soon: true, title: 'Daily Shampoo', sub: 'Hair. Clean without stripping.', price: 26 },
    { h: 'conditioner', type: 'range', cat: 'grooming', soon: true, title: 'Conditioner', sub: 'Hair. Light, no residue.', price: 26 },
    { h: 'paste', type: 'range', cat: 'grooming', soon: true, title: 'Texturising Paste', sub: 'Hair. Matte hold that lasts the day.', price: 28 },
    { h: 'beard-oil', type: 'range', cat: 'grooming', soon: true, title: 'Beard Oil', sub: 'Beard. Softens and conditions.', price: 32 },
    { h: 'deodorant', type: 'range', cat: 'grooming', soon: true, title: 'Deodorant', sub: 'Body. All-day fresh.', price: 18 },
    { h: 'face-wash', type: 'range', cat: 'skin', soon: true, title: 'Face Wash', sub: 'Cleanse. Morning and night.', price: 28 },
    { h: 'moisturiser', type: 'range', cat: 'skin', soon: true, title: 'Daily Moisturiser', sub: 'Hydrate. Light and fast to absorb.', price: 36 },
    { h: 'face-scrub', type: 'range', cat: 'skin', soon: true, title: 'Face Scrub', sub: 'Cleanse. Twice a week.', price: 29 },
    { h: 'face-shield', type: 'range', cat: 'skin', soon: true, title: 'Daily Face Shield', sub: 'Protect. The last step before you leave.', price: 34 }
  ];
  var CATS = { fragrance: 'Fragrance', grooming: 'Grooming', skin: 'Skin', pack: 'Packs', merch: 'Merch' };
  var by = function (h) { return PRODUCTS.filter(function (p) { return p.h === h; })[0]; };
  var scents = PRODUCTS.filter(function (p) { return p.type === 'scent'; });
  /* Each player's own range grows from his scent. */
  scents.forEach(function (sc) {
    [['body-wash', 'Body Wash', 'in the shower', 29], ['car-freshener', 'Car Air Freshener', 'on the road', 15]].forEach(function (r) {
      PRODUCTS.push({ h: sc.h + '-' + r[0], type: 'range', cat: r[0] === 'body-wash' ? 'grooming' : 'merch', soon: true, player: sc.h, accent: sc.accent, title: sc.title + ' ' + r[1], sub: 'The scent of ' + sc.title + ' by ' + sc.by + ', ' + r[2] + '.', price: r[3] });
    });
  });
  PRODUCTS.forEach(function (p) { if (!p.cat) p.cat = p.type === 'scent' ? 'fragrance' : p.type; });
  var first = function (p) { return p.by.split(' ')[0]; };
  var ofType = function (t) { return PRODUCTS.filter(function (p) { return p.type === t; }); };
  var name = function (p) { return p.title + (p.size ? ' · ' + p.size : ''); };
  var priceOf = function (p, size) { return p.prices ? p.prices[size] : p.price; };
  var fromPrice = function (p) { return p.prices ? 'From ' + money(Math.min.apply(null, p.sizes.map(function (z) { return p.prices[z]; }))) : money(p.price); };
  var href = function (p) { return '#product-' + p.h; };
  /* Small thumbnail, or a branded tile when a product has no photo yet. */
  var thumb = function (p) { return p.img ? '<img src="' + (p.cimg || p.img) + '" alt="">' : '<img class="gfit" src="img/g.png" alt="">'; };
  var art = function (p) { return p.img ? '<img src="' + (p.cimg || p.img) + '" alt="">' : '<span class="gart"><img src="img/g.png" alt=""></span>'; };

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
    diamond: '<path d="M6.5 4.5h11l3.5 5-9 10.5L3 9.5z"/><path d="M3 9.5h18M9 4.5 7.5 9.5 12 20l4.5-10.5L15 4.5"/>',
    shield: '<path d="M12 3.5 19 6v5.5c0 4.3-2.8 7.6-7 9-4.2-1.4-7-4.7-7-9V6z"/><path d="m8.8 12 2.3 2.3 4.2-4.5"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>',
    user: '<circle cx="12" cy="8.5" r="3.5"/><path d="M5 20c.8-3.6 3.6-5.5 7-5.5s6.2 1.9 7 5.5"/>',
    heart: '<path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.3a4.3 4.3 0 0 1 7.5 2.5C19.5 15.4 12 20 12 20z"/>',
    home: '<path d="M4 10.5 12 4l8 6.5V20h-5.5v-5.5h-5V20H4z"/>',
    grid: '<rect x="4" y="4" width="6.5" height="6.5"/><rect x="13.5" y="4" width="6.5" height="6.5"/><rect x="4" y="13.5" width="6.5" height="6.5"/><rect x="13.5" y="13.5" width="6.5" height="6.5"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    bell: '<path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 2h-15z"/><path d="M10 20.5a2 2 0 0 0 4 0"/>'
  };
  function icon(n) {
    return '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + I[n] + '</svg>';
  }

  /* ---------- Bag ---------- */
  var KEY = 'gscento-bag-v2', bag = [];
  try { var s = JSON.parse(localStorage.getItem(KEY)); if (Array.isArray(s)) bag = s.filter(function (i) { var p = by(i.h); return p && !p.soon && i.qty > 0 && priceOf(p, i.size); }); } catch (e) {}
  function save() { try { localStorage.setItem(KEY, JSON.stringify(bag)); } catch (e) {} }
  function count() { return bag.reduce(function (n, i) { return n + i.qty; }, 0); }
  function subtotal() { return bag.reduce(function (n, i) { return n + i.qty * priceOf(by(i.h), i.size); }, 0); }
  function add(h, size) {
    size = size || '';
    var hit = bag.filter(function (i) { return i.h === h && i.size === size; })[0];
    if (hit) hit.qty++; else bag.push({ h: h, size: size, qty: 1 });
    save(); renderBag(); openLayer('cart');
    $$('.bagbtn').forEach(function (b) { b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump'); });
  }

  function renderBag() {
    var n = count(), sub = subtotal(), left = Math.max(0, FREE_SHIP - sub);
    $$('.bagn').forEach(function (b) { b.textContent = n; b.hidden = !n; });
    var lines = bag.map(function (i, k) {
      var p = by(i.h);
      return '<li class="line"><a class="line__img" href="' + href(p) + '" aria-hidden="true" tabindex="-1">' + thumb(p) + '</a>' +
        '<div><p class="line__t">' + name(p) + '</p><p class="line__s">' + (p.by ? 'by ' + p.by + ' · ' + i.size : 'Pack' + (i.size ? ' · ' + i.size : '')) + '</p>' +
        '<div class="qty"><button data-act="dec" data-i="' + k + '" aria-label="Decrease quantity">' + icon('minus') + '</button><span aria-label="Quantity">' + i.qty + '</span><button data-act="inc" data-i="' + k + '" aria-label="Increase quantity">' + icon('plus') + '</button></div></div>' +
        '<div class="line__r"><span class="price">' + money(i.qty * priceOf(p, i.size)) + '</span><button class="rm" data-act="rm" data-i="' + k + '">Remove</button></div></li>';
    }).join('');
    var other = scents.filter(function (p) { return !bag.some(function (i) { return i.h === p.h; }); })[0];
    $('#cart').innerHTML =
      '<div class="drawer__head"><p class="cap cap--gold">Your bag' + (n ? ' (' + n + ')' : '') + '</p><button class="iconbtn" data-close aria-label="Close bag">' + icon('close') + '</button></div>' +
      (bag.length
        ? '<div class="drawer__body"><div class="ship"><p>' + (left ? 'Add <strong>' + money(left) + '</strong> more for free AU shipping' : 'You have free AU shipping') + '</p><div class="ship__bar"><i style="width:' + Math.min(100, sub / FREE_SHIP * 100) + '%"></i></div></div>' +
          '<ul class="lines">' + lines + '</ul>' +
          (other ? '<div class="upsell"><p class="cap">Complete the collection</p><div class="upsell__row"><span class="line__img">' + thumb(other) + '</span><span class="upsell__t"><strong>' + other.title + '</strong><span class="muted">by ' + other.by + '</span></span><span class="upsell__b">' +
            other.sizes.map(function (z) { return '<button class="textbtn" data-add="' + other.h + '" data-size="' + z + '">+ ' + z + '</button>'; }).join('') + '</span></div></div>' : '') +
          '</div><div class="drawer__foot"><p class="sum"><span>Subtotal</span><span>' + money(sub) + '</span></p>' +
          '<button class="btn btn--gold btn--block" data-notice="checkout">Checkout ' + icon('arrow') + '</button>' +
          '<p class="tag" style="text-align:center">Secure checkout · Fast AU shipping</p></div>'
        : '<div class="drawer__body"><div class="empty"><p class="h h--m">Your bag is empty</p><p class="muted">Start with a signature scent.</p>' +
          scents.map(function (p) { return '<a class="btn btn--block" href="#product-' + p.h + '">Shop ' + p.title + ' ' + icon('arrow') + '</a>'; }).join('') + '</div></div>');
  }

  /* ---------- Wishlist ---------- */
  var WKEY = 'gscento-wish-v1', wish = [];
  try { var w = JSON.parse(localStorage.getItem(WKEY)); if (Array.isArray(w)) wish = w.filter(by); } catch (e) {}
  function heart(p) { return '<button class="wish" data-wish="' + p.h + '" aria-pressed="' + (wish.indexOf(p.h) > -1) + '" aria-label="Save ' + name(p) + ' to wishlist">' + icon('heart') + '</button>'; }
  function toggleWish(h) {
    var i = wish.indexOf(h); if (i > -1) wish.splice(i, 1); else wish.push(h);
    try { localStorage.setItem(WKEY, JSON.stringify(wish)); } catch (e) {}
    toast(i > -1 ? 'Removed from wishlist' : 'Saved to wishlist');
    if ((location.hash || '') === '#wishlist') return route();
    $$('[data-wish="' + h + '"]').forEach(function (b) { b.setAttribute('aria-pressed', i === -1); });
  }

  /* ---------- Search ---------- */
  var HELP = [['shipping delivery', 'Shipping', 'Tracked AU shipping in 2 to 5 business days. Free over $150.'], ['returns refund', 'Returns', 'Unopened items can be returned within 30 days.'], ['contact email phone help', 'Contact', 'Customer care opens with the store. Join the list and we will be in touch first.']];
  function searchResults(q) {
    q = q.trim().toLowerCase();
    if (!q) return '<p class="cap">Popular</p><div class="chips">' + ['OG', 'Ascend', 'Prosper', 'Legacy', 'Stand', 'Packs'].map(function (c) { return '<button class="chip" data-q="' + c + '">' + c + '</button>'; }).join('') + '</div>';
    var hits = PRODUCTS.filter(function (p) { return [p.title, p.by, p.sub, p.size, p.type, CATS[p.cat], p.type === 'pack' ? 'packs toiletry set' : '', p.type === 'scent' ? 'fragrance eau de parfum 10 ml 50 ml' : '', p.soon ? 'coming soon' : ''].join(' ').toLowerCase().indexOf(q) > -1; });
    var help = HELP.filter(function (x) { return (x[0] + ' ' + x[1]).toLowerCase().indexOf(q) > -1; });
    var total = hits.length + help.length;
    if (!total) return '<p class="muted">Nothing found for “' + q.replace(/[<>&]/g, '') + '”. Try OG, Ascend or packs.</p>';
    return '<p class="cap">' + total + ' result' + (total === 1 ? '' : 's') + '</p><div>' +
      hits.map(function (p) { return '<a class="hit" href="' + href(p) + '"><span class="line__img">' + thumb(p) + '</span><span><span class="line__t" style="display:block">' + name(p) + '</span><span class="line__s">' + (p.by ? 'by ' + p.by + ' · ' : '') + (p.soon ? 'Coming soon' : fromPrice(p)) + '</span></span>' + icon('arrow') + '</a>'; }).join('') +
      help.map(function (x) { return '<a class="hit hit--help" href="#faq"><span><span class="line__t" style="display:block">' + x[1] + '</span><span class="line__s">' + x[2] + '</span></span>' + icon('arrow') + '</a>'; }).join('') + '</div>';
  }
  function openSearch() {
    $('#search').innerHTML = '<div class="search__in"><form class="search__bar" id="search-form" role="search">' + icon('search') + '<label for="search-input" class="sr">Search GSCENTO</label><input id="search-input" type="search" placeholder="Search GSCENTO" autocomplete="off" data-autofocus><button type="button" class="iconbtn" data-close aria-label="Close search">' + icon('close') + '</button></form><div id="search-results">' + searchResults('') + '</div></div>';
    openLayer('search');
  }

  /* ---------- Layers ---------- */
  var openId = null, lastFocus = null;
  function openLayer(id) {
    if (openId === id) return;
    if (openId) hide(); else lastFocus = document.activeElement;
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
    checkout: ['Checkout', 'Checkout opens with the store launch. Your bag is saved on this device for when it does.'],
    soon: ['You’re on the list', 'We’ll let you know the moment this lands.'],
    account: ['Your account', 'Accounts open with the store launch, with order tracking and saved addresses.'],
    info: ['Contact', 'Customer care opens with the store launch. Join the list and we will be in touch first.']
  };
  function notice(k) {
    var n = NOTICES[k] || NOTICES.info;
    $('#notice').innerHTML = '<p class="cap cap--gold" id="notice-t">' + n[0] + '</p><p>' + n[1] + '</p><button class="btn btn--block" data-close>Close</button>';
    openLayer('notice');
  }
  var toastT;
  function toast(m) { var t = $('#toast'); t.textContent = m; t.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(function () { t.classList.remove('show'); }, 2600); }

  /* ---------- Chrome ---------- */
  var NAV = [['#shop-fragrance', 'Fragrance'], ['#shop-grooming', 'Grooming'], ['#shop-skin', 'Skin'], ['#shop-pack', 'Packs'], ['#story', 'Story']];
  function plRow(p) { return '<a class="plrow" href="#shop-player-' + p.h + '" style="--accent:' + p.accent + '"><img src="' + p.face + '" alt="" width="440" height="660"><span><strong>' + p.by + '</strong><em>' + p.title + '</em></span>' + icon('arrow') + '</a>'; }
  function chrome() {
    $('#header').innerHTML = '<div class="hdr__in">' +
      '<button class="iconbtn hdr__menu" data-open="nav" aria-label="Open menu">' + icon('menu') + '</button>' +
      '<a class="logo" href="#home" aria-label="GSCENTO home"><img src="img/wordmark-gold.png" alt="GSCENTO" width="800" height="102"></a>' +
      '<nav class="hdr__nav" aria-label="Primary"><div class="drop"><button class="navlink drop__btn" data-drop aria-haspopup="true" aria-expanded="false">Players ' + icon('chevron') + '</button><div class="drop__panel"><p class="cap cap--gold">Shop by player</p><div class="drop__grid">' + scents.map(plRow).join('') + '</div><a class="textbtn" href="#shop-fragrance">The Signature Collection ' + icon('arrow') + '</a></div></div>' + NAV.map(function (n) { return '<a class="navlink" href="' + n[0] + '">' + n[1] + '</a>'; }).join('') + '</nav>' +
      '<div class="hdr__util"><button class="iconbtn hdr__opt" data-open="search" aria-label="Search">' + icon('search') + '</button><button class="iconbtn hdr__opt" data-notice="account" aria-label="Account">' + icon('user') + '</button><a class="iconbtn hdr__opt" href="#wishlist" aria-label="Wishlist">' + icon('heart') + '</a><button class="iconbtn bagbtn" data-open="cart" aria-label="Open bag">' + icon('bag') + '<span class="bagn" hidden>0</span></button></div></div><i class="prog" id="prog"></i>';
    $('#nav').innerHTML = '<div class="drawer__head"><p class="cap cap--gold">Menu</p><button class="iconbtn" data-close aria-label="Close menu">' + icon('close') + '</button></div>' +
      '<div class="drawer__body"><p class="cap cap--gold">Shop by player</p><div class="navpl">' + scents.map(plRow).join('') + '</div><p class="cap cap--gold">Shop</p><nav class="navbig" aria-label="Mobile">' + [['#shop', 'Shop all']].concat(NAV.slice(0, 4)).concat([['#shop-merch', 'Merch'], NAV[4]]).map(function (n) { return '<a href="' + n[0] + '"><span>' + n[1] + '</span>' + icon('arrow') + '</a>'; }).join('') + '</nav>' +
      '<div style="display:grid;gap:10px"><a class="btn btn--block" href="#wishlist">' + icon('heart') + 'Wishlist</a><button class="btn btn--block" data-notice="account">' + icon('user') + 'Account</button></div><p class="cap">Skin · Grooming · Scent</p></div>';
    $('#tabbar').innerHTML = '<a href="#home">' + icon('home') + '<span>Home</span></a><a href="#shop">' + icon('grid') + '<span>Shop</span></a><button data-open="search">' + icon('search') + '<span>Search</span></button><a href="#wishlist">' + icon('heart') + '<span>Saved</span></a><button class="bagbtn" data-open="cart">' + icon('bag') + '<span>Bag</span><span class="bagn" hidden>0</span></button>';
    $('#footer').innerHTML = '<div class="wrap"><div class="ftr__grid"><div class="ftr__brand">' +
      '<img src="img/wordmark-gold.png" alt="GSCENTO" width="800" height="102"><p class="cap">Skin · Grooming · Scent</p>' +
      '<p class="muted" style="max-width:38ch">Be first to hear about new player scents, packs and the range to come.</p>' +
      '<form class="news" id="news"><label for="news-email" class="sr">Email address</label><input id="news-email" type="email" required placeholder="Email address" autocomplete="email"><button type="submit">Join</button></form></div>' +
      '<div class="ftr__cols"><div><h3>Shop</h3>' + scents.map(function (p) { return '<a href="#product-' + p.h + '">' + p.title + ' by ' + p.by + '</a>'; }).join('') + '<a href="#shop-pack">Packs</a><a href="#shop-grooming">Grooming</a><a href="#shop-skin">Skin</a><a href="#shop-merch">Merch</a></div>' +
      '<div><h3>GSCENTO</h3><a href="#story">Our story</a><button data-notice="info">Contact</button><button data-notice="account">Account</button></div>' +
      '<div><h3>Help</h3><a href="#faq">Shipping</a><a href="#faq">Returns</a><a href="#faq">FAQs</a></div></div></div>' +
      '<div class="ftr__base"><span>© GSCENTO. Australian owned.</span><span>Greatness has a scent.</span></div></div>';
  }

  /* ---------- Pieces ---------- */
  function trust() {
    return '<section class="trust light" aria-label="Why GSCENTO"><ul>' +
      [['truck', 'Fast AU shipping', 'Sent from Australia'], ['pin', 'Australian owned', 'Built on home soil'], ['diamond', 'Premium quality', 'Eau de parfum strength'], ['shield', 'Secure checkout', 'Protected payments']]
        .map(function (t) { return '<li>' + icon(t[0]) + '<span>' + t[1] + '<small>' + t[2] + '</small></span></li>'; }).join('') + '</ul></section>';
  }
  function sizeBtns(p, compact) {
    return '<div class="sizes' + (compact ? ' sizes--c' : '') + '">' + p.sizes.map(function (z) { return '<button class="sizebtn" data-add="' + p.h + '" data-size="' + z + '" aria-label="Add ' + p.title + ' ' + z + ' to bag"><b>' + z + '</b><span>' + (compact ? '' : money(p.prices[z]) + ' ') + icon('plus') + '</span></button>'; }).join('') + '</div>';
  }
  /* A player card: who he is, what he stands for, his scent, and a one-tap buy. */
  function scentCard(p) {
    return '<article class="pcard" style="--accent:' + p.accent + '">' + heart(p) + '<a class="pcard__duo" href="#product-' + p.h + '" aria-label="' + p.title + ' by ' + p.by + '"><span class="pcard__face"><img src="' + p.face + '" alt="' + p.by + '" width="440" height="660" loading="lazy"></span><span class="pcard__bottle"><img src="' + p.img + '" alt="' + p.title + ' eau de parfum bottle" width="900" height="1350" loading="lazy"></span></a>' +
      '<div class="pcard__body"><p class="cap pcard__by">' + p.by + '</p><h3 class="pcard__name"><a href="#product-' + p.h + '">' + p.title + '</a></h3><p class="pcard__persona">' + p.persona + '</p>' +
      '<p class="muted">' + p.stands + '</p>' + sizeBtns(p) + '<a class="textbtn" href="#shop-player-' + p.h + '">' + first(p) + '’s range ' + icon('arrow') + '</a></div></article>';
  }
  function players() {
    return '<div class="scents">' + scents.map(scentCard).join('') + '</div>';
  }
  /* Packs read as a list, not a card grid, so the page does not repeat itself. */
  function row(p) {
    return '<article class="row"><a class="row__img" href="' + href(p) + '" aria-label="' + name(p) + '">' + thumb(p) + '</a>' +
      '<div class="row__body"><h3 class="card__title"><a href="' + href(p) + '">' + p.title + '</a></h3>' + (p.size ? '<p class="row__size">' + p.size + '</p>' : '') + '<p class="card__sub">' + p.sub + '</p><p class="price">' + money(p.price) + (p.soon ? ' <span class="row__soon">Coming soon</span>' : '') + '</p></div>' +
      (p.soon ? '<button class="btn row__cta" data-notice="soon">' + icon('bell') + 'Notify me</button>' : p.choose ? '<a class="btn row__cta" href="' + href(p) + '">Choose scent</a>' : '<button class="btn btn--gold row__cta" data-add="' + p.h + '">Add to bag</button>') + '</article>';
  }
  function card(p) {
    var foot = p.soon ? '<button class="btn" data-notice="soon">' + icon('bell') + 'Notify me</button>'
      : p.type === 'scent' ? sizeBtns(p, true)
      : p.choose ? '<a class="btn" href="' + href(p) + '">Choose scent</a>'
      : '<button class="btn btn--gold" data-add="' + p.h + '">Add to bag</button>';
    return '<article class="card" style="--accent:' + (p.accent || 'var(--gold)') + '">' + heart(p) +
      '<a class="card__img" href="' + href(p) + '" aria-label="' + name(p) + '">' + art(p) + (p.soon ? '<span class="badge">Coming soon</span>' : '') + '</a>' +
      '<div class="card__body"><h3 class="card__title"><a href="' + href(p) + '">' + p.title + (p.size ? ' <span class="cap--gold">· ' + p.size + '</span>' : '') + '</a></h3><p class="card__sub">' + (p.by ? 'by ' + p.by : p.sub) + '</p><p class="price">' + fromPrice(p) + '</p></div>' +
      '<div class="card__foot">' + foot + '</div></article>';
  }
  /* Gold line work that draws itself in when its section comes into view. */
  function arcs() { return ''; }
  /* A sideways row: swipe on touch, drag or arrows with a mouse, and a line that shows how far along you are. */
  function rail(html) {
    return '<div class="railwrap"><div class="rail">' + html + '</div><div class="railnav"><button class="railbtn" data-rail="-1" aria-label="Previous items" disabled>' + icon('arrow') + '</button><i class="railbar"><i></i></i><button class="railbtn" data-rail="1" aria-label="Next items">' + icon('arrow') + '</button></div></div>';
  }
  function bindRails() {
    $$('.railwrap').forEach(function (w) {
      var r = w.querySelector('.rail'), bar = w.querySelector('.railbar i'), btns = w.querySelectorAll('.railbtn');
      var sync = function () {
        var max = r.scrollWidth - r.clientWidth, f = r.clientWidth / r.scrollWidth, at = max > 0 ? r.scrollLeft / max : 0;
        bar.style.width = Math.min(100, f * 100) + '%';
        bar.style.transform = 'translateX(' + (at * (1 - f) / f * 100).toFixed(2) + '%)';
        btns[0].disabled = at < 0.01; btns[1].disabled = at > 0.99 || max <= 0;
        w.classList.toggle('railwrap--fit', max <= 0);
      };
      r.addEventListener('scroll', sync, { passive: true });
      sync();
      /* Mouse drag */
      var down = false, sx = 0, sl = 0, moved = false;
      r.addEventListener('pointerdown', function (e) { if (e.pointerType !== 'mouse' || e.button !== 0) return; down = true; moved = false; sx = e.clientX; sl = r.scrollLeft; });
      window.addEventListener('pointermove', function (e) {
        if (!down) return;
        var dx = e.clientX - sx;
        if (!moved && Math.abs(dx) > 6) { moved = true; r.classList.add('drag'); }
        if (moved) r.scrollLeft = sl - dx;
      });
      window.addEventListener('pointerup', function () {
        if (!down) return; down = false;
        if (moved) setTimeout(function () { r.classList.remove('drag'); }, 0);
      });
      r.addEventListener('click', function (e) { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
      r.addEventListener('dragstart', function (e) { e.preventDefault(); });
    });
  }
  /* Gold type that draws itself in, then fills. */
  function drawn() {
    return '<svg class="drawn" viewBox="0 0 900 250" role="img" aria-label="Greatness has a scent."><defs><linearGradient id="gs" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#a47c2c"/><stop offset=".4" stop-color="#f3dc98"/><stop offset=".66" stop-color="#c9983c"/><stop offset="1" stop-color="#f6e3a8"/></linearGradient></defs>' +
      '<text x="458" y="100" text-anchor="middle">GREATNESS</text><text x="458" y="205" text-anchor="middle">HAS A SCENT.</text></svg>';
  }
  function cats() {
    var c = [['#shop-fragrance', 'Fragrance', 'Signature scents', 'img/t-fragrance.jpg'], ['#shop-grooming', 'Grooming', 'Hair · Beard · Body', 'img/t-grooming.jpg'], ['#shop-skin', 'Skin', 'Cleanse · Hydrate · Protect', 'img/t-skin.jpg']];
    return '<section class="tiles"><div class="wrap"><div class="tiles__g">' + c.map(function (x) {
      return '<a class="tile" href="' + x[0] + '"><img src="' + x[3] + '" alt="" loading="lazy"><span class="tile__t"><strong>' + x[1] + '</strong><span>' + x[2] + '</span></span>' + icon('arrow') + '</a>';
    }).join('') + '</div></div></section>';
  }
  function unbox() {
    return '<section class="sec light"><div class="wrap split split--flip"><div class="split__img"><img src="img/box.jpg" alt="GSCENTO OG in its black and gold presentation box" width="1100" height="1192"></div>' +
      '<div class="split__copy"><p class="cap cap--gold">The unboxing</p><hr class="rule"><h2 class="h h--l">Made to be opened</h2>' +
      '<p class="lede">Black, gold and signed by the player. Every signature fragrance arrives in its own presentation box, ready to gift or keep.</p>' +
      '<a class="btn btn--gold" href="#product-og">Shop OG ' + icon('arrow') + '</a></div></div></section>';
  }
  function acc(q, a, open) {
    return '<div class="acc' + (open ? ' open' : '') + '"><button class="acc__q" data-acc aria-expanded="' + !!open + '">' + q + ' ' + icon('chevron') + '</button><div class="acc__a"><div><p>' + a + '</p></div></div></div>';
  }
  function faq() {
    var q = [['How fast is shipping?', 'Orders are packed in Australia and sent with tracking. Most arrive in 2 to 5 business days, and orders over $150 ship free.'],
      ['What sizes do the scents come in?', 'Every signature scent comes in a 10 ml travel size and a 50 ml bottle.'],
      ['Can I return an order?', 'Yes. Unopened items can be returned within 30 days for a refund or an exchange.'],
      ['Which players have a scent?', 'Ascend by Isaiya Katoa, OG by Kodi Nikorima, Prosper by Jamayne Isaako and Legacy by Tyrone Peachey.']];
    return '<section class="sec light sec--alt" id="faq"><div class="wrap faq"><div class="split__copy faq__head"><p class="cap cap--gold">Good to know</p><hr class="rule"><h2 class="h h--l">Questions, answered</h2></div><div class="faq__list">' +
      q.map(function (x, i) { return acc(x[0], x[1], i === 0); }).join('') + '</div></div></section>';
  }
  function story(cut) {
    return '<section class="sec story2' + (cut ? ' has-cut' : '') + '"><div class="wrap story2__g"><div class="story2__lead"><p class="cap cap--gold">The GSCENTO story</p><hr class="rule">' +
      '<h2 class="story2__h">Built on <em>performance</em>, <em>discipline</em> and <em>individuality</em>.</h2><p class="story2__sign">Greatness has a scent.</p></div>' +
      '<div class="story2__body"><p class="lede">GSCENTO is a premium men’s fragrance, grooming and skincare brand created for the modern man, led by NRL athletes.</p>' +
      '<ol class="pillars"><li><span>01</span><strong>Performance</strong><p>Scents made to go the distance.</p></li><li><span>02</span><strong>Discipline</strong><p>A daily routine of skin, grooming and scent.</p></li><li><span>03</span><strong>Individuality</strong><p>Each player, his own signature.</p></li></ol>' +
      '<a class="btn" href="#story">Our story ' + icon('arrow') + '</a></div></div></section>';
  }
  function lineup(link) {
    return '<section class="sec sig has-cut" id="sig"><div class="wrap"><div class="sig__head"><p class="cap cap--gold">Shop by player</p><h2 class="h h--l">The Signature Collection</h2></div>' + players() +
      (link ? '<p class="sig__cta"><a class="btn btn--gold" href="#shop-fragrance">Shop the collection ' + icon('arrow') + '</a></p>' : '') + '</div></section>';
  }
  function meter(label, n, text) {
    var seg = ''; for (var i = 1; i <= 5; i++) seg += '<i' + (i <= n ? ' class="on"' : '') + '></i>';
    return '<div class="meter"><span class="cap">' + label + '</span><span class="meter__bar" role="img" aria-label="' + n + ' out of 5">' + seg + '</span><span class="muted">' + text + '</span></div>';
  }

  /* ---------- Views ---------- */
  /* The lineup: four players on one backdrop. Pick one and his story and scent open underneath while the others stay in view. */
  var picked = '', heroPlayed = false;
  function ppanel(p) {
    var f = first(p);
    return '<div class="pp" style="--accent:' + p.accent + '"><button class="iconbtn pp__x" data-pick="" aria-label="Close ' + p.by + '">' + icon('close') + '</button>' +
      '<div class="pp__who"><p class="cap pp__persona">' + p.persona + '</p><h2 class="pp__name">' + p.by + '</h2><p class="lede">' + p.stands + '</p><p class="pp__soon">' + f + '’s full story, in his own words, is coming soon.</p><a class="textbtn" href="#shop-player-' + p.h + '">' + f + '’s range ' + icon('arrow') + '</a></div>' +
      '<div class="pp__scent"><p class="cap">His signature scent</p><h3 class="pp__title">' + p.title + '</h3><p class="pp__mood">' + p.mood + '. Eau de parfum pour homme.</p>' +
      '<dl class="pp__notes">' + [['Top', p.notes.top], ['Heart', p.notes.heart], ['Base', p.notes.base]].map(function (x) { return '<div><dt>' + x[0] + '</dt><dd>' + x[1].join(', ') + '</dd></div>'; }).join('') + '</dl>' +
      sizeBtns(p) + '<a class="textbtn" href="#product-' + p.h + '">Discover ' + p.title + ' ' + icon('arrow') + '</a></div></div>';
  }
  function pick(h) {
    var hz = $('.hero2'); if (!hz) return;
    var was = picked, p = h && h !== picked ? by(h) : null;
    picked = p ? h : '';
    if (p) {
      $('#pp').innerHTML = '<div class="pp__clip">' + ppanel(p) + '</div>';
      $('.squad__shade').style.setProperty('--sx', (scents.indexOf(p) - 1.5) * 25 + 'cqw');
    }
    hz.classList.toggle('picked', !!p);
    $$('.squad__p').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.pick === picked); });
    if (p) {
      setTimeout(function () {
        var sq = $('.squad'); if (!sq || picked !== h) return;
        var top = sq.getBoundingClientRect().top, hd = $('#header').offsetHeight;
        if (top < hd - 2 || $('#pp').getBoundingClientRect().top > window.innerHeight * 0.72) window.scrollTo({ top: window.scrollY + top - hd, behavior: 'smooth' });
      }, 120);
    } else if (was) { var b = $('.squad__p[data-pick="' + was + '"]'); if (b && document.activeElement && document.activeElement.closest('.pp')) b.focus(); }
  }
  function hero() {
    return '<section class="hero2' + (heroPlayed ? ' still go' : '') + '"><i class="hero2__beams"></i><div class="squad"><div class="squad__in"><div class="squad__stage"><img class="squad__img" src="img/lineup.jpg" alt="" width="2048" height="740" loading="lazy"><i class="squad__shade"></i></div>' + scents.map(function (p, i) {
        var nm = p.by.split(' ');
        return '<button class="squad__p" data-pick="' + p.h + '" aria-pressed="false" aria-controls="pp" style="--accent:' + p.accent + ';--i:' + i + '" aria-label="' + p.by + ', ' + p.title + '"><img class="squad__face" src="img/f-' + p.h + '.jpg" alt="" width="328" height="660" loading="lazy"><img class="squad__bottle" src="img/' + p.h + '-cut.webp" alt="" width="540" height="892"><span class="squad__t"><small><span>' + nm[0] + '</span> <span>' + nm.slice(1).join(' ') + '</span></small><b>' + p.title + '</b></span></button>';
      }).join('') + '</div><p class="squad__hint">Choose your player ' + icon('chevron') + '</p></div>' +
      '<div class="hero2__swap"><div class="hero2__brand"><div class="hero2__copy"><img class="hero2__mark" src="img/wordmark-gold.png" alt="GSCENTO" width="800" height="102"><p class="cap">Skin · Grooming · Scent</p><h1 class="sr">Greatness has a scent.</h1>' + drawn() +
      '<div class="hero2__cta"><a class="btn btn--gold" href="#shop-fragrance">Shop the collection ' + icon('arrow') + '</a><a class="btn" href="#shop">Shop by player</a></div></div></div>' +
      '<div class="hero2__panel" id="pp" aria-live="polite"><div class="pp__clip"></div></div></div></section>';
  }
  /* The Players Collection stand, then the packs still to come. */
  function stand() {
    var a = by('stand-10'), b = by('stand-50');
    return '<section class="sec stand" id="stand"><div class="wrap stand__g"><a class="stand__img" href="' + href(a) + '" aria-label="Players Collection Stand"><img src="img/stand.jpg" alt="Ascend, OG, Prosper and Legacy on the black and gold Players Collection stand" width="1600" height="1280" loading="lazy"></a>' +
      '<div class="split__copy stand__copy"><p class="cap cap--gold">The Players Collection</p><hr class="rule"><h2 class="h h--l">A scent for each day</h2>' +
      '<p class="lede">All four signature scents on one display stand, made for the bedside table or the bathroom bench.</p>' +
      '<div class="sizes stand__buy">' + [a, b].map(function (p) { return '<button class="sizebtn" data-add="' + p.h + '" aria-label="Add the ' + p.size + ' Players Collection Stand to bag"><b>' + p.size + ' set</b><span>' + money(p.price) + ' ' + icon('plus') + '</span></button>'; }).join('') + '</div>' +
      '<a class="textbtn" href="' + href(a) + '">View the stand ' + icon('arrow') + '</a></div></div>' +
      '<div class="wrap stand__packs"><div class="sec__head"><div><p class="cap cap--gold">Kits and packs</p><h3 class="h h--m">Toiletry packs, on the way</h3></div><a class="textbtn" href="#shop-pack">View all packs ' + icon('arrow') + '</a></div>' +
      '<div class="rows rows--3">' + ofType('pack').filter(function (p) { return p.soon; }).map(row).join('') + '</div></div></section>';
  }
  function vHome() {
    var og = by('og');
    picked = '';
    return hero() + cats() + trust() + stand() + unbox() +
      '<section class="camp"><img src="img/hero.jpg" alt="Kodi Nikorima holding a bottle of GSCENTO OG" width="1136" height="1024"><div class="wrap"><div class="camp__copy"><p class="cap cap--gold">' + og.by + '</p><h2 class="h h--l">' + og.persona + '</h2><p class="lede">' + og.stands + ' Meet OG, the scent that started it.</p><div class="hero__cta"><a class="btn btn--gold" href="#product-og">Shop OG ' + icon('arrow') + '</a><a class="btn" href="#shop-player-og">Kodi’s range</a></div></div></div></section>' +
      story(true) +
      '<section class="sec light"><div class="wrap"><div class="sec__head"><div><p class="cap cap--gold">The range to come</p><h2 class="h h--l">More than a fragrance</h2><p class="lede">Merch, grooming and skin are on the way. Tap any piece and we will tell you the moment it lands.</p></div><a class="textbtn" href="#shop-merch">View all merch ' + icon('arrow') + '</a></div>' +
      rail(ofType('merch').concat(PRODUCTS.filter(function (p) { return p.cat === 'grooming' || p.cat === 'skin'; }).slice(0, 6)).map(card).join('')) + '</div></section>' +
      faq();
  }

  var TABS = [['all', 'All'], ['fragrance', 'Fragrance'], ['grooming', 'Grooming'], ['skin', 'Skin'], ['pack', 'Packs'], ['merch', 'Merch']];
  var shopTab = 'all', shopSort = 'featured', shopPlayer = '';
  function shopGrid() {
    var mine = function (p) { return !shopPlayer || p.h === shopPlayer || p.player === shopPlayer; };
    var list = PRODUCTS.filter(function (p) { return (shopTab === 'all' || p.cat === shopTab) && mine(p); });
    var low = function (p) { return p.prices ? p.prices[p.sizes[0]] : p.price; };
    if (shopSort !== 'featured') list = list.slice().sort(function (a, b) { return shopSort === 'low' ? low(a) - low(b) : low(b) - low(a); });
    var pl = by(shopPlayer);
    return '<div class="byp"><p class="cap">Shop by player</p><div class="byp__row">' + [{ h: '', by: 'All players' }].concat(scents).map(function (p) {
      return '<button class="pchip" data-player="' + p.h + '" aria-pressed="' + (shopPlayer === p.h) + '"' + (p.accent ? ' style="--accent:' + p.accent + '"' : '') + '>' + (p.face ? '<img src="' + p.face + '" alt="">' : '') + '<span>' + p.by + (p.title ? '<em>' + p.title + '</em>' : '') + '</span></button>';
    }).join('') + '</div></div>' +
      (pl ? '<div class="pban" style="--accent:' + pl.accent + '"><img src="' + pl.face + '" alt="' + pl.by + '" width="440" height="660"><div><p class="cap" style="color:var(--accent)">' + pl.persona + '</p><h2 class="pban__n">' + pl.by + '</h2><p class="muted">' + pl.stands + '</p><a class="textbtn" href="#product-' + pl.h + '">' + pl.title + ', his signature scent ' + icon('arrow') + '</a></div><img class="pban__b" src="img/' + pl.h + '-cut.webp" alt="" width="360" height="595"></div>' : '') +
      '<div class="tabs" role="group" aria-label="Filter products">' + TABS.map(function (t) {
      var c = PRODUCTS.filter(function (p) { return (t[0] === 'all' || p.cat === t[0]) && mine(p); }).length;
      return '<button class="tab" data-tab="' + t[0] + '" aria-pressed="' + (shopTab === t[0]) + '">' + t[1] + ' <span>' + c + '</span></button>';
    }).join('') + '</div>' +
      '<div class="toolbar"><p class="tag">' + list.length + ' item' + (list.length === 1 ? '' : 's') + (pl ? ' · ' + pl.by : '') + '</p><div class="sortp" role="group" aria-label="Sort products"><span class="tag">Sort</span>' + [['featured', 'Featured'], ['low', 'Price low'], ['high', 'Price high']].map(function (o) { return '<button class="sortb" data-sort="' + o[0] + '" aria-pressed="' + (shopSort === o[0]) + '">' + o[1] + '</button>'; }).join('') + '</div></div>' +
      (shopTab === 'fragrance' && !shopPlayer ? players() : list.length ? '<div class="grid">' + list.map(card).join('') + '</div>' : '<div class="empty"><p class="muted">Nothing here for this player yet.</p><button class="btn" data-tab="all">View everything</button></div>');
  }
  function vShop(tab, player) {
    shopTab = tab || 'all'; shopPlayer = player || '';
    return '<div class="wrap"><div class="pagehead"><nav class="crumbs" aria-label="Breadcrumb"><a href="#home">Home</a><span>/</span><span aria-current="page">Shop</span></nav><h1 class="h h--l">Shop GSCENTO</h1><p class="lede">Player signature scents and the Players Collection stand, with packs, grooming, skin and merch to come.</p></div>' +
      '<div id="shop-body" style="padding-bottom:clamp(56px,7vw,104px)">' + shopGrid() + '</div></div>';
  }

  var pd = { h: '', size: '' };
  function vProduct(h) {
    var p = by(h);
    if (!p) return vShop('all');
    var isScent = p.type === 'scent';
    pd = { h: h, size: isScent ? p.sizes[p.sizes.length - 1] : '' };
    var gallery = p.gallery || (p.img ? [p.img] : []);
    var others = PRODUCTS.filter(function (x) { return x.h !== h && (x.type === p.type || !x.soon); }).slice(0, 4);
    if (p.choose) pd.size = scents[0].title;
    var cta = p.soon
      ? '<button class="btn btn--gold btn--block" id="pdp-add" data-notice="soon">' + icon('bell') + 'Notify me when it lands</button>'
      : '<button class="btn btn--gold btn--block" id="pdp-add" data-act="pdp-add">Add to bag · <span data-price>' + money(priceOf(p, pd.size)) + '</span></button><button class="btn btn--block" data-act="pdp-buy">Buy it now</button>';
    var extra = p.inside ? '<details open><summary>What’s inside ' + icon('chevron') + '</summary><ul class="inside">' + p.inside.map(function (x) { return '<li>' + icon('check') + x + '</li>'; }).join('') + '</ul></details>'
      : isScent ? '<details><summary>About ' + p.by + ' ' + icon('chevron') + '</summary><p>' + p.stands + ' ' + p.line + '</p></details>'
      : '<details open><summary>Details ' + icon('chevron') + '</summary><p>' + p.sub + ' Full details land closer to launch.</p></details>';
    return '<div style="--accent:' + (p.accent || 'var(--gold)') + '"><div class="wrap pdp"><div class="pdp__gallery"><div class="pdp__main">' + heart(p) + (p.soon ? '<span class="badge">Coming soon</span>' : '') +
      (gallery.length ? '<img id="pdp-img"' + (p.pair ? ' class="pdp__wide" width="1600" height="1280"' : ' width="900" height="1350"') + ' src="' + gallery[0] + '" alt="' + name(p) + '">' : '<span class="gart gart--l"><img src="img/g.png" alt=""></span>') + '</div>' +
      (gallery.length > 1 ? '<div class="thumbs">' + gallery.map(function (g, i) { return '<button class="thumb" data-shot="' + i + '" aria-pressed="' + (i === 0) + '" aria-label="Show image ' + (i + 1) + '"><img src="' + g + '" alt=""></button>'; }).join('') + '</div>' : '') + '</div>' +
      '<div class="pdp__info"><nav class="crumbs" aria-label="Breadcrumb"><a href="#home">Home</a><span>/</span><a href="#shop-' + p.cat + '">' + CATS[p.cat] + '</a><span>/</span><span aria-current="page">' + name(p) + '</span></nav>' +
      '<p class="cap">' + (isScent ? 'Signature fragrance · ' + p.persona : p.soon ? 'Coming soon' : p.pair ? 'The Players Collection' : 'Pack') + '</p><h1 class="pdp__title' + (isScent ? '' : ' pdp__title--s') + '">' + p.title + (p.size ? ' <span>' + p.size + '</span>' : '') + '</h1>' +
      (isScent ? '<p class="cap" style="font-size:13px">by ' + p.by + '</p><p class="lede">' + p.mood + '. Eau de parfum pour homme, the signature scent of ' + p.by + '.</p>' : '<p class="lede">' + p.sub + '</p>') +
      '<p class="pdp__price"><span data-price>' + money(priceOf(p, pd.size)) + '</span> <span class="tag">AUD</span></p>' +
      (isScent ? '<fieldset class="fs"><legend class="cap">Size</legend><div class="opt">' +
        p.sizes.map(function (z, i) { return '<div><input type="radio" name="size" id="size-' + i + '" value="' + z + '"' + (z === pd.size ? ' checked' : '') + '><label for="size-' + i + '"><b>' + z + '</b><span>' + money(p.prices[z]) + '</span></label></div>'; }).join('') + '</div></fieldset>' : '') +
      (p.choose ? '<fieldset class="fs"><legend class="cap">Choose the scent</legend><div class="opt">' +
        scents.map(function (sc, i) { return '<div><input type="radio" name="size" id="size-' + i + '" value="' + sc.title + '"' + (i ? '' : ' checked') + '><label for="size-' + i + '"><b>' + sc.title + '</b><span>by ' + sc.by + '</span></label></div>'; }).join('') + '</div></fieldset>' : '') +
      (p.pair ? '<div class="pairs"><span class="cap">Size</span><span class="pairs__on">' + p.size + ' bottles · ' + money(p.price) + '</span><a class="pairs__alt" href="' + href(by(p.pair)) + '">' + by(p.pair).size + ' bottles · ' + money(by(p.pair).price) + '</a></div>' : '') +
      '<div class="buy">' + cta + '</div>' +
      '<ul class="assure"><li>' + icon('truck') + 'Fast AU shipping</li><li>' + icon('pin') + 'Australian owned</li><li>' + icon('shield') + 'Secure checkout</li></ul>' +
      '<div>' + extra + '<details><summary>Shipping and returns ' + icon('chevron') + '</summary><p>Tracked shipping across Australia in 2 to 5 business days, free on orders over $150. Unopened items can be returned within 30 days.</p></details></div>' +
      '</div></div>' +
      (isScent ? '<section class="sec sec--alt"><div class="wrap"><div class="sec__head"><div><p class="cap cap--gold">The scent</p><h2 class="h h--l">' + p.mood + '</h2></div></div>' +
        '<ol class="notes">' + [['Top', 'First impression', p.notes.top], ['Heart', 'The character', p.notes.heart], ['Base', 'What stays', p.notes.base]].map(function (n) { return '<li><p class="cap cap--gold">' + n[0] + '</p><strong>' + n[2].join('<br>') + '</strong><span class="muted">' + n[1] + '</span></li>'; }).join('') + '</ol>' +
        '<div class="meters">' + meter('Lasts', p.lasts, p.lasts > 4 ? 'All day' : 'Most of the day') + meter('Trail', p.trail, p.trail > 3 ? 'Noticed across the room' : 'Noticed up close') + '</div></div></section>' : '') +
      (isScent ? '<section class="sec pstory dw">' + arcs() + '<div class="wrap split"><div class="split__img">' + (p.photo ? '<img src="' + p.photo + '" alt="' + p.by + '" width="1136" height="1024">' : '<img class="facebig" src="' + p.face + '" alt="' + p.by + '" width="440" height="660">') + '</div>' +
        '<div class="split__copy"><p class="cap cap--gold">The player</p><hr class="rule"><h2 class="h h--l">' + p.by + ' <br><b class="gold">' + p.persona + '</b></h2>' +
        '<p class="lede">' + p.stands + ' ' + p.line + '</p><p class="pp__soon">' + first(p) + '’s full story, in his own words, is coming soon.</p>' +
        '<ul class="pfacts"><li><span class="cap">Signature scent</span><strong>' + p.title + '</strong></li><li><span class="cap">Character</span><strong>' + p.mood + '</strong></li><li><span class="cap">Sizes</span><strong>' + p.sizes.join(' · ') + '</strong></li></ul></div></div></section>' +
        '<section class="sec light"><div class="wrap"><div class="sec__head"><div><p class="cap cap--gold">' + p.by + '</p><h2 class="h h--l">The ' + p.title + ' range</h2><p class="lede">The same scent, carried through the rest of the routine.</p></div></div><div class="grid">' +
        PRODUCTS.filter(function (x) { return x.player === p.h; }).concat([by('stand-10'), by('stand-50')]).map(card).join('') + '</div></div></section>' : '') +
      '<section class="sec"><div class="wrap"><div class="sec__head"><div><p class="cap cap--gold">' + (isScent ? 'Shop by player' : 'Complete the set') + '</p><h2 class="h h--l">' + (isScent ? 'More of the collection' : 'Goes well with') + '</h2></div></div>' + (isScent ? '<div class="scents">' + scents.filter(function (x) { return x.h !== h; }).map(scentCard).join('') + '</div>' : '<div class="grid">' + others.map(card).join('') + '</div>') + '</div></section>' +
      '<div class="buybar" id="buybar"><div><strong>' + name(p) + '</strong><span class="muted">' + (isScent ? '<span data-size-label>' + pd.size + '</span> · ' : '') + '<span data-price>' + money(priceOf(p, pd.size)) + '</span></span></div>' +
      (p.soon ? '<button class="btn btn--gold" data-notice="soon">Notify me</button>' : '<button class="btn btn--gold" data-act="pdp-add">Add to bag</button>') + '</div></div>';
  }
  function vStory() {
    return story(false).replace('<a class="btn" href="#story">Our story ', '<a class="btn" href="#shop-fragrance">Shop by player ') +
      '<section class="band"><img src="img/campaign.jpg" alt="Kodi Nikorima holding a bottle of GSCENTO OG. Greatness has a scent." width="1536" height="1024"></section>' + lineup(true) + trust() + unbox();
  }
  function vWish() {
    var list = wish.map(by).filter(Boolean);
    return '<div class="wrap"><div class="pagehead"><nav class="crumbs" aria-label="Breadcrumb"><a href="#home">Home</a><span>/</span><span aria-current="page">Wishlist</span></nav><h1 class="h h--l">Your wishlist</h1></div><div style="padding-bottom:clamp(56px,7vw,104px)">' +
      (list.length ? '<div class="grid">' + list.map(card).join('') + '</div>' : '<div class="empty"><p class="muted">Nothing saved yet. Tap the heart on any product to keep it here.</p><a class="btn btn--gold" href="#shop">Shop the scents ' + icon('arrow') + '</a></div>') + '</div></div>';
  }

  /* ---------- Scroll reveals. Content stays visible if the observer is missing. ---------- */
  var rio;
  function reveal() {
    if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion:reduce)').matches) return;
    if (rio) rio.disconnect();
    document.documentElement.classList.add('anim');
    /* Start a little before the element enters, so it is already easing in as it arrives. */
    rio = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        var el = e.target; el.classList.add('in', 'seen'); rio.unobserve(el);
        setTimeout(function () { el.classList.remove('rv', 'rvc', 'in'); el.style.removeProperty('--d'); }, 2000);
      });
    }, { rootMargin: '0px 0px 8% 0px', threshold: 0 });
    var side = function (el) { var p = el.parentNode; return p && p.classList && (p.classList.contains('rail') || (p.classList.contains('scents') && window.innerWidth < 760)); };
    $$('.rail,.scents').forEach(function (el) { if (el.classList.contains('rail') || window.innerWidth < 760) { el.classList.add('rv'); rio.observe(el); } });
    $$('.sec__head,.sig__head,.pcard,.card,.row,.tile,.camp__copy>*,.split__copy>*,.story2__lead>*,.story2__body>.lede,.story2__body>.btn,.pillars li,.notes li,.meter,.faq .acc,.pdp__info>*,.pfacts li,.sig__cta').forEach(function (el) {
      if (side(el)) return;
      var sib = el.parentNode ? Array.prototype.indexOf.call(el.parentNode.children, el) : 0;
      el.style.setProperty('--d', Math.min(sib, 4) * 60 + 'ms'); el.classList.add('rv'); rio.observe(el);
    });
    $$('.band,.split__img,.pdp__main').forEach(function (el) { el.classList.add('rvc'); rio.observe(el); });
    $$('.dw,.trust li,.drawn').forEach(function (el) { rio.observe(el); });
  }

  /* ---------- Router ---------- */
  var io, splashUp = false;
  function route() {
    if (openId) closeLayer();
    $$('.drop').forEach(function (d) { d.classList.remove('open'); d.classList.add('shut'); var b = d.querySelector('[data-drop]'); if (b) b.setAttribute('aria-expanded', 'false'); if (d.contains(document.activeElement)) document.activeElement.blur(); });
    var r = (location.hash || '#home').slice(1), html, title = 'GSCENTO | Greatness has a scent';
    if (r.indexOf('product-') === 0) { html = vProduct(r.slice(8)); var p = by(r.slice(8)); if (p) title = name(p) + ' | GSCENTO'; }
    else if (r === 'shop') html = vShop('all');
    else if (r.indexOf('shop-player-') === 0) { var pl = by(r.slice(12)); html = vShop('all', pl ? pl.h : ''); if (pl) title = pl.by + ' | GSCENTO'; }
    else if (r.indexOf('shop-') === 0) html = vShop(TABS.some(function (t) { return t[0] === r.slice(5); }) ? r.slice(5) : 'all');
    else if (r === 'wishlist') { html = vWish(); title = 'Wishlist | GSCENTO'; }
    else if (r === 'story') { html = vStory(); title = 'Our Story | GSCENTO'; }
    else { var toFaq = r === 'faq'; r = 'home'; html = vHome(); }
    var app = $('#app');
    app.innerHTML = html;
    app.classList.remove('enter'); void app.offsetWidth; app.classList.add('enter');
    document.title = title;
    $$('a.navlink,.tabbar a').forEach(function (a) {
      var t = a.getAttribute('href').slice(1), on = t === r || (t === 'shop' && r.indexOf('shop-') === 0 && !$('.navlink[href="#' + r + '"]')) || (a.parentNode.id === 'tabbar' && t === 'shop' && (r.indexOf('shop') === 0 || r.indexOf('product-') === 0));
      if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    window.scrollTo(0, 0);
    reveal();
    bindRails();
    var hz = $('.hero2');
    if (hz && !splashUp) { heroPlayed = true; requestAnimationFrame(function () { requestAnimationFrame(function () { hz.classList.add('go'); }); }); }
    if (toFaq) { var fq = $('#faq'); if (fq) fq.scrollIntoView(); }
    if (io) io.disconnect();
    var addBtn = $('#pdp-add'), bar = $('#buybar');
    if (addBtn && bar && 'IntersectionObserver' in window) {
      io = new IntersectionObserver(function (e) { bar.classList.toggle('show', !e[0].isIntersecting && e[0].boundingClientRect.top < 0); });
      io.observe(addBtn);
    }
  }

  /* ---------- Events ---------- */
  document.addEventListener('click', function (e) {
    var dr = e.target.closest('.drop'); $$('.drop.open').forEach(function (d) { if (d !== dr) d.classList.remove('open'); });
    var t = e.target.closest('[data-pick],[data-acc],[data-rail],[data-sort],[data-drop],[data-wish],[data-q],[data-add],[data-player],[data-open],[data-close],[data-act],[data-notice],[data-tab],[data-shot]');
    if (!t) return;
    if (t.hasAttribute('data-pick')) { pick(t.dataset.pick); return; }
    if (t.hasAttribute('data-acc')) { t.setAttribute('aria-expanded', t.parentNode.classList.toggle('open')); return; }
    if (t.dataset.rail) { var rl = t.closest('.railwrap').querySelector('.rail'); rl.scrollBy({ left: +t.dataset.rail * rl.clientWidth * 0.82, behavior: 'smooth' }); return; }
    if (t.dataset.sort) { shopSort = t.dataset.sort; $('#shop-body').innerHTML = shopGrid(); var sb = $('[data-sort="' + shopSort + '"]'); if (sb) sb.focus(); return; }
    if (t.hasAttribute('data-drop')) { var dp = t.parentNode; dp.classList.remove('shut'); t.setAttribute('aria-expanded', dp.classList.toggle('open')); return; }
    if (t.dataset.wish) { e.preventDefault(); return toggleWish(t.dataset.wish); }
    if (t.dataset.q) { var si = $('#search-input'); si.value = t.dataset.q; $('#search-results').innerHTML = searchResults(si.value); return si.focus(); }
    if (t.dataset.add) return add(t.dataset.add, t.dataset.size);
    if (t.hasAttribute('data-player')) { shopPlayer = t.dataset.player; $('#shop-body').innerHTML = shopGrid(); reveal(); return; }
    if (t.dataset.act === 'to-sig') { var sg = $('#sig'); if (sg) sg.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
    if (t.dataset.open === 'search') return openSearch();
    if (t.dataset.open) { if (t.dataset.open === 'cart') renderBag(); return openLayer(t.dataset.open); }
    if (t.hasAttribute('data-close')) return closeLayer();
    var a = t.dataset.act, i = +t.dataset.i;
    if (a === 'pdp-add' || a === 'pdp-buy') return add(pd.h, pd.size);
    if (a === 'inc') { bag[i].qty++; save(); return renderBag(); }
    if (a === 'dec') { bag[i].qty--; if (bag[i].qty < 1) bag.splice(i, 1); save(); return renderBag(); }
    if (a === 'rm') { bag.splice(i, 1); save(); return renderBag(); }
    if (t.dataset.notice) return notice(t.dataset.notice);
    if (t.dataset.tab) { shopTab = t.dataset.tab; $('#shop-body').innerHTML = shopGrid(); reveal(); var f = $('[data-tab="' + shopTab + '"]'); if (f) f.focus(); return; }
    if (t.dataset.shot) {
      var p = by(pd.h); $('#pdp-img').src = p.gallery[+t.dataset.shot];
      $$('.thumb').forEach(function (b, k) { b.setAttribute('aria-pressed', k === +t.dataset.shot); });
    }
  });
  document.addEventListener('change', function (e) {
    if (e.target.name === 'size') {
      pd.size = e.target.value; var p = by(pd.h);
      $$('[data-size-label]').forEach(function (n) { n.textContent = pd.size; });
      $$('[data-price]').forEach(function (n) { n.textContent = money(priceOf(p, pd.size)); });
    }
    if (e.target.id === 'sort') { shopSort = e.target.value; $('#shop-body').innerHTML = shopGrid(); $('#sort').focus(); }
  });
  document.addEventListener('input', function (e) { if (e.target.id === 'search-input') $('#search-results').innerHTML = searchResults(e.target.value); });
  document.addEventListener('submit', function (e) {
    e.preventDefault();
    if (e.target.id === 'news') { e.target.reset(); toast('Thanks. You’re on the list.'); }
  });
  document.addEventListener('keydown', function (e) { if (e.key !== 'Escape') return; if (openId) closeLayer(); else if (picked) pick(''); });
  window.addEventListener('hashchange', route);

  /* Scroll progress line under the header, and a slow drift on the hero photo */
  var ticking = false;
  window.addEventListener('scroll', function () {
    if (ticking) return; ticking = true;
    requestAnimationFrame(function () {
      var y = window.scrollY, max = document.documentElement.scrollHeight - window.innerHeight, pr = $('#prog'), ph = null;
      if (pr) pr.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, y / max) : 0) + ')';
      if (ph && y < 1000) ph.style.translate = '0 ' + (y * 0.06).toFixed(1) + 'px';
      ticking = false;
    });
  }, { passive: true });

  /* Splash: shown once per visit, then lifted. CSS removes it by itself if this never runs.
     The hero holds its entrance until the splash starts to lift. */
  var sp = $('#splash');
  if (sp) {
    var seen = false; try { seen = sessionStorage.getItem('gscento-splash'); sessionStorage.setItem('gscento-splash', '1'); } catch (e) {}
    if (seen) sp.remove();
    else {
      splashUp = true;
      setTimeout(function () {
        sp.classList.add('done'); splashUp = false;
        var hz = $('.hero2'); if (hz) { hz.classList.add('go'); heroPlayed = true; }
        setTimeout(function () { sp.remove(); }, 1000);
      }, 1900);
    }
  }
  chrome(); renderBag(); route();
  $$('.drop').forEach(function (d) { d.addEventListener('mouseleave', function () { d.classList.remove('shut'); }); d.addEventListener('mouseenter', function () { d.classList.remove('shut'); }); });
})();
