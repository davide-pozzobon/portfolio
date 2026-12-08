// Indice di tutti i progetti che hanno un link diretto (#id).
// In futuro si aggiungono qui anche i progetti AI Lab.
import { projects } from '../content/it/projects.js';

const sources = [{ name: 'projects.js', list: projects }];

// Controllo automatico (solo durante lo sviluppo): avvisa in console se un progetto
// ha dati mancanti o se due progetti hanno lo stesso identificativo.
function validate() {
  if (!import.meta.env.DEV) return;
  const seen = new Map();
  for (const { name, list } of sources) {
    for (const p of list) {
      const where = `${name} → "${p.id ?? p.title ?? '?'}"`;
      if (!p.id || !/^[a-z0-9-]+$/.test(p.id)) console.warn(`[dati] ${where}: id mancante o non valido (solo minuscole, numeri, trattini)`);
      if (seen.has(p.id)) console.warn(`[dati] ${where}: id duplicato, già usato in ${seen.get(p.id)}`);
      seen.set(p.id, name);
      for (const field of ['title', 'category', 'image', 'imageAlt']) {
        if (!p[field]) console.warn(`[dati] ${where}: campo "${field}" mancante`);
      }
    }
  }
}

validate();

export const projectIds = new Set(sources.flatMap(({ list }) => list.map((p) => p.id)));
