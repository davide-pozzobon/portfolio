// Segni disegnati da noi per alcune bolle di Tools & Technologies: richiamano il marchio, non sono loghi ufficiali.
// Prendono colore e altezza dal testo che li contiene. Per aggiungerne uno: una voce qui e il suo nome in tools.js ("glyph").
const GLYPHS = {
  // X con il tratto in basso a destra più lungo
  longX: { viewBox: '0 0 30 26', d: 'M3 3 27 24M19 3 4 20' },
  // W leggermente inclinata, con tratti ondulati
  waveW: { viewBox: '0 0 30 26', d: 'M3 6C5 10 4 16 8 22 11 18 11 13 15 9 16 13 16 17 19 20 23 15 22 8 27 3' },
  // Esagono vuoto, solo contorno
  hexagon: { viewBox: '0 0 26 26', d: 'M13 2.5 22.5 8v10L13 23.5 3.5 18V8Z' },
  // J obliqua
  slantJ: { viewBox: '0 0 22 26', d: 'M10 3h9M15 3 11.5 17.5C10.5 22 5 24 3 19' },
};

export function ToolGlyph({ name }) {
  const glyph = GLYPHS[name];
  if (!glyph) return null;
  return (
    <svg
      viewBox={glyph.viewBox}
      height="1.1em"
      fill="none"
      stroke="currentColor"
      strokeWidth="3.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      style={{ display: 'block' }}
    >
      <path d={glyph.d} />
    </svg>
  );
}
