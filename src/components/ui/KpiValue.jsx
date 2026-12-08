import { useEffect, useMemo, useState } from 'react';
import { parseKpiValue, formatKpiValue } from '../../lib/countUp.js';
import { useReveal } from '../../hooks/useReveal.js';

// Valore di un KPI con contatore: quando entra nello schermo il numero sale da 0 al valore.
// Chi usa un lettore di schermo sente solo il valore finale. Con "movimento ridotto" è statico.
export function KpiValue({ value }) {
  const parsed = useMemo(() => parseKpiValue(value), [value]);
  const [ref, shown] = useReveal();
  const [text, setText] = useState(() => (parsed ? formatKpiValue(parsed, 0) : value));

  useEffect(() => {
    if (!parsed) return setText(value);
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return setText(value);
    if (!shown) return undefined;
    const seconds = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--duration-count')) || 1.2;
    let frame = 0;
    const start = performance.now();
    const tick = (now) => {
      const t = Math.min(1, (now - start) / (seconds * 1000));
      const eased = 1 - (1 - t) ** 3;
      setText(t < 1 ? formatKpiValue(parsed, parsed.target * eased) : value);
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [parsed, shown, value]);

  if (!parsed) return value;
  return (
    <span ref={ref}>
      <span aria-hidden="true">{text}</span>
      <span className="visually-hidden">{value}</span>
    </span>
  );
}
