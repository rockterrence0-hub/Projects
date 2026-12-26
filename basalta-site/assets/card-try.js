// "Try it with your own name" on /digital-business-card/, and the details form after checkout.
// Picks never leave this browser tab and never go in the web address. history.state brings them back after a reload.
// Pressing "Order this card" keeps them (sessionStorage) to fill in the details form on /digital-business-card/thanks/.
(function () {
  var KEY = 'basalta-card';
  var COLOURS = { forest: 'Forest and sand', midnight: 'Midnight and lime', plum: 'Plum and gold', wine: 'Wine and blush', slate: 'Slate and copper', teal: 'Teal and coral' };
  var OPENINGS = { rise: 'soft', branch: 'growing branch', circuit: 'circuit', honey: 'honeycomb' };
  var OPENING_NAMES = { rise: 'Soft rise', branch: 'Growing branch', circuit: 'Circuit', honey: 'Honeycomb' };
  var LINKS = { call: 'Call', email: 'Email', book: 'Book', web: 'Website', pin: 'Directions', star: 'Reviews', instagram: 'Instagram', facebook: 'Facebook', linkedin: 'LinkedIn', tiktok: 'TikTok', youtube: 'YouTube', whatsapp: 'WhatsApp' };
  var USUAL = ['call', 'email', 'book', 'web', 'instagram', 'facebook'], MOST = 10;
  var FOR_BUSINESS = ['book', 'pin', 'star']; // a personal card has no booking, directions or reviews
  function fit(list, personal) { return list.filter(function (k) { return !personal || FOR_BUSINESS.indexOf(k) < 0; }).slice(0, MOST); }
  function has(o, k) { return Object.prototype.hasOwnProperty.call(o, k); }
  function text(v, max) { return typeof v === 'string' ? v.replace(/\s+/g, ' ').trim().slice(0, max) : ''; }
  function forget() { try { sessionStorage.removeItem(KEY); } catch (e) {} }
  // Links in the order they were picked. Older picks without any start with the usual six.
  function linked(v) { return Array.isArray(v) ? v.filter(function (k, i) { return typeof k === 'string' && has(LINKS, k) && v.indexOf(k) === i; }) : USUAL.slice(); }
  function clean(k) { return k && has(COLOURS, k.colour) && has(OPENINGS, k.opening) ? { kind: k.kind === 'personal' ? 'personal' : 'business', name: text(k.name, 60), trade: text(k.trade, 50), colour: k.colour, opening: k.opening, links: linked(k.links) } : null; }
  function kept() { try { return clean(JSON.parse(sessionStorage.getItem(KEY))); } catch (e) { return null; } }

  // The details form after checkout: start with what they tried, only in boxes that are still empty.
  var note = document.querySelector('[data-card-from]');
  if (note) {
    // A personal checkout comes back with ?card=personal. Business checkouts don't say, so a personal try left in this tab doesn't settle it: they choose.
    var pick = kept(), form = note.closest('form'), types = form.querySelectorAll('input[name="card_type"]');
    var paid = /[?&]card=(personal|business)\b/.exec(location.search), kind = paid ? paid[1] : pick && pick.kind === 'business' ? 'business' : '';
    var box = {}, put = null;
    ['name', 'title', 'first_links', 'message', 'card_colour', 'card_opening'].forEach(function (k) { box[k] = document.getElementById('d-' + k); });
    // What the card they tried puts in each box. It follows the card type.
    var tried = function (me) {
      return { name: pick.name, title: pick.trade, first_links: fit(pick.links, me).map(function (k) { return LINKS[k]; }).join(', '),
        message: me ? '' : 'The card I tried: ' + COLOURS[pick.colour] + ', with the ' + OPENINGS[pick.opening] + ' opening' + (pick.opening === 'rise' ? '' : ' (signature motion)') + '.\n',
        card_colour: me ? COLOURS[pick.colour] : '', card_opening: me ? OPENING_NAMES[pick.opening] : '' };
    };
    // Boxes for the other card type are switched off, so they send nothing. Boxes someone has edited are left alone.
    var sort = function (e) {
      var now = form.querySelector('input[name="card_type"]:checked');
      if (!now && kind) { now = types[kind === 'personal' ? 1 : 0]; now.checked = true; }
      var me = !!now && now.value === 'Personal';
      form.querySelectorAll('.only-business input').forEach(function (i) { i.disabled = me; });
      form.querySelectorAll('.only-personal select').forEach(function (i) { i.disabled = !me; });
      if (!pick) return;
      var next = tried(me), old = put;
      Object.keys(box).forEach(function (k) { if (old && box[k].value === old[k] || (!e || e.type !== 'change') && !box[k].value.trim()) box[k].value = next[k]; });
      put = next;
      note.hidden = false;
    };
    types.forEach(function (r) { r.addEventListener('change', sort); });
    sort();
    window.addEventListener('pageshow', sort);
    if (!pick) return;
    if (fit(pick.links, kind === 'personal').some(function (k) { return ['linkedin', 'tiktok', 'youtube', 'whatsapp', 'pin', 'star'].indexOf(k) > -1; })) document.querySelector('.d-more').open = true;
    note.querySelector('button').addEventListener('click', function () {
      forget();
      Object.keys(box).forEach(function (k) { if (box[k].value === put[k]) box[k].value = ''; });
      pick = null;
      note.hidden = true;
      box.name.focus();
    });
    return;
  }

  var tool = document.querySelector('[data-tc]');
  if (!tool) return;
  tool.hidden = false;
  document.querySelector('[data-tc-nojs]').hidden = true;
  var $ = function (s) { return tool.querySelector(s); };
  var name = $('#tc-name'), trade = $('#tc-trade'), card = $('.tc-card'), order = $('[data-tc-order]'), said = $('.tc-note'), icons = $('.lk'), links = USUAL.slice(), HINT = $('[data-tc-hint]').textContent;
  var SHAPES = { rise: 'disc', branch: 'disc', circuit: 'key', honey: 'hex' };
  var still = window.matchMedia('(prefers-reduced-motion: reduce)');
  function chosen(group) { return $('input[name="' + group + '"]:checked').value; }

  function initials(s) {
    var words = s.split(/[\s-]+/).map(function (w) { return (w.normalize('NFC').match(/[\p{L}\p{N}]/u) || [''])[0]; }).filter(Boolean);
    if (!words.length) return 'You';
    return (words[0] + (words.length > 1 ? words[words.length - 1] : '')).toLocaleUpperCase('en-CA');
  }
  // Each opening has its own icon shape. The marks and shapes wait in the page as templates.
  function part(kind, k) { return $('template[data-' + kind + '="' + k + '"]').innerHTML; }
  function mine() { return chosen('tc-kind') === 'personal'; }
  function showLinks() {
    var on = fit(links, mine());
    var tile = part('tile', SHAPES[chosen('tc-open')]);
    icons.className = 'lk tu u4 lk-' + SHAPES[chosen('tc-open')];
    icons.setAttribute('data-n', on.length);
    icons.innerHTML = on.map(function (k, i) { return '<li style="--i:' + i + '"><span class="lk-i"><span class="lk-t">' + tile + part('mark', k) + '</span><span class="lk-w">' + LINKS[k] + '</span></span></li>'; }).join('');
    tool.querySelectorAll('input[name="tc-link"]').forEach(function (b) {
      var at = on.indexOf(b.value);
      b.parentNode.hidden = mine() && FOR_BUSINESS.indexOf(b.value) > -1;
      b.checked = at > -1;
      b.disabled = at < 0 && on.length >= MOST;
      b.parentNode.querySelector('.tc-n').textContent = at < 0 ? '' : at + 1;
    });
  }
  function show() {
    showLinks();
    var n = text(name.value, 60), t = text(trade.value, 50), o = chosen('tc-open'), me = mine(), on = fit(links, me), extra = !me && o !== 'rise', price = me ? '$99' : extra ? '$349' : '$249';
    tool.querySelectorAll('input[name="tc-open"]').forEach(function (r) { r.parentNode.querySelector('small').textContent = me || r.value === 'rise' ? 'Included' : '$100 more'; });
    $('[data-tc-hint]').textContent = me ? 'All four are included on a personal card, just as you see them here.' : HINT;
    $('[data-tc-year]').textContent = me ? '$29' : '$49';
    $('[data-tc-most]').textContent = me ? 'Pick as many as you like.' : 'Up to ten.';
    card.setAttribute('data-c', chosen('tc-colour'));
    card.setAttribute('data-o', o);
    $('.tc-name').textContent = n || 'Your name';
    $('.tc-name').setAttribute('data-size', n.length > 36 ? 'xs' : n.length > 22 ? 's' : n.length > 13 ? 'm' : 'l');
    $('.tc-role').textContent = t || 'What you do';
    $('.tc-mono').textContent = initials(n);
    card.setAttribute('aria-label', 'A preview of a digital card for ' + (n || 'you') + (t ? ', ' + t : '') + ', in ' + COLOURS[chosen('tc-colour')].toLowerCase() + (on.length ? ', with icons for ' + on.map(function (k) { return LINKS[k]; }).join(', ') : ''));
    if ($('[data-tc-amt]').textContent !== price) $('[data-tc-amt]').textContent = price;
    $('[data-tc-what]').textContent = (me ? 'Your personal card in this colour, with this opening and your photo, ' : extra ? 'Your business card with signature motion, ' : 'Your business card with the soft opening, ') + 'your QR code files and the first year of hosting and updates.';
    order.textContent = 'Order this card, ' + price;
    order.setAttribute('href', order.getAttribute(me ? 'data-pay-personal' : extra ? 'data-pay-motion' : 'data-pay'));
  }
  function play() {
    if (still.matches) { said.textContent = 'Your device asks for less motion, so your card shows already open.'; return; }
    card.classList.remove('go'); void card.offsetWidth; card.classList.add('go');
  }

  function picks() { return { kind: chosen('tc-kind'), name: text(name.value, 60), trade: text(trade.value, 50), colour: chosen('tc-colour'), opening: chosen('tc-open'), links: links.slice() }; }
  function keep() { try { sessionStorage.setItem(KEY, JSON.stringify(picks())); } catch (e) {} }
  function remember() { try { history.replaceState({ card: picks() }, ''); } catch (e) {} }
  // Someone who came back from checkout and changed their mind: keep the newer picks, not the old ones.
  function changed() { show(); remember(); if (kept()) keep(); }

  [name, trade].forEach(function (i) { i.addEventListener('input', changed); });
  tool.querySelectorAll('input[type=radio]').forEach(function (r) {
    r.addEventListener('change', function () { if (r.name === 'tc-kind' && !mine()) links = fit(links, false); changed(); if (r.name === 'tc-open') play(); });
  });
  tool.querySelectorAll('input[name="tc-link"]').forEach(function (b) {
    b.addEventListener('change', function () {
      links = links.filter(function (k) { return k !== b.value; });
      if (b.checked && fit(links, mine()).length < MOST) links.push(b.value);
      card.classList.remove('go'); // so new icons show at once, without waiting for the opening
      changed();
    });
  });
  $('.tc-play').addEventListener('click', function () {
    var b = card.getBoundingClientRect();
    if (b.top < 60 || b.bottom > window.innerHeight + 40) {
      $('.tc-stage').scrollIntoView({ behavior: still.matches ? 'auto' : 'smooth', block: 'center' });
      card.classList.remove('go');
      setTimeout(play, still.matches ? 0 : 550);
    } else play();
  });
  // "Try yours first" beside the personal card starts the tool as a personal card.
  document.querySelectorAll('[data-tc-for]').forEach(function (a) { a.addEventListener('click', function () { $('input[name="tc-kind"][value="' + a.getAttribute('data-tc-for') + '"]').checked = true; changed(); }); });
  order.addEventListener('click', keep);
  // Ordering from another button on the page is a plain order, so drop picks from an earlier try.
  document.querySelectorAll('a[href*="/digital-business-card/pay"]').forEach(function (a) { if (a !== order) a.addEventListener('click', forget); });

  // Reload or Back: put the picks back.
  function restore() {
    var k = clean(history.state && history.state.card) || (name.value || trade.value ? null : kept());
    if (k) {
      name.value = k.name; trade.value = k.trade; links = k.kind === 'personal' ? k.links : fit(k.links, false);
      $('input[name="tc-kind"][value="' + k.kind + '"]').checked = true;
      $('input[name="tc-colour"][value="' + k.colour + '"]').checked = true;
      $('input[name="tc-open"][value="' + k.opening + '"]').checked = true;
    }
    show();
  }
  window.addEventListener('pageshow', restore);
  window.addEventListener('hashchange', remember);
  restore();
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (en) { if (en[0].isIntersecting) { io.disconnect(); if (!still.matches) play(); } }, { threshold: 0.4 });
    io.observe(card);
  }
})();
