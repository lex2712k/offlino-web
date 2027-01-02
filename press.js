// Presseseite: Clips nur im Bild abspielen, Texte kopieren, Foto → Nonogramm
(function () {
  var calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var vs = [].slice.call(document.querySelectorAll('video'));
  if (calm) vs.forEach(function (v) { v.controls = true; });
  else if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (x) { if (x.isIntersecting) { var p = x.target.play(); if (p) p.catch(function () {}); } else x.target.pause(); }); }, { threshold: .15 });
    vs.forEach(function (v) { v.muted = true; io.observe(v); });
  }
  [].forEach.call(document.querySelectorAll('[data-copy]'), function (b) {
    var t = b.textContent;
    b.addEventListener('click', function () {
      var s = [].map.call(b.closest('.copy').querySelectorAll('p'), function (p) { return p.textContent; }).join('\n\n');
      var ok = function () { b.textContent = b.getAttribute('data-ok'); b.classList.add('ok'); setTimeout(function () { b.textContent = t; b.classList.remove('ok'); }, 1800); };
      var old = function () { var a = document.createElement('textarea'); a.value = s; a.style.position = 'fixed'; a.style.opacity = 0; document.body.appendChild(a); a.select(); if (document.execCommand('copy')) ok(); a.remove(); };
      if (navigator.clipboard) navigator.clipboard.writeText(s).then(ok, old); else old();
    });
  });
  var c = document.getElementById('px'); if (!c) return;
  // Raster: echtes Ergebnis der App (photo.ts, 15 × 15, Kontrast +1) für img/presse/panda.webp
  var SOL = '000000000000000001110000011100011111000011110011100000011111111000000000111010011000110010000111100111000001111100111100001111000111100001110111011100001100111001100000000111000100000100010001000000000111000000000000000000000';
  var g = c.getContext('2d'), N = 15, S = c.width / N, im = new Image();
  im.onload = function () {
    var o = document.createElement('canvas'); o.width = o.height = N; var q = o.getContext('2d'), i;
    q.imageSmoothingQuality = 'high'; q.drawImage(im, 0, 0, N, N);
    var d = q.getImageData(0, 0, N, N).data;
    // a: Rätsel über dem Foto, b: Farben über dem Rätsel (je 0…1, diagonal)
    function draw(a, b) {
      g.drawImage(im, 0, 0, c.width, c.height);
      for (i = 0; i < N * N; i++) {
        var x = i % N, y = (i / N) | 0, k = (x + y + 1) / (2 * N - 1); if (k > a) continue;
        var col = k <= b ? 'rgb(' + d[i * 4] + ',' + d[i * 4 + 1] + ',' + d[i * 4 + 2] + ')' : SOL[i] === '1' ? '#1E2A5E' : '#fff';
        g.fillStyle = '#C9D3EA'; g.fillRect(x * S, y * S, S, S); g.fillStyle = col; g.fillRect(x * S + 1, y * S + 1, S - 2, S - 2);
      }
    }
    if (calm) { draw(1, 0); return; }
    var t0 = 0, run = false;
    function tick(t) { if (!run) return; if (!t0) t0 = t; var u = ((t - t0) / 1000) % 8.4; draw(u < 7.6 ? (u - 1.3) / 1.5 : 1 - (u - 7.6) / .8, u < 7.6 ? (u - 5) / 1.3 : 1); requestAnimationFrame(tick); }
    draw(0, 0);
    new IntersectionObserver(function (x) { var v = x[0].isIntersecting; if (v && !run) { run = true; t0 = 0; requestAnimationFrame(tick); } else if (!v) run = false; }, { threshold: .4 }).observe(c);
  };
  im.src = '/img/presse/panda.webp';
})();

// Anonymer Zähler, gleiche Lösung wie auf der Partyrilla-Presseseite: kein Cookie, nichts im Gerätespeicher,
// feste Kennung für alle Besucher (zählt also Aufrufe, keine Personen). Text dazu: datenschutz.html Nr. 8
(function () {
  if (location.hostname !== 'offlino.eu' || navigator.webdriver || !window.fetch) return;
  var ref = document.referrer, host = '', von;
  if (ref) { try { host = new URL(ref).hostname; } catch (e) { host = 'andere'; } }
  var q = (location.search.match(/[?&]von=([a-z0-9-]{1,24})(?:&|$)/) || [])[1];
  if (q) von = q;
  else if (!ref) von = 'direkt';
  else if (host === location.hostname) von = 'eigene-seite';
  else if (/mail|outlook|(^|\.)(gmx|web)\.(de|net)$/.test(host)) von = 'mail';
  else if (/(^|\.)(google|bing|duckduckgo|ecosia|yahoo|qwant|startpage)\./.test(host)) von = 'suche';
  else von = 'andere';
  function zaehl(type, was) {
    var p = { seite: document.documentElement.lang, von: von }; if (was) p.was = was;
    try {
      fetch('https://nom.telemetrydeck.com/v2/', { method: 'POST', keepalive: true, credentials: 'omit', referrerPolicy: 'no-referrer', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify([{ appID: '29EC9691-6E5A-4BFE-8CEC-3E75505D5EFD', clientUser: 'presseseite', sessionID: 'presseseite', type: type, payload: p }]) }).catch(function () {});
    } catch (e) { /* die Seite geht vor */ }
  }
  zaehl('Press.opened');
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]'); if (!a) return;
    if (a.hasAttribute('download')) zaehl('Press.download', /\.zip$/.test(a.href) ? 'kit' : 'bild');
    else if (/^https:\/\/(apps\.apple|play\.google)\.com\//.test(a.href)) zaehl('Press.store', /apple/.test(a.href) ? 'apple' : 'google');
  });
})();
