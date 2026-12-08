// Uso: npm run encode-email -- indirizzo@dominio.it
// Stampa la forma codificata da incollare in src/content/it/contact.js (campo emailEncoded).
import { encodeEmail, decodeEmail } from '../src/lib/email.js';

const address = process.argv[2];
if (!address || !address.includes('@')) {
  console.error('Indica un indirizzo email, es.: npm run encode-email -- nome@dominio.it');
  process.exit(1);
}
const encoded = encodeEmail(address);
if (decodeEmail(encoded) !== address) {
  console.error('Errore di codifica: riprova.');
  process.exit(1);
}
console.log(encoded);
