import { useEffect } from 'react';
import { createBubbles, step } from '../lib/bubblePhysics.js';

// Collega la fisica delle bolle agli elementi della pagina.
// - fieldRef: l'area che contiene le bolle (i confini); areaRef: dove si legge il cursore.
// - Le bolle partono dalla disposizione statica e si muovono con "transform" (niente riflussi di pagina).
// - Il ciclo si ferma quando l'area è fuori schermo o la scheda del browser è nascosta.
// mode:
// - 'interactive' (mouse): fluttuazione + repulsione dal cursore;
// - 'float' (smartphone/touch): solo fluttuazione lenta, nessuna reazione al tocco;
// - null (movimento ridotto): non fa nulla, resta la disposizione statica.
export function useBubblePhysics(fieldRef, areaRef, mode) {
  useEffect(() => {
    const field = fieldRef.current;
    const area = areaRef.current;
    if (!mode || !field || !area) return undefined;
    const interactive = mode === 'interactive';

    const css = getComputedStyle(document.documentElement);
    const num = (name, fallback) => parseFloat(css.getPropertyValue(name)) || fallback;
    const params = {
      influence: num('--bubble-influence', 150),
      push: num('--bubble-push', 1.4),
      float: interactive ? num('--bubble-float', 6) : num('--bubble-float-touch', 4),
    };

    const items = [...field.children];
    let bubbles = [];
    let layout = [];
    let bounds = null;
    let pointer = null;
    let frame = 0;
    let last = 0;
    let visible = false;

    const measure = () => {
      // Casa = posizione nella disposizione statica (compreso il piccolo sfalsamento del CSS)
      items.forEach((el) => { el.style.transform = ''; });
      const fr = field.getBoundingClientRect();
      layout = items.map((el) => {
        const r = el.offsetWidth / 2;
        const box = el.getBoundingClientRect();
        return {
          cx: el.offsetLeft + r,
          cy: el.offsetTop + r,
          hx: box.left - fr.left + box.width / 2,
          hy: box.top - fr.top + box.height / 2,
          r,
        };
      });
      bounds = { left: 0, top: 0, right: field.clientWidth, bottom: field.clientHeight };
      bubbles = createBubbles(layout);
      render();
    };

    const render = () => {
      bubbles.forEach((b, i) => {
        items[i].style.transform = `translate3d(${(b.x - layout[i].cx).toFixed(2)}px, ${(b.y - layout[i].cy).toFixed(2)}px, 0)`;
      });
    };

    const tick = (now) => {
      const dt = last ? (now - last) / (1000 / 60) : 1;
      last = now;
      step(bubbles, { time: now / 1000, dt, pointer, bounds, ...params });
      render();
      frame = requestAnimationFrame(tick);
    };

    const start = () => {
      if (frame || !visible || document.hidden) return;
      last = 0;
      frame = requestAnimationFrame(tick);
    };
    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
    };

    const onMove = (e) => {
      if (e.pointerType && e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
      const r = field.getBoundingClientRect();
      pointer = { x: e.clientX - r.left, y: e.clientY - r.top };
    };
    const onLeave = () => { pointer = null; };
    const onVisibility = () => (document.hidden ? stop() : start());

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
      else stop();
    });
    const ro = new ResizeObserver(() => measure());

    measure();
    io.observe(field);
    ro.observe(field);
    if (interactive) {
      area.addEventListener('pointermove', onMove);
      area.addEventListener('pointerleave', onLeave);
    }
    document.addEventListener('visibilitychange', onVisibility);
    field.dataset.physics = mode;

    return () => {
      stop();
      io.disconnect();
      ro.disconnect();
      area.removeEventListener('pointermove', onMove);
      area.removeEventListener('pointerleave', onLeave);
      document.removeEventListener('visibilitychange', onVisibility);
      items.forEach((el) => { el.style.transform = ''; });
      delete field.dataset.physics;
    };
  }, [fieldRef, areaRef, mode]);
}
