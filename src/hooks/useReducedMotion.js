import { useEffect, useState } from 'react';

// true se il visitatore ha chiesto al sistema di ridurre le animazioni.
export function useReducedMotion() {
  const query = '(prefers-reduced-motion: reduce)';
  const [reduced, setReduced] = useState(
    () => typeof window !== 'undefined' && window.matchMedia(query).matches,
  );

  useEffect(() => {
    const mq = window.matchMedia(query);
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return reduced;
}

// true se il dispositivo ha attivo il risparmio dati (dove il browser lo comunica).
export function prefersSaveData() {
  return typeof navigator !== 'undefined' && Boolean(navigator.connection?.saveData);
}
