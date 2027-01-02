/* Schlägt die Seite in der Sprache des Handys vor. Leitet nie von selbst um. Gebaut aus tools/website/ui.py */
(function () {
  var T = {"de": "Diese Seite auf Deutsch", "en": "View this page in English", "es": "Ver esta página en español", "fr": "Voir cette page en français", "it": "Vedi questa pagina in italiano", "pt": "Ver esta página em português", "tr": "Bu sayfayı Türkçe gör", "pl": "Zobacz tę stronę po polsku", "nl": "Bekijk deze pagina in het Nederlands", "ja": "このページを日本語で見る", "ko": "이 페이지를 한국어로 보기", "ru": "Открыть эту страницу на русском", "id": "Lihat halaman ini dalam bahasa Indonesia", "vi": "Xem trang này bằng tiếng Việt", "ar": "عرض هذه الصفحة بالعربية", "th": "ดูหน้านี้เป็นภาษาไทย", "sv": "Visa sidan på svenska", "nb": "Vis denne siden på norsk", "da": "Vis denne side på dansk", "zh": "以繁體中文檢視此頁", "cs": "Zobrazit tuto stránku česky", "ro": "Vezi această pagină în română", "hu": "Az oldal megtekintése magyarul", "el": "Δες τη σελίδα στα ελληνικά"};
  var have = document.documentElement.lang, full = ((navigator.languages || [navigator.language || 'en'])[0] || 'en').toLowerCase(), want = full.slice(0, 2);
  if (want === 'in') want = 'id';
  if (want === 'no' || want === 'nn') want = 'nb';
  if (want === 'zh' && !/hant|tw|hk|mo/.test(full)) want = 'en'; // nur traditionelles Chinesisch
  if (have === 'zh-Hant') have = 'zh';
  if (!T[want]) want = 'en';
  try { if (sessionStorage.getItem('lang-ok')) return; } catch (e) {}
  if (want === have) return;
  var link = document.querySelector('link[hreflang="' + (want === 'zh' ? 'zh-Hant' : want) + '"]') || (want !== 'de' && have === 'de' && document.querySelector('link[hreflang="en"]'));
  if (!link) return;
  var to = link.getAttribute('hreflang').slice(0, 2), d = document.createElement('div'), a = document.createElement('a'), b = document.createElement('button');
  d.className = 'switch'; d.lang = link.getAttribute('hreflang'); if (to === 'ar') d.dir = 'rtl'; else d.dir = 'ltr';
  a.href = link.href.replace('https://offlino.eu', ''); a.textContent = T[to];
  b.type = 'button'; b.textContent = '×'; b.setAttribute('aria-label', 'OK');
  b.onclick = function () { d.remove(); try { sessionStorage.setItem('lang-ok', '1'); } catch (e) {} };
  d.appendChild(a); d.appendChild(b); document.body.insertBefore(d, document.body.firstChild);
})();
