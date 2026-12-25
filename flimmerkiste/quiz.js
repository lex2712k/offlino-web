// Five questions on the home page. No storage, no requests except the pictures.
(() => {
  const box = document.getElementById('quiz'), { quiz, words: w } = JSON.parse(document.getElementById('fragen').textContent);
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };
  const mix = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  let i = 0, points = 0;
  const show = focus => {
    box.textContent = '';
    if (i === quiz.length) {
      const again = el('button', 'next', w.again), end = el('div', 'end'); end.append(el('h2', '', w.score.replace('{0}', points)), el('p', '', w.more), again); box.append(end);
      again.onclick = () => { i = points = 0; show(true); }; again.focus({ preventScroll: true }); return;
    }
    const q = quiz[i], [x, y, z] = q.at, stage = el('div', 'stage'), img = el('img'), side = v => Math.max(100 - 100 * z, Math.min(0, 50 - v * z));
    img.src = `img/${q.id}.webp`; img.alt = w.alt; img.width = 640; img.height = 800; img.style.transform = `translate(${side(x)}%,${side(y)}%) scale(${z})`;
    const why = el('p', 'why'), ask = el('h2', '', w[q.kind]), info = el('p', 'count', w.count.replace('{0}', i + 1)), answers = el('div', 'answers'), note = el('p', 'note'); note.setAttribute('aria-live', 'polite');
    stage.append(img, why);
    mix([q.right, ...q.wrong]).forEach(name => {
      const b = el('button', '', name); answers.append(b);
      b.onclick = () => {
        const right = name === q.right; if (right) points++;
        for (const o of answers.children) { o.disabled = true; if (o.textContent === q.right) o.classList.add('yes'); else if (o === b) o.classList.add('no'); }
        img.style.transform = 'none'; why.textContent = q.why; why.classList.add('on'); note.textContent = right ? w.yes : w.no.replace('{0}', q.right); note.className = right ? 'note good' : 'note bad';
        const n = el('button', 'next', i + 1 < quiz.length ? w.next : w.end); n.onclick = () => { i++; show(true); }; answers.replaceWith(n); n.focus({ preventScroll: true });
      };
    });
    box.append(info, ask, stage, note, answers); if (focus) answers.firstChild.focus({ preventScroll: true });
    const ahead = quiz[i + 1]; if (ahead) new Image().src = `img/${ahead.id}.webp`;
  };
  show(false);
})();
