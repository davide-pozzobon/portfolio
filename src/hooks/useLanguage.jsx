import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { detectLanguage, urlWithLang } from '../lib/language.js';
import { getContent } from '../content/index.js';

// Lingua attiva del sito, condivisa da tutti i componenti.
// - All'apertura: ?lang nell'indirizzo, altrimenti lingua del browser (vedi lib/language.js).
// - Il pulsante IT/EN cambia lingua e aggiorna ?lang nell'indirizzo, lasciando com'è l'eventuale #id
//   del progetto aperto e la cronologia (il tasto "Indietro" continua a chiudere il progetto).
// - L'attributo lang della pagina segue sempre la lingua attiva.

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(() => detectLanguage(window.location.search, navigator.language));

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  // Tornando indietro nella cronologia (es. chiudendo un progetto) l'indirizzo potrebbe riportare
  // un'altra lingua o perdere ?lang: se ricaricato non darebbe la lingua attiva, lo si riallinea
  // (senza cambiare la pagina).
  useEffect(() => {
    const realign = () => {
      if (detectLanguage(window.location.search, navigator.language) !== lang) {
        window.history.replaceState(window.history.state, '', urlWithLang(window.location, lang));
      }
    };
    window.addEventListener('popstate', realign);
    return () => window.removeEventListener('popstate', realign);
  }, [lang]);

  const setLang = useCallback((next) => {
    window.history.replaceState(window.history.state, '', urlWithLang(window.location, next));
    setLangState(next);
  }, []);

  return <LanguageContext.Provider value={{ lang, setLang }}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  return useContext(LanguageContext);
}

// Testi di un file di content/ nella lingua attiva. Esempio: const { about } = useContent('about');
export function useContent(name) {
  return getContent(useLanguage().lang, name);
}
