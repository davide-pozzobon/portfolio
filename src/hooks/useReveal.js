import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from './useReducedMotion.js';

// Comparsa progressiva: restituisce un ref da agganciare all'elemento e "true" quando
// l'elemento è entrato nello schermo (una volta sola). Con "movimento ridotto", o se il
// browser non supporta IntersectionObserver, l'elemento è visibile da subito.
export function useReveal() {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || shown) return undefined;
    if (reduced || typeof IntersectionObserver === 'undefined') {
      setShown(true);
      return undefined;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          observer.disconnect();
        }
      },
      { rootMargin: '0px 0px -8% 0px' },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [reduced, shown]);

  return [ref, shown || reduced];
}
