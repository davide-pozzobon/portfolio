// Contatori KPI: individua l'unico numero dentro un valore testuale (es. "~2.000", "-60%")
// e permette di riscriverlo con un valore intermedio, mantenendo prefisso, suffisso e formato
// italiano (punto per le migliaia, virgola per i decimali).
// Se il valore ha zero o più numeri (es. "5 → 2") oppure vale 0, non si anima.

const NUMBER = /\d{1,3}(?:\.\d{3})+(?:,\d+)?|\d+(?:,\d+)?/g;

export function parseKpiValue(text) {
  if (typeof text !== 'string') return null;
  const matches = [...text.matchAll(NUMBER)];
  if (matches.length !== 1) return null;
  const [raw] = matches[0];
  const grouped = raw.includes('.');
  const [intPart, decPart = ''] = raw.split(',');
  const target = Number(`${intPart.replaceAll('.', '')}.${decPart || 0}`);
  if (!Number.isFinite(target) || target === 0) return null;
  return {
    target,
    decimals: decPart.length,
    grouped,
    before: text.slice(0, matches[0].index),
    after: text.slice(matches[0].index + raw.length),
  };
}

export function formatKpiValue(parsed, current) {
  const fixed = current.toFixed(parsed.decimals);
  const [intPart, decPart] = fixed.split('.');
  const int = parsed.grouped ? intPart.replace(/\B(?=(\d{3})+(?!\d))/g, '.') : intPart;
  return `${parsed.before}${int}${decPart ? `,${decPart}` : ''}${parsed.after}`;
}
