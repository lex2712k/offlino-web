/* Offlino store links – one place for all pages.
   When the Android app is live on Google Play, set androidLive to true. */
(function () {
  var S = {
    ios: 'https://apps.apple.com/app/offlino-spiele-ohne-internet/id6840680002',
    android: 'https://play.google.com/store/apps/details?id=eu.offlino.games',
    androidLive: true
  };
  var ua = navigator.userAgent || '';
  var isAndroid = /Android/i.test(ua);
  var isIOS = /iPhone|iPad|iPod/i.test(ua) || (/Macintosh/.test(ua) && 'ontouchend' in document);

  // Herkunft mitgeben (gleiche Kampagnen-Kennung wie go.js), nur auf Seiten mit data-src
  var src = document.documentElement.getAttribute('data-src');
  if (src) {
    S.ios = 'https://apps.apple.com/app/apple-store/id6840680002?pt=129890054&ct=' + src + '&mt=8';
    S.android += '&referrer=' + encodeURIComponent('utm_source=' + src + '&utm_medium=web&utm_campaign=website');
  }

  function soon(a) {
    a.removeAttribute('href');
    a.classList.add('soon');
    a.setAttribute('aria-disabled', 'true');
    var t = document.createElement('span');
    t.className = 'wait';
    t.textContent = 'Android-Version wird gerade geprüft';
    a.appendChild(t);
  }

  document.querySelectorAll('[data-store]').forEach(function (a) {
    var kind = a.getAttribute('data-store');
    if (kind === 'ios') a.href = S.ios;
    else if (kind === 'android') { if (S.androidLive) a.href = S.android; else soon(a); }
    else if (kind === 'auto') {
      // One "get the app" button: the right store for this phone.
      if (isAndroid && S.androidLive) a.href = S.android;
      else if (isAndroid) { a.href = S.ios; a.style.display = 'none'; var n = document.getElementById('android-soon'); if (n) n.style.display = ''; }
      else a.href = S.ios;
    }
  });

  // Put the store of this phone first.
  document.querySelectorAll('.stores').forEach(function (row) {
    var first = (isAndroid || isIOS) && row.querySelector('[data-store="' + (isAndroid ? 'android' : 'ios') + '"]');
    if (first) row.insertBefore(first, row.firstChild);
  });
})();
