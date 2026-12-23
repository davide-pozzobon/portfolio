// Fisica delle bolle "Tools & Technologies" (senza librerie).
// Ogni bolla ha una "casa" (la posizione della disposizione statica) e si muove attorno ad essa:
// - fluttuazione leggera e lenta attorno alla casa;
// - repulsione dal cursore, più forte quanto più il cursore è vicino (entro un raggio d'influenza);
// - inerzia e smorzamento, così il movimento è morbido;
// - collisioni tra bolle (non si sovrappongono) e confini dell'area (non escono mai);
// - ritorno graduale alla casa quando il cursore si allontana.
// Le grandezze principali (raggio, spinta, ampiezza fluttuazione) arrivano dal tema.

const SPRING = 0.012; // richiamo verso la casa (ritorno graduale)
const DAMPING = 0.9; // smorzamento della velocità a ogni passo (0–1)
const MAX_SPEED = 14; // px per passo: evita scatti con spinte forti
const BOUNCE = 0.45; // quanto "rimbalza" su bordi e altre bolle
const MAX_PASSES = 12; // correzioni massime di collisioni e confini a ogni passo

export function createBubbles(homes, rand = Math.random) {
  return homes.map((h) => ({
    ...h, // hx, hy (casa), r (raggio)
    x: h.hx,
    y: h.hy,
    vx: 0,
    vy: 0,
    phase: rand() * Math.PI * 2,
    period: 5 + rand() * 3, // secondi per un ciclo di fluttuazione
  }));
}

// Avanza la simulazione di un passo. dt = frazione di un fotogramma a 60 fps (1 = 16,7 ms).
export function step(bubbles, { time, dt, pointer, bounds, influence, push, float }) {
  const k = Math.min(dt, 2);

  for (const b of bubbles) {
    // Fluttuazione: la casa "respira" lungo una piccola ellisse
    const w = (time / b.period) * Math.PI * 2 + b.phase;
    const tx = b.hx + Math.cos(w) * float;
    const ty = b.hy + Math.sin(w * 1.3) * float;
    b.vx += (tx - b.x) * SPRING * k;
    b.vy += (ty - b.y) * SPRING * k;

    // Repulsione dal cursore
    if (pointer) {
      const dx = b.x - pointer.x;
      const dy = b.y - pointer.y;
      const d = Math.hypot(dx, dy) || 0.001;
      const reach = influence + b.r;
      if (d < reach) {
        const f = push * (1 - d / reach) ** 2;
        b.vx += (dx / d) * f * k;
        b.vy += (dy / d) * f * k;
      }
    }

    b.vx *= DAMPING ** k;
    b.vy *= DAMPING ** k;
    const s = Math.hypot(b.vx, b.vy);
    if (s > MAX_SPEED) {
      b.vx = (b.vx / s) * MAX_SPEED;
      b.vy = (b.vy / s) * MAX_SPEED;
    }
    b.x += b.vx * k;
    b.y += b.vy * k;
  }

  // Collisioni e confini insieme, più volte per passo: con molte bolle, separarne due (o fermarne
  // una sul bordo) può avvicinarne altre. Si smette appena non c'è più nulla da correggere.
  for (let pass = 0; pass < MAX_PASSES; pass++) {
    const collided = separate(bubbles);
    const pushed = keepInside(bubbles, bounds);
    if (!collided && !pushed) break;
  }
}

// Collisioni tra bolle: le separo e scambio parte della velocità lungo la direzione d'urto
function separate(bubbles) {
  let moved = false;
  for (let i = 0; i < bubbles.length; i++) {
    for (let j = i + 1; j < bubbles.length; j++) {
      const a = bubbles[i];
      const c = bubbles[j];
      const dx = c.x - a.x;
      const dy = c.y - a.y;
      const d = Math.hypot(dx, dy) || 0.001;
      const min = a.r + c.r + 4;
      if (d < min - 0.01) {
        moved = true;
        const nx = dx / d;
        const ny = dy / d;
        const overlap = (min - d) / 2;
        a.x -= nx * overlap;
        a.y -= ny * overlap;
        c.x += nx * overlap;
        c.y += ny * overlap;
        const rel = (c.vx - a.vx) * nx + (c.vy - a.vy) * ny;
        if (rel < 0) {
          const imp = -(1 + BOUNCE) * rel * 0.5;
          a.vx -= imp * nx;
          a.vy -= imp * ny;
          c.vx += imp * nx;
          c.vy += imp * ny;
        }
      }
    }
  }
  return moved;
}

// Confini: la bolla resta sempre interamente dentro l'area
function keepInside(bubbles, bounds) {
  let moved = false;
  for (const b of bubbles) {
    if (b.x - b.r < bounds.left) { b.x = bounds.left + b.r; b.vx = Math.abs(b.vx) * BOUNCE; moved = true; }
    if (b.x + b.r > bounds.right) { b.x = bounds.right - b.r; b.vx = -Math.abs(b.vx) * BOUNCE; moved = true; }
    if (b.y - b.r < bounds.top) { b.y = bounds.top + b.r; b.vy = Math.abs(b.vy) * BOUNCE; moved = true; }
    if (b.y + b.r > bounds.bottom) { b.y = bounds.bottom - b.r; b.vy = -Math.abs(b.vy) * BOUNCE; moved = true; }
  }
  return moved;
}
