import { useId } from 'react';

// Segni disegnati da noi per alcune bolle di Tools & Technologies.
// Prendono colore e altezza dal testo che li contiene. Per aggiungerne uno: una voce qui e il suo nome in tools.js ("glyph").
// Campi: viewBox, d (linee), width (spessore delle linee), height (altezza in em, se diversa da 1.1), fill (parti piene).
const GLYPHS = {
  // X con il tratto in basso a destra più lungo (ARXivar)
  longX: { viewBox: '0 0 30 26', d: 'M3 3 27 24M19 3 4 20', width: 3.4 },
  // Esagono vuoto, solo contorno (Tustena CRM)
  hexagon: { viewBox: '0 0 26 26', d: 'M13 2.5 22.5 8v10L13 23.5 3.5 18V8Z', width: 3.4 },
  // W a onda, inclinata, con le estremità arrotondate (Wildix)
  waveW: {
    viewBox: '22 20 180 180',
    d: 'M38 74C60 96 68 186 87 186 102 186 92 50 110 50 128 50 138 181 157 181 176 181 168 66 189 38',
    width: 21,
    height: 1.2,
    fill: 'M26 74a12 12 0 1 0 24 0a12 12 0 1 0-24 0ZM178 37a11 11 0 1 0 22 0a11 11 0 1 0-22 0Z',
  },
  // J larga con la base ad arco (JGalileo)
  wideJ: { viewBox: '-10 18 262 220', d: 'M236 34V170C236 206 190 222 126 222 60 222 12 212 7 184', width: 27, height: 1.1 },
  // Cilindro da database (SQL)
  database: {
    viewBox: '0 0 26 28',
    d: 'M3 6c0-2.5 4.5-4 10-4s10 1.5 10 4-4.5 4-10 4S3 8.5 3 6ZM3 6v16c0 2.5 4.5 4 10 4s10-1.5 10-4V6M3 14c0 2.5 4.5 4 10 4s10-1.5 10-4',
    width: 2.4,
    height: 1.2,
  },
  // Mappa mentale: nodo centrale e rami (MindManager)
  mindMap: {
    viewBox: '0 0 34 28',
    d: 'M17 14C11 14 12 5 6 5M17 14H5M17 14C11 14 12 23 6 23M17 14C23 14 22 7 28 7M17 14C23 14 22 21 28 21',
    width: 1.9,
    height: 1.2,
    fill: 'M11.5 14a5.5 5.5 0 1 0 11 0a5.5 5.5 0 1 0-11 0ZM2 5a3 3 0 1 0 6 0a3 3 0 1 0-6 0ZM1 14a3 3 0 1 0 6 0a3 3 0 1 0-6 0ZM2 23a3 3 0 1 0 6 0a3 3 0 1 0-6 0ZM26 7a3 3 0 1 0 6 0a3 3 0 1 0-6 0ZM26 21a3 3 0 1 0 6 0a3 3 0 1 0-6 0Z',
  },
};

export function ToolGlyph({ name }) {
  if (name === 'stripedZ') return <StripedZ />;
  const glyph = GLYPHS[name];
  if (!glyph) return null;
  return (
    <svg
      viewBox={glyph.viewBox}
      height={`${glyph.height ?? 1.1}em`}
      fill="none"
      stroke="currentColor"
      strokeWidth={glyph.width}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      style={{ display: 'block' }}
    >
      <path d={glyph.d} />
      {glyph.fill && <path d={glyph.fill} fill="currentColor" stroke="none" />}
    </svg>
  );
}

// Z chiara dentro una sagoma a righe orizzontali (Zucchetti). Righe meno numerose e più spesse
// dell'originale: a questa misura quelle sottili si confonderebbero.
function StripedZ() {
  const id = useId();
  return (
    <svg viewBox="74 41 575 656" height="1.45em" aria-hidden="true" style={{ display: 'block' }}>
      <clipPath id={id}>
        <path d="M170 45 325 217H553V378H645V538H553V693L410 525H170V393H78V205H170Z" />
      </clipPath>
      <path clipPath={`url(#${id})`} d="M361 45V693" stroke="currentColor" strokeWidth="600" strokeDasharray="38 23" />
      <path d="M262 217 205 290H365L170 525H465L525 452H357L553 217Z" fill="var(--color-text)" />
    </svg>
  );
}
