{
  const card = document.querySelector('.card,.cd-card');
  const replay = document.querySelector('.replay,.cd-replay');
  const note = document.getElementById('note');
  const still = window.matchMedia('(prefers-reduced-motion: reduce)');
  const say = t => { note.textContent = t; clearTimeout(say.t); say.t = setTimeout(() => { note.textContent = ''; }, 4500); };
  const play = () => { card.classList.remove('go'); void card.offsetWidth; card.classList.add('go'); };
  if (!still.matches) { play(); replay.hidden = false; }
  replay.addEventListener('click', () => { play(); say('Playing the card again.'); });
  const save = document.querySelector('.save,.cd-save');
  save.addEventListener('click', () => {
    save.classList.add('done', 'saved');
    save.querySelector('.lbl').textContent = 'Saved';
    say('This is a sample card. On a real card, this adds the contact to their phone.');
  });
  document.querySelectorAll('[data-does]').forEach(b => b.addEventListener('click', () => say('This is a sample card. On a real card, this ' + b.dataset.does + '.')));
}
