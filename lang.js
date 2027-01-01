/* Schlägt die Seite in der Sprache des Handys vor. Leitet nie von selbst um. Gebaut aus tools/website/ui.py */
(function () {
  var T = {"de": "Diese Seite auf Deutsch", "en": "View this page in English", "es": "Ver esta página en español", "fr": "Voir cette page en français", "it": "Vedi questa pagina in italiano", "pt": "Ver esta página em português", "tr": "Bu sayfayı Türkçe gör", "pl": "Zobacz tę stronę po polsku", "nl": "Bekijk deze pagina in het Nederlands", "ja": "このページを日本語で見る", "ko": "이 페이지를 한국어로 보기", "ru": "Открыть эту страницу на русском", "id": "Lihat halaman ini dalam bahasa Indonesia", "vi": "Xem trang này bằng tiếng Việt"};
  var have = document.documentElement.lang, want = ((navigator.languages || [navigator.language || 'en'])[0] || 'en').slice(0, 2).toLowerCase();
  if (want === 'in') want = 'id';
  if (!T[want]) want = 'en';
  try { if (sessionStorage.getItem('lang-ok')) return; } catch (e) {}
  if (want === have) return;
  var link = document.querySelector('link[hreflang="' + want + '"]') || (want !== 'de' && have === 'de' && document.querySelector('link[hreflang="en"]'));
  if (!link) return;
  var to = link.getAttribute('hreflang'), d = document.createElement('div'), a = document.createElement('a'), b = document.createElement('button');
  d.className = 'switch'; d.lang = to;
  a.href = link.href.replace('https://offlino.eu', ''); a.textContent = T[to];
  b.type = 'button'; b.textContent = '×'; b.setAttribute('aria-label', 'OK');
  b.onclick = function () { d.remove(); try { sessionStorage.setItem('lang-ok', '1'); } catch (e) {} };
  d.appendChild(a); d.appendChild(b); document.body.insertBefore(d, document.body.firstChild);
})();
