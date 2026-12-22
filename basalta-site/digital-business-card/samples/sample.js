{
  const card = document.querySelector('.card');
  const replay = document.querySelector('.replay');
  const note = document.getElementById('note');
  const still = window.matchMedia('(prefers-reduced-motion: reduce)');
  const say = t => { note.textContent = t; clearTimeout(say.t); say.t = setTimeout(() => { note.textContent = ''; }, 4500); };
  const play = () => { card.classList.remove('play'); void card.offsetWidth; card.classList.add('play'); };
  if (!still.matches) { play(); replay.hidden = false; }
  replay.addEventListener('click', () => { play(); say('Playing the card again.'); });
  const save = document.querySelector('.save');
  save.addEventListener('click', () => {
    save.classList.add('done');
    save.querySelector('.lbl').textContent = 'Saved';
    say('This is a sample card. On a real card, this adds the contact to their phone.');
  });
  document.querySelectorAll('.row').forEach(b => b.addEventListener('click', () => say('This is a sample card. On a real card, this ' + b.dataset.does + '.')));
}
