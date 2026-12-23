import { useCallback, useEffect, useState } from 'react';

// Popup collegato alla cronologia del browser, senza cambiare l'indirizzo
// (il #id resta riservato ai link diretti della sezione Progetti).
// - open(id) aggiunge un passo alla cronologia; close() torna indietro di quel passo:
//   così X, Esc, clic fuori e tasto "Indietro" seguono la stessa strada.
// - Ricaricando la pagina il popup resta chiuso.
export function useDialogHistory() {
  const [openId, setOpenId] = useState(null);

  useEffect(() => {
    if (window.history.state?.dialogId) window.history.replaceState(null, '');
    const sync = () => {
      const id = window.history.state?.dialogId ?? null;
      setOpenId(id);
      // Passo tornato normale: ricaricando la pagina il browser ne ricorda di nuovo la posizione
      if (!id) setTimeout(() => { window.history.scrollRestoration = 'auto'; }, 100);
    };
    window.addEventListener('popstate', sync);
    return () => window.removeEventListener('popstate', sync);
  }, []);

  const open = useCallback((id) => {
    // Alla chiusura la posizione della pagina la gestisce chi usa il popup, non il browser
    window.history.scrollRestoration = 'manual';
    window.history.pushState({ dialogId: id }, '');
    window.history.scrollRestoration = 'auto';
    setOpenId(id);
  }, []);

  const close = useCallback(() => {
    if (window.history.state?.dialogId) window.history.back(); // l'evento popstate chiude il popup
    else setOpenId(null);
  }, []);

  return { openId, open, close };
}
