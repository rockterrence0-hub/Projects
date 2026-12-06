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
