// Checklist score: count ticked signs and show the matching band. Without this script all three bands show.
(function () {
  var tool = document.querySelector('[data-ck]');
  if (!tool) return;
  var boxes = tool.querySelectorAll('.ck-list input[type=checkbox]');
  var count = tool.querySelector('[data-ck-count]');
  tool.classList.add('ck-live');
  function update() {
    var n = 0;
    boxes.forEach(function (b) { if (b.checked) n++; });
    count.textContent = n;
    tool.setAttribute('data-show', n <= 1 ? 'low' : n <= 3 ? 'mid' : 'high');
  }
  boxes.forEach(function (b) { b.addEventListener('change', update); });
  update();
})();
