// Indice di tutti i progetti che hanno un link diretto (#id): professionali e AI Lab.
import { projects } from '../content/it/projects.js';
import { aiLabProjects } from '../content/it/ailab.js';
import { projects as projectsEn } from '../content/en/projects.js';
import { aiLabProjects as aiLabProjectsEn } from '../content/en/ailab.js';

const sources = [
  { name: 'projects.js', list: projects, listEn: projectsEn },
  { name: 'ailab.js', list: aiLabProjects, listEn: aiLabProjectsEn },
];

// Controllo automatico (solo durante lo sviluppo): avvisa in console se un progetto
// ha dati mancanti, se due progetti (anche di elenchi diversi)
// hanno lo stesso identificativo o se le versioni IT e EN non corrispondono.
function validate() {
  if (!import.meta.env.DEV) return;
  const seen = new Map();
  for (const { name, list, listEn } of sources) {
    // Stessi progetti, stessi id e stesso ordine nelle due lingue
    if (list.map((p) => p.id).join() !== listEn.map((p) => p.id).join()) {
      console.warn(`[dati] ${name}: id o ordine diversi tra content/it e content/en`);
    }
    for (const p of list) {
      const where = `${name} → "${p.id ?? p.title ?? '?'}"`;
      if (!p.id || !/^[a-z0-9-]+$/.test(p.id)) console.warn(`[dati] ${where}: id mancante o non valido (solo minuscole, numeri, trattini)`);
      if (seen.has(p.id)) console.warn(`[dati] ${where}: id duplicato, già usato in ${seen.get(p.id)}`);
      seen.set(p.id, name);
      for (const field of ['title', 'category', 'imageAlt']) {
        if (!p[field]) console.warn(`[dati] ${where}: campo "${field}" mancante`);
      }
      if (!p.image && !p.imagePlaceholder) console.warn(`[dati] ${where}: manca l'immagine (o il segnaposto imagePlaceholder)`);
    }
  }
}

validate();

export const projectIds = new Set(sources.flatMap(({ list }) => list.map((p) => p.id)));
