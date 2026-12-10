// Scelta della lingua del sito.
// Regola: il parametro ?lang=it / ?lang=en nell'indirizzo vince; altrimenti
// lingua del browser italiana → IT, qualsiasi altra lingua → EN.
// La scelta fatta col pulsante IT/EN viene scritta solo nell'indirizzo (nessun salvataggio nel browser).

export const LANGUAGES = ['it', 'en'];
export const PARAM = 'lang';

export function langFromUrl(search) {
  const value = new URLSearchParams(search).get(PARAM);
  return LANGUAGES.includes(value) ? value : null;
}

export function langFromBrowser(browserLanguage) {
  return (browserLanguage ?? '').toLowerCase().startsWith('it') ? 'it' : 'en';
}

export function detectLanguage(search, browserLanguage) {
  return langFromUrl(search) ?? langFromBrowser(browserLanguage);
}

// Indirizzo attuale con ?lang aggiornato: percorso, altri parametri e #id del progetto restano invariati.
export function urlWithLang(location, lang) {
  const params = new URLSearchParams(location.search);
  params.set(PARAM, lang);
  return `${location.pathname}?${params.toString()}${location.hash}`;
}
