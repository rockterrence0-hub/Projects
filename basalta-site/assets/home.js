// Home page: question card chips or the checklist fill the contact message; phone menu closes after a pick.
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
  // Arriving from the checklist: start the message with what they ticked, in their voice, and say where it came from.
  var from = document.querySelector('[data-from]');
  var KEY = 'basalta-checklist';
  var SAID = { hours: 'I do it after hours', twice: 'I type the same details twice', chase: 'I chase people for it', head: 'it lives in my head', where: 'I can’t do it where the work happens' };
  var picks = [];
  try { picks = (JSON.parse(sessionStorage.getItem(KEY)) || []).filter(function (k) { return Object.prototype.hasOwnProperty.call(SAID, k); }); } catch (e) {}
  if (from && msg && picks.length && location.hash === '#contact') {
    var said = picks.map(function (k) { return SAID[k]; });
    var list = said.length > 1 ? said.slice(0, -1).join(', ') + ' and ' + said[said.length - 1] : said[0];
    var start = 'I ticked ' + picks.length + ' of 5 on your checklist: ' + list + '.\n\nThe task is: ';
    var fill = function () { if (!msg.value.trim()) msg.value = start; from.hidden = msg.value.indexOf('I ticked ') !== 0; };
    window.addEventListener('pageshow', fill);
    fill();
    msg.rows = 9;
    msg.form.addEventListener('submit', function () { try { sessionStorage.removeItem(KEY); } catch (e) {} });
    from.querySelector('button').addEventListener('click', function () {
      try { sessionStorage.removeItem(KEY); } catch (e) {}
      window.removeEventListener('pageshow', fill);
      msg.value = ''; msg.rows = 4; from.hidden = true; msg.focus();
    });
  }
  document.querySelectorAll('.hp-menu-panel a').forEach(function (a) {
    a.addEventListener('click', function () { a.closest('details').removeAttribute('open'); });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') document.querySelectorAll('.hp-menu[open]').forEach(function (d) { d.removeAttribute('open'); });
  });
})();
