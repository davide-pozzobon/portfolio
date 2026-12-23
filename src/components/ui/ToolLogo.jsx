// Loghi ufficiali nelle bolle di Tools & Technologies: file in src/assets/logos/ (fonti e licenze in LICENZE.md).
// L'immagine è decorativa (alt vuoto): il nome dello strumento è sempre scritto sotto.
const files = import.meta.glob('../../assets/logos/*.svg', { eager: true, import: 'default' });

// Altezza in em. Correzioni per dare a tutti un peso visivo simile: più basso se largo o molto pieno.
const DEFAULT_HEIGHT = 1.25;
const HEIGHTS = { ibm: 0.8, miro: 1.1 };

export function ToolLogo({ name }) {
  const src = files[`../../assets/logos/${name}.svg`];
  if (!src) return null;
  return <img src={src} alt="" draggable="false" style={{ display: 'block', width: 'auto', height: `${HEIGHTS[name] ?? DEFAULT_HEIGHT}em` }} />;
}
