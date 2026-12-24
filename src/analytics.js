// Yandex Metrica, collection only. Turned on by "analytics": { "metrikaId": 12345678 }
// in content/config.json; without an id nothing is loaded at all.
// Session Replay (Webvisor) and click maps stay OFF: the visitors are children.
// The only thing sent beyond page views is which option was picked FIRST in a
// case (case id + option id). Percentages: Metrica → Reports → "Параметры визитов".
let counterId = null;

export function initAnalytics(config) {
  const id = Number(config?.analytics?.metrikaId);
  if (!id) return;
  counterId = id;
  /* Official Metrica loader, unchanged except for the options below. */
  (function (m, e, t, r, i, k, a) {
    m[i] =
      m[i] ||
      function () {
        (m[i].a = m[i].a || []).push(arguments);
      };
    m[i].l = 1 * new Date();
    k = e.createElement(t);
    a = e.getElementsByTagName(t)[0];
    k.async = 1;
    k.src = r;
    a.parentNode.insertBefore(k, a);
  })(window, document, 'script', 'https://mc.yandex.ru/metrika/tag.js', 'ym');
  window.ym(id, 'init', {
    trackHash: true, // the site's pages live after "#"
    clickmap: false,
    webvisor: false,
    trackLinks: true,
    accurateTrackBounce: true,
  });
}

/** Call only for the first pick in a case on this device (see recordChoice). */
export function trackFirstChoice(caseId, optionId) {
  if (!counterId || typeof window.ym !== 'function') return;
  window.ym(counterId, 'params', { choice: { [caseId]: optionId } });
}
