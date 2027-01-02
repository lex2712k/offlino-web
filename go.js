/* Offlino Kurzlinks: offlino.eu/app, /tt, /ig, /yt, /qr (deutsch) und /en/tt, /en/ig, /en/yt, /en/fb, /en/pin (englisch) – leiten je nach Gerät direkt in den richtigen Store.
   Herkunft: Apple über Kampagnen-Link (pt/ct, sichtbar in App Store Connect › Analytics › Quellen),
   Google über referrer-UTM (Play Console › Nutzerakquisition). */
(function () {
  var src = document.documentElement.getAttribute('data-src') || 'web';
  var ua = navigator.userAgent || '';
  var isAndroid = /Android/i.test(ua);
  var isIOS = /iPhone|iPad|iPod/i.test(ua) || (/Macintosh/.test(ua) && 'ontouchend' in document);
  var ios = 'https://apps.apple.com/app/apple-store/id6840680002?pt=129890054&ct=' + src + '&mt=8';
  var android = 'https://play.google.com/store/apps/details?id=eu.offlino.games&referrer=' +
    encodeURIComponent('utm_source=' + src + '&utm_medium=social&utm_campaign=bio');
  var dest = isAndroid ? android : isIOS ? ios : (document.documentElement.getAttribute('data-home') || '/') + '?src=' + src;
  var a = document.getElementById('ios'), g = document.getElementById('android');
  if (a) a.href = ios; if (g) g.href = android;
  location.replace(dest);
})();
