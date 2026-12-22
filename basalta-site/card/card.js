{
  const card = document.querySelector('.cd-card');
  const btn = document.querySelector('.cd-share');
  const replay = document.querySelector('.cd-replay');
  const save = document.querySelector('.cd-save');
  const note = document.getElementById('cd-note');
  const url = 'https://basalta.ca/card/';
  const still = window.matchMedia('(prefers-reduced-motion: reduce)');
  const fine = window.matchMedia('(hover: hover) and (pointer: fine)');
  const say = t => { note.textContent = t; clearTimeout(say.t); say.t = setTimeout(() => { note.textContent = ''; }, 3500); };

  if (btn && (navigator.share || navigator.clipboard)) {
    btn.hidden = false;
    btn.addEventListener('click', async () => {
      if (navigator.share) {
        try { await navigator.share({ title: 'Terrence Rock · Basalta', text: 'Terrence Rock, founder of Basalta', url }); return; }
        catch (e) { if (e && e.name === 'AbortError') return; }
      }
      try { await navigator.clipboard.writeText(url); say('Link copied: basalta.ca/card'); }
      catch (e) { say('Copy this link: basalta.ca/card'); }
    });
  }

  // Replay the opening (hidden when the phone asks for less motion)
  const showReplay = () => { replay.hidden = still.matches; };
  showReplay();
  if (still.addEventListener) still.addEventListener('change', showReplay); else if (still.addListener) still.addListener(showReplay);
  replay.addEventListener('click', () => {
    card.classList.remove('go', 'settled', 'tilting');
    void card.offsetWidth;
    card.classList.add('go');
    say('Playing the card again.');
  });
  card.addEventListener('animationend', e => { if (e.target === card && e.animationName === 'cd-in') card.classList.add('settled'); });

  // Save contact: a quick tick, the download carries on as normal
  save.addEventListener('click', () => {
    save.classList.add('saved');
    clearTimeout(save.t); save.t = setTimeout(() => save.classList.remove('saved'), 2200);
  });

  // Desktop only: the card leans a little toward the pointer
  const lean = e => {
    if (still.matches || !fine.matches || !card.classList.contains('settled')) return;
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    card.style.setProperty('--ry', ((x - 0.5) * 6).toFixed(2) + 'deg');
    card.style.setProperty('--rx', ((0.5 - y) * 5).toFixed(2) + 'deg');
    card.style.setProperty('--gx', (x * 100).toFixed(1) + '%');
    card.style.setProperty('--gy', (y * 100).toFixed(1) + '%');
    card.classList.add('tilting');
  };
  const rest = () => { card.classList.remove('tilting'); card.style.setProperty('--rx', '0deg'); card.style.setProperty('--ry', '0deg'); };
  card.addEventListener('pointermove', lean);
  card.addEventListener('pointerleave', rest);
}
