(function () {
  // Close the phone menu after choosing a link, or on Escape.
  document.querySelectorAll('.menu-panel a').forEach(function (a) {
    a.addEventListener('click', function () { a.closest('details').removeAttribute('open'); });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    var m = document.querySelector('.menu[open]');
    if (m) { m.removeAttribute('open'); m.querySelector('summary').focus(); }
  });

  // Pinned phone button: hidden while the hero buttons or the form are on screen.
  var cta = document.querySelector('.mobile-cta');
  if (!cta || !('IntersectionObserver' in window)) return;
  document.body.classList.add('has-cta');
  var watched = document.querySelectorAll('[data-hide-cta]');
  var visible = new Set();
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) { en.isIntersecting ? visible.add(en.target) : visible.delete(en.target); });
    cta.classList.toggle('hide', visible.size > 0);
  });
  watched.forEach(function (el) { io.observe(el); });
})();

// Demo video Pause/Play button (WCAG 2.2.2); starts paused for reduced motion.
(function () {
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('.vid-toggle').forEach(function (b) {
    var v = b.parentNode.querySelector('video');
    function sync() { var p = v.paused; b.textContent = p ? 'Play' : 'Pause'; b.setAttribute('aria-label', p ? 'Play video' : 'Pause video'); }
    if (reduce) { v.removeAttribute('autoplay'); v.pause(); }
    b.addEventListener('click', function () { v.paused ? v.play() : v.pause(); });
    v.addEventListener('play', sync); v.addEventListener('pause', sync); sync();
  });
})();

// Hero animation (storyboard A): play when the scene is on screen; Replay restarts it.
(function () {
  var scene = document.querySelector('.scene.intro');
  if (!scene) return;
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var btn = document.querySelector('.replay');
  if (reduce) return;
  var timer;
  function play() {
    scene.classList.remove('go'); void scene.offsetWidth; scene.classList.add('go');
    if (btn) { btn.hidden = true; clearTimeout(timer); timer = setTimeout(function () { btn.hidden = false; }, 14500); }
  }
  if (btn) btn.addEventListener('click', function () {
    scene.classList.remove('intro'); void scene.offsetWidth; scene.classList.add('intro'); play();
  });
  if (!('IntersectionObserver' in window)) { play(); return; }
  var io = new IntersectionObserver(function (en) {
    if (en[0].isIntersecting) { io.disconnect(); play(); }
  }, { threshold: 0.35 });
  io.observe(scene);
})();

// Doula Ledger day in the life (storyboard B): autoplay with Pause/Play on wide screens, scroll-paced on phones.
(function () {
  var day = document.querySelector('[data-day]');
  if (!day) return;
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var narrow = window.matchMedia('(max-width: 860px)');
  var layers = day.querySelectorAll('.ds');
  var steps = day.querySelectorAll('.day-steps button');
  var clock = day.querySelector('.day-clock');
  var cap = day.querySelector('.day-cap');
  var toggle = day.querySelector('.day-toggle');
  var endLink = day.querySelector('.day-end a');
  var screen = day.querySelector('.dscreen');
  var dur = [4, 4.5, 4, 4, 5, 5, 5, 4.5, 5, 2, 5];
  var cur = -1, timer = null, playing = !reduce, visible = false;

  // Scale the 390 px rebuilt screens to the phone's real width.
  function fit() { day.style.setProperty('--k', (screen.clientWidth / 390).toFixed(4)); }
  if ('ResizeObserver' in window) new ResizeObserver(fit).observe(screen); else fit();
  layers.forEach(function (l) { l.style.setProperty('--o', l.dataset.o || '50% 50%'); });

  function money(n, cents) { return '$' + n.toLocaleString('en-CA', cents ? { minimumFractionDigits: 2, maximumFractionDigits: 2 } : {}); }
  function countUp(el) {
    var a = +el.dataset.count, b = +el.dataset.to, cents = el.hasAttribute('data-money'), t0 = null;
    if (reduce) { el.textContent = money(b, cents); return; }
    el.textContent = money(a, cents);
    setTimeout(function () {
      requestAnimationFrame(function f(t) {
        if (!t0) t0 = t; var p = Math.min(1, (t - t0) / 1100), e = 1 - Math.pow(1 - p, 3);
        el.textContent = money(Math.round(a + (b - a) * e), cents);
        if (p < 1) requestAnimationFrame(f);
      });
    }, 1200);
  }

  function show(i) {
    if (i === cur) return;
    var prev = cur; cur = i;
    steps.forEach(function (b, k) { if (k === i) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current'); });
    // phone: flip for the back (9), fade out for the end card (10)
    day.classList.toggle('flip', i >= 9);
    day.classList.toggle('end', i === 10);
    if (endLink) endLink.tabIndex = i === 10 ? 0 : -1;
    if (i === 0 && !reduce) { day.classList.remove('buzz'); void day.offsetWidth; day.classList.add('buzz'); }
    if (i < 9) {
      layers.forEach(function (l, k) { l.classList.remove('was'); if (k !== i) l.classList.remove('on', 'in'); });
      if (prev >= 0 && prev < 9 && prev !== i) layers[prev].classList.add('was');
      var L = layers[i];
      L.classList.remove('on', 'in'); void L.offsetWidth;
      L.classList.add('on'); if (!reduce && prev >= 0) L.classList.add('in');
      L.querySelectorAll('[data-count]').forEach(countUp);
    }
    var t = steps[i].querySelector('.dt').textContent.trim();
    if (clock.textContent !== t && t) { clock.textContent = t; if (!reduce) { clock.classList.remove('roll'); void clock.offsetWidth; clock.classList.add('roll'); } }
    clock.style.visibility = t ? 'visible' : 'hidden';
    var words = steps[i].querySelector('.dc').textContent.trim().split(/\s+/);
    cap.innerHTML = '';
    words.forEach(function (w, k) { var s = document.createElement('span'); s.className = 'w'; s.textContent = w; s.style.animationDelay = (reduce ? 0 : k * 0.07) + 's'; cap.appendChild(s); cap.appendChild(document.createTextNode(' ')); });
  }

  function schedule() {
    clearTimeout(timer);
    if (!playing || !visible || narrow.matches) return;
    timer = setTimeout(function () { show((cur + 1) % layersCount()); schedule(); }, dur[cur] * 1000);
  }
  function layersCount() { return steps.length; }
  function setPlaying(p) {
    playing = p;
    toggle.textContent = p ? 'Pause' : 'Play';
    toggle.setAttribute('aria-label', p ? 'Pause the demo' : 'Play the demo');
    schedule();
  }
  toggle.addEventListener('click', function () { setPlaying(!playing); });
  steps.forEach(function (b, k) {
    b.addEventListener('click', function () { show(k); schedule(); });
  });

  show(0);
  if (reduce) setPlaying(false);

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (en) { visible = en[0].isIntersecting; schedule(); }, { threshold: 0.4 }).observe(day.querySelector('.day-stage'));
    // Phones: the step in the middle of the screen drives the phone.
    var so = new IntersectionObserver(function (en) {
      if (!narrow.matches) return;
      en.forEach(function (e) { if (e.isIntersecting) show([].indexOf.call(steps, e.target.querySelector('button'))); });
    }, { rootMargin: '-74% 0px -8% 0px' });
    day.querySelectorAll('.day-steps li').forEach(function (li) { so.observe(li); });
  } else { visible = true; schedule(); }
})();

// Lantern page: the lantern lights the letter once when on screen (Replay restarts it); sections rise in as they scroll into view.
(function () {
  var scene = document.querySelector('.lt-scene');
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var rv = document.querySelectorAll('.rv');
  if (rv.length && !reduce && 'IntersectionObserver' in window) {
    document.documentElement.classList.add('js');
    var ro = new IntersectionObserver(function (en) {
      en.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); ro.unobserve(e.target); } });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
    rv.forEach(function (el) { ro.observe(el); });
  }
  // Pause flame: stills the candle's flicker and glow (WCAG 2.2.2). Reduced motion never runs it.
  var pause = document.querySelector('.lt-pause');
  if (pause && scene && !reduce) pause.hidden = false;
  if (pause && scene) pause.addEventListener('click', function () {
    var on = pause.getAttribute('aria-pressed') !== 'true';
    pause.setAttribute('aria-pressed', on ? 'true' : 'false');
    scene.classList.toggle('still', on);
  });
  if (!scene || reduce) return;
  // The dark starting state only applies once this script runs, so without it the scene simply shows lit.
  scene.classList.add('intro');
  var btn = document.querySelector('.lt-replay');
  var shown = false;
  function play() {
    scene.classList.remove('go'); void scene.offsetWidth; scene.classList.add('go');
    // Replay appears after the first play and then stays, so keyboard focus is never lost.
    if (btn && !shown) { shown = true; setTimeout(function () { btn.hidden = false; }, 8200); }
  }
  if (btn) btn.addEventListener('click', function () {
    scene.classList.remove('intro'); void scene.offsetWidth; scene.classList.add('intro'); play();
  });
  if (!('IntersectionObserver' in window)) { play(); return; }
  var io = new IntersectionObserver(function (en) {
    if (en[0].isIntersecting) { io.disconnect(); play(); }
  }, { threshold: 0.3 });
  io.observe(scene);
})();

// Lantern: adds one to today's anonymous count of visits to the English or French page.
// Only "this page was opened" is sent (no cookie, nothing stored on the device), to /lantern/count,
// which _redirects passes to the Lantern app. If it fails, nothing on the page changes.
(function () {
  var p = location.pathname.replace(/\/+$/, '');
  var place = p === '/lantern' ? 'page_en' : p === '/lantern/fr' ? 'page_fr' : '';
  if (!place) return;
  var body = JSON.stringify({ place: place });
  try {
    if (navigator.sendBeacon && navigator.sendBeacon('/lantern/count', new Blob([body], { type: 'text/plain' }))) return;
    fetch('/lantern/count', { method: 'POST', body: body, keepalive: true, credentials: 'omit' }).catch(function () {});
  } catch (e) {}
})();
