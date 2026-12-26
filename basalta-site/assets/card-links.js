// Copy buttons in "Read or copy my details", on /card/ and the sample cards.
{
  const note = document.querySelector('.cd-note,.note');
  const say = t => { note.textContent = t; clearTimeout(say.t); say.t = setTimeout(() => { if (note.textContent === t) note.textContent = ''; }, 3500); };
  document.querySelectorAll('[data-copy]').forEach(b => { b.hidden = false; b.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(b.dataset.copy); say('Copied: ' + b.dataset.copy); }
    catch (e) { say('Copy this: ' + b.dataset.copy); }
  }); });
  // On a computer there is no phone app to tap into, so the details start open. Terry's own card keeps them closed, so it all fits on one screen.
  if (matchMedia('(hover: hover) and (pointer: fine) and (min-width: 901px)').matches) document.querySelectorAll('.lk-read:not([data-closed])').forEach(d => { d.open = true; });
}
