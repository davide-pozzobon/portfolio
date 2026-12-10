// Raccolta dei testi per lingua.
// - Ogni file di content/it/ ha (o avrà) il suo gemello in content/en/ con gli stessi nomi.
// - Se in inglese un file o un singolo blocco non esiste ancora, si usa quello italiano:
//   così le sezioni non ancora tradotte in EN mostrano il testo italiano.

const it = import.meta.glob('./it/*.js', { eager: true });
const en = import.meta.glob('./en/*.js', { eager: true });

function byName(modules, lang) {
  const out = {};
  for (const [path, mod] of Object.entries(modules)) {
    out[path.replace(`./${lang}/`, '').replace('.js', '')] = mod;
  }
  return out;
}

const content = { it: byName(it, 'it'), en: byName(en, 'en') };

// Esempio: getContent('en', 'about') → { about: …testi inglesi… }
export function getContent(lang, name) {
  const base = content.it[name];
  if (!base) throw new Error(`[testi] file "${name}.js" mancante in content/it/`);
  if (lang === 'it') return base;
  return { ...base, ...content[lang]?.[name] };
}
