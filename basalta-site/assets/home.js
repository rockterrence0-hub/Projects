// Home page: question card chips fill the contact message; phone menu closes after a pick.
(function () {
  var chips = document.querySelectorAll('.hp-chip');
  var go = document.getElementById('ask-go');
  var msg = document.getElementById('f-message');
  var picked = 'Chasing payments';
  function label(t) { return t === 'Something else' ? 'Tell me about it' : 'Tell me about ' + t.toLowerCase(); }
  chips.forEach(function (c) {
    c.addEventListener('click', function () {
      picked = c.getAttribute('data-task');
      chips.forEach(function (o) { o.setAttribute('aria-pressed', o === c ? 'true' : 'false'); });
      if (go) go.textContent = label(picked);
    });
  });
  if (go && msg) go.addEventListener('click', function () {
    if (!msg.value.trim()) msg.value = picked === 'Something else' ? '' : 'What keeps me busy: ' + picked.toLowerCase() + '. ';
    setTimeout(function () { msg.focus({ preventScroll: true }); msg.setSelectionRange(msg.value.length, msg.value.length); }, 400);
  });
  document.querySelectorAll('.hp-menu-panel a').forEach(function (a) {
    a.addEventListener('click', function () { a.closest('details').removeAttribute('open'); });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') document.querySelectorAll('.hp-menu[open]').forEach(function (d) { d.removeAttribute('open'); });
  });
})();
