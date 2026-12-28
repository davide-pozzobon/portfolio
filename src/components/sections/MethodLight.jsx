import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion.js';
import styles from './MethodLight.module.css';

// Linea continua tra i quadrati di "Il mio metodo" e luce che la percorre senza fine.
// Il disegno sta sopra l'elenco delle fasi e segue la posizione reale dei quadrati ([data-tile]):
// orizzontale su computer e tablet, verticale su telefono.
//
// La luce è fatta di due percorsi speculari, uno per lato dei quadrati: sulla linea coincidono
// (si vede una luce sola), sul bordo si separano, all'uscita si ricongiungono.
// Velocità e scia sono in theme.css. Ferma fuori schermo, assente con "movimento ridotto".

// Scia sfumata: strati via via più corti e più chiari. Alone: strati via via più larghi e più corti.
const TAIL_STEPS = Array.from({ length: 16 }, (_, i) => 1 - i / 16);
const HALO_STEPS = [
  { part: 0.34, width: 4 },
  { part: 0.26, width: 7 },
  { part: 0.18, width: 10 },
  { part: 0.1, width: 14 },
];

export function MethodLight({ containerRef }) {
  const [shape, setShape] = useState(null);
  const lightRef = useRef(null);
  const reduced = useReducedMotion();

  // Misura i quadrati e ridisegna quando cambia la larghezza o la lingua
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;
    const measure = () => setShape(buildShape(container));
    measure();
    if (typeof ResizeObserver === 'undefined') return undefined;
    const observer = new ResizeObserver(measure);
    observer.observe(container);
    container.querySelectorAll('li').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [containerRef]);

  useEffect(() => {
    const container = containerRef.current;
    if (!shape || reduced || typeof IntersectionObserver === 'undefined') return undefined;
    const theme = getComputedStyle(document.documentElement);
    const speed = parseFloat(theme.getPropertyValue('--method-light-speed')) || 280;
    const trail = parseFloat(theme.getPropertyValue('--method-light-trail')) || 110;
    const tiles = [...container.querySelectorAll('[data-tile]')];
    const strokes = [...lightRef.current.querySelectorAll('path')].map((path) => {
      const length = trail * Number(path.dataset.part);
      path.style.strokeDasharray = `${length} ${shape.length + trail}`;
      return { path, length };
    });

    let head = 0; // punta della luce, in px dall'inizio del percorso
    let last = null;
    let frame = 0;

    const draw = () => {
      for (const { path, length } of strokes) path.style.strokeDashoffset = length - head;
      tiles.forEach((tile, i) => tile.toggleAttribute('data-lit', head >= shape.tiles[i].in && head <= shape.tiles[i].out));
    };
    const tick = (now) => {
      if (last !== null) head += (speed * Math.min(now - last, 100)) / 1000;
      last = now;
      if (head > shape.length + trail) head = 0; // la scia è uscita dal quarto quadrato: si riparte dal primo
      draw();
      frame = requestAnimationFrame(tick);
    };
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      last = null;
      if (entry.isIntersecting) frame = requestAnimationFrame(tick);
    });
    draw();
    observer.observe(container);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      tiles.forEach((tile) => tile.removeAttribute('data-lit'));
    };
  }, [containerRef, shape, reduced]);

  if (!shape) return null;
  return (
    <svg className={styles.drawing} aria-hidden="true" focusable="false">
      <path className={styles.line} d={shape.line} />
      {!reduced && (
        <g ref={lightRef} className={styles.light}>
          {HALO_STEPS.map(({ part, width }) =>
            shape.sides.map((d, side) => (
              <path key={`${part}-${side}`} className={styles.halo} d={d} data-part={part} strokeWidth={width} />
            )),
          )}
          {TAIL_STEPS.map((part, i) =>
            shape.sides.map((d, side) => (
              <path
                key={`${part}-${side}`}
                d={d}
                data-part={part}
                style={{ '--mix': `${Math.round(((i + 1) / TAIL_STEPS.length) * 100)}%` }}
              />
            )),
          )}
        </g>
      )}
    </svg>
  );
}

// Percorsi in px rispetto al contenitore, passando al centro del bordo dei quadrati.
function buildShape(container) {
  const origin = container.getBoundingClientRect();
  const boxes = [...container.querySelectorAll('[data-tile]')].map((el) => {
    const r = el.getBoundingClientRect();
    return { x: r.left - origin.left + 0.5, y: r.top - origin.top + 0.5, size: r.width - 1, radius: parseFloat(getComputedStyle(el).borderTopLeftRadius) - 0.5 };
  });
  if (boxes.length < 2) return null;
  const vertical = boxes[1].y > boxes[0].y + boxes[0].size;

  let line = '';
  const sides = ['', ''];
  const tiles = [];
  let length = 0;

  boxes.forEach(({ x, y, size: s, radius: r }, i) => {
    const mid = s / 2;
    const half = 2 * s - 4 * r + Math.PI * r; // metà del perimetro
    const start = vertical ? `${x + mid} ${y}` : `${x} ${y + mid}`;
    const command = i === 0 ? 'M' : 'L';
    // Lato 0: sopra (o a sinistra). Lato 1: sotto (o a destra).
    sides.forEach((_, side) => {
      const dir = side === 0 ? -1 : 1;
      const sweep = (side === 0) !== vertical ? 1 : 0;
      const arc = (dx, dy) => `a${r} ${r} 0 0 ${sweep} ${dx} ${dy}`;
      const straight = mid - r;
      sides[side] += vertical
        ? `${command}${start}h${dir * straight}${arc(dir * r, r)}v${s - 2 * r}${arc(-dir * r, r)}h${-dir * straight}`
        : `${command}${start}v${dir * straight}${arc(r, dir * r)}h${s - 2 * r}${arc(r, -dir * r)}v${-dir * straight}`;
    });
    tiles.push({ in: length, out: length + half });
    length += half;

    const next = boxes[i + 1];
    if (next) {
      line += vertical ? `M${x + mid} ${y + s}V${next.y}` : `M${x + s} ${y + mid}H${next.x}`;
      length += vertical ? next.y - y - s : next.x - x - s;
    }
  });
  return { line, sides, tiles, length };
}
