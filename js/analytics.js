/* Besöksstatistik: Cloudflare Web Analytics (sedan 2026-12-14, ersatte Google Analytics).
   Sätter inga kakor och sparar inget i webbläsaren, så ingen samtyckesruta behövs.
   Siffrorna finns på dash.cloudflare.com under Analytics, Web analytics. */
(function () {
  'use strict';

  // Förhandsvisning på den egna datorn ska inte räknas som besök
  if (/^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname)) return;

  // Städa efter den gamla statistiken hos dem som varit här förut
  try {
    localStorage.removeItem('analytics-consent');
    document.cookie.split('; ').forEach(function (c) {
      var name = c.split('=')[0];
      if (/^_ga/.test(name)) document.cookie = name + '=; max-age=0; path=/; domain=' + location.hostname;
    });
  } catch (e) { /* privat läge: inget att städa */ }

  var s = document.createElement('script');
  s.type = 'module';
  s.src = 'https://static.cloudflareinsights.com/beacon.min.js';
  s.setAttribute('data-cf-beacon', '{"token": "2513203a462a4ef98a3127cf3b87d27a"}');
  document.body.appendChild(s);
})();
