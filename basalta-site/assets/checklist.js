// Checklist score: count the ticked signs and show the matching band. Without this script all three bands show.
// Ticks never leave this browser tab. history.state brings them back after a reload, and pressing
// "Tell me about the task" keeps them (sessionStorage) so the message form can start filled in.
(function () {
  var tool = document.querySelector('[data-ck]');
  if (!tool) return;
  var KEY = 'basalta-checklist';
  var boxes = [].slice.call(tool.querySelectorAll('.ck-list input[type=checkbox]'));
  var count = tool.querySelector('[data-ck-count]');
  tool.classList.add('ck-live');
  function ticked() { return boxes.filter(function (b) { return b.checked; }); }
  function update() {
    var n = ticked().length;
    count.textContent = n;
    tool.setAttribute('data-n', n);
    tool.setAttribute('data-show', n === 0 ? 'start' : n === 1 ? 'low' : n <= 3 ? 'mid' : 'high');
  }
  function values() { return ticked().map(function (b) { return b.value; }); }
  function remember() { try { history.replaceState({ ticks: values() }, ''); } catch (e) {} }
  // Reload or Back: put the ticks back.
  function restore() {
    try {
      var kept = history.state && history.state.ticks;
      if (!kept && !ticked().length) kept = JSON.parse(sessionStorage.getItem(KEY));
      if (Array.isArray(kept)) boxes.forEach(function (b) { b.checked = kept.indexOf(b.value) > -1; });
    } catch (e) {}
    update();
  }
  function keep() { try { sessionStorage.setItem(KEY, JSON.stringify(values())); } catch (e) {} }
  boxes.forEach(function (b) {
    b.addEventListener('change', function () {
      update();
      remember();
      try { if (sessionStorage.getItem(KEY)) keep(); } catch (e) {}
    });
  });
  tool.querySelectorAll('[data-ck-tell]').forEach(function (a) {
    a.addEventListener('click', keep);
  });
  window.addEventListener('pageshow', restore);
  window.addEventListener('hashchange', remember);
  restore();
})();
