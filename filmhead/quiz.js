// Five films by their colours. No storage, no requests.
(() => {
  const $ = id => document.getElementById(id), hero = $('hero'), film = $('film'), box = $('quiz'), { quiz, words: w, duel } = JSON.parse($('fragen').textContent);
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };
  const mix = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  let i = 0, points = 0;
  // The colour of the film starts at the top edge of the picture, the headline stays on black.
  const paint = (ground, say, letters) => { hero.style.setProperty('--cut', `${film.offsetTop - hero.offsetTop}px`); hero.style.setProperty('--ground', ground); hero.style.setProperty('--say', say); hero.style.setProperty('--letters', letters); };
  const show = focus => {
    box.textContent = ''; film.textContent = '';
    if (i === quiz.length) {
      paint('#000', '#fff', '#fff'); film.style.background = `linear-gradient(90deg,${quiz.map((q, k) => `${q.ground} ${k * 20}% ${k * 20 + 20}%`).join(',')})`;
      const say = el('div'), row = el('div', 'row'), go = el('a', 'btn', w.duel), again = el('button', 'next', w.again); go.href = duel;
      say.append(el('h2', '', w.score.replace('{0}', points)), el('p', '', w.more)); row.append(again, go); box.append(say, row);
      again.onclick = () => { i = points = 0; show(true); }; again.focus({ preventScroll: true }); return;
    }
    const q = quiz[i], say = el('div'), answers = el('div', 'answers'); paint('#000', '#fff', '#fff'); film.style.background = q.bands;
    say.append(el('p', 'count', w.count.replace('{0}', i + 1)), el('h2', '', w[q.kind])); box.append(say, answers); box.setAttribute('aria-live', 'polite');
    mix([q.right, ...q.wrong]).forEach(name => {
      const b = el('button', '', name); b.type = 'button'; answers.append(b);
      b.onclick = () => {
        const right = name === q.right; if (right) points++;
        film.innerHTML = q.art; paint(q.ground, q.plain, q.ink);
        const word = el('div', 'word'), more = el('div'), next = el('button', 'next', i + 1 < quiz.length ? w.next : w.end); word.innerHTML = q.name;
        more.append(el('p', 'note', right ? w.yes : w.no), el('p', 'why', q.why), next); box.replaceChildren(word, more);
        next.onclick = () => { i++; show(true); }; next.focus({ preventScroll: true });
        // On a small phone the way on would be below the edge.
        if (next.getBoundingClientRect().bottom > innerHeight) scrollBy({ top: Math.min(next.getBoundingClientRect().bottom - innerHeight + 24, film.getBoundingClientRect().top), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
      };
    });
    if (focus) answers.firstChild.focus({ preventScroll: true });
  };
  addEventListener('resize', () => hero.style.setProperty('--cut', `${film.offsetTop - hero.offsetTop}px`));
  show(false);
})();
// The bar at the top: its strip shows the film of the quiz, the short store button appears once the two long ones are gone.
(() => {
  const top = document.querySelector('.top'), film = document.getElementById('film'), row = document.getElementById('laden');
  const colours = () => top.style.setProperty('--bands', film.style.background);
  new MutationObserver(colours).observe(film, { attributes: true, attributeFilter: ['style'] });
  const measure = () => top.classList.toggle('fest', scrollY > 0 && (row.offsetParent ? row.getBoundingClientRect().bottom : film.getBoundingClientRect().top) < top.offsetHeight);
  addEventListener('scroll', measure, { passive: true }); addEventListener('resize', measure);
  colours(); measure();
})();
