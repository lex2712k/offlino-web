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
  var g = c.getContext('2d'), N = 20, S = c.width / N, im = new Image();
  im.onload = function () {
    var o = document.createElement('canvas'); o.width = o.height = N; var q = o.getContext('2d');
    q.fillStyle = '#fff'; q.fillRect(0, 0, N, N); q.drawImage(im, 0, 0, N, N);
    var d = q.getImageData(0, 0, N, N).data, on = [], i;
    for (i = 0; i < N * N; i++) on.push(.3 * d[i * 4] + .59 * d[i * 4 + 1] + .11 * d[i * 4 + 2] < 168);
    function photo() { g.fillStyle = '#FFE3A0'; g.fillRect(0, 0, c.width, c.height); g.drawImage(im, 0, 0, c.width, c.height); }
    function draw(k) {   // k = 0…1: das Raster frisst sich diagonal durch das Foto
      photo();
      for (i = 0; i < N * N; i++) { var x = i % N, y = (i / N) | 0; if ((x + y) / (2 * N - 2) > k * 1.02) continue; g.fillStyle = '#fff'; g.fillRect(x * S, y * S, S, S); g.strokeStyle = '#C9D3EA'; g.lineWidth = 1; g.strokeRect(x * S + .5, y * S + .5, S - 1, S - 1); if (on[i]) { g.fillStyle = '#1E2A5E'; g.fillRect(x * S + 1.5, y * S + 1.5, S - 3, S - 3); } }
    }
    if (calm) { draw(.5); return; }
    var t0 = 0, run = false;
    function tick(t) { if (!run) return; if (!t0) t0 = t; var u = ((t - t0) / 1000) % 8; draw(u < 1.4 ? -1 : u < 3.4 ? (u - 1.4) / 2 : u < 6.4 ? 1 : Math.max(-1, 1 - (u - 6.4) / .8)); requestAnimationFrame(tick); }
    draw(.5);
    new IntersectionObserver(function (x) { var v = x[0].isIntersecting; if (v && !run) { run = true; t0 = 0; requestAnimationFrame(tick); } else if (!v) run = false; }).observe(c);
  };
  im.src = '/img/mittel.webp';
})();
