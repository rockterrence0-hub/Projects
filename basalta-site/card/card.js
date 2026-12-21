{
  const btn = document.querySelector('.cd-share');
  const note = document.getElementById('cd-note');
  const url = 'https://basalta.ca/card/';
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
}
