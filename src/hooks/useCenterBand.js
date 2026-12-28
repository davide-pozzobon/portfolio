import { useEffect } from 'react';

// Accende (attributo data-lit) gli elementi che passano nella fascia centrale dello schermo e li spegne
// quando ne escono, scorrendo in giù e in su. L'aspetto acceso e spento è nel CSS.
// ref: contenitore; selector: elementi da osservare al suo interno;
// key: se cambia (es. la lingua) gli elementi si cercano di nuovo.
const BAND = '-40% 0px -40% 0px'; // fascia alta il 20% dello schermo, al centro

export function useCenterBand(ref, selector, key) {
  useEffect(() => {
    if (!ref.current || typeof IntersectionObserver === 'undefined') return undefined;
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.target.toggleAttribute('data-lit', e.isIntersecting)),
      { rootMargin: BAND },
    );
    ref.current.querySelectorAll(selector).forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [ref, selector, key]);
}
