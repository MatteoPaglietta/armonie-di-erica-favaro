// Gestisce la schermata di caricamento statica (#site-loader in index.html).
// Viene nascosta quando il video dell'header è pronto, oppure dopo MAX_WAIT_MS
// così chi ha una connessione lenta non resta bloccato.

const MIN_VISIBLE_MS = 600; // evita un "lampo" quando il video è già in cache
const MAX_WAIT_MS = 8000;

// Durante il prerender (scripts/prerender.js) la schermata deve restare nel DOM,
// altrimenti non finirebbe nell'HTML statico servito ai visitatori.
const isPrerender = typeof window !== 'undefined' && window.__PRERENDER__ === true;

let hidden = false;

export function hideSiteLoader() {
  if (hidden || isPrerender) return;
  hidden = true;

  const el = document.getElementById('site-loader');
  if (!el) return;

  const wait = Math.max(0, MIN_VISIBLE_MS - performance.now());
  setTimeout(() => {
    el.classList.add('is-hidden');
    document.documentElement.classList.remove('site-loading');
    // Rimuove l'elemento a fine animazione di chiusura. Il timeout copre la
    // durata completa (nome 0.45s + sipario 0.35s di ritardo + 0.9s) e il caso
    // in cui transitionend non arrivi.
    setTimeout(() => el.remove(), 1500);
  }, wait);
}

export function initSiteLoader() {
  if (isPrerender || !document.getElementById('site-loader')) return;
  document.documentElement.classList.add('site-loading');
  setTimeout(hideSiteLoader, MAX_WAIT_MS);
}
