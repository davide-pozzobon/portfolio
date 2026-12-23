// Contatori KPI: individua l'unico numero dentro un valore testuale (es. "~2.000", "-60%")
// e permette di riscriverlo con un valore intermedio, mantenendo prefisso, suffisso e formato.
// Formati riconosciuti dal valore stesso:
//   italiano  1.200.000  12,5   (punto per le migliaia, virgola per i decimali)
//   inglese   1,200,000  12.5   (virgola per le migliaia, punto per i decimali)
// Un solo separatore seguito da tre cifre ("5.000", "5,000") indica sempre le migliaia.
// Se il valore ha zero o più numeri (es. "5 → 2", "24/7") oppure vale 0, non si anima.

const NUMBER = /\d+(?:[.,]\d+)*/g;
const FORMATS = [
  { thousands: '.', decimal: ',', pattern: /^\d{1,3}(?:\.\d{3})+(?:,\d+)?$/ },
  { thousands: ',', decimal: '.', pattern: /^\d{1,3}(?:,\d{3})+(?:\.\d+)?$/ },
  { thousands: '', decimal: ',', pattern: /^\d+(?:,\d+)?$/ },
  { thousands: '', decimal: '.', pattern: /^\d+\.\d+$/ },
];

export function parseKpiValue(text) {
  if (typeof text !== 'string') return null;
  const matches = [...text.matchAll(NUMBER)];
  if (matches.length !== 1) return null;
  const [raw] = matches[0];
  const format = FORMATS.find((f) => f.pattern.test(raw));
  if (!format) return null;
  const { thousands, decimal } = format;
  const [intPart, decPart = ''] = raw.split(decimal);
  const target = Number(`${thousands ? intPart.replaceAll(thousands, '') : intPart}.${decPart || 0}`);
  if (!Number.isFinite(target) || target === 0) return null;
  return {
    target,
    decimals: decPart.length,
    thousands,
    decimal,
    before: text.slice(0, matches[0].index),
    after: text.slice(matches[0].index + raw.length),
  };
}

export function formatKpiValue(parsed, current) {
  const fixed = current.toFixed(parsed.decimals);
  const [intPart, decPart] = fixed.split('.');
  const int = parsed.thousands ? intPart.replace(/\B(?=(\d{3})+(?!\d))/g, parsed.thousands) : intPart;
  return `${parsed.before}${int}${decPart ? `${parsed.decimal}${decPart}` : ''}${parsed.after}`;
}
