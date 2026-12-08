// Offuscamento dell'email contro la raccolta automatica di indirizzi (spam).
// Nel codice l'indirizzo è salvato rovesciato e codificato (base64): i programmi che
// cercano testi del tipo "nome@dominio" nel codice non lo trovano. Il browser del
// visitatore lo ricompone solo al momento di mostrarlo.
// Limite: un programma che esegue la pagina come un vero browser può comunque leggerlo.

export function encodeEmail(address) {
  const reversed = [...address].reverse().join('');
  return typeof btoa === 'function' ? btoa(reversed) : Buffer.from(reversed, 'utf8').toString('base64');
}

export function decodeEmail(encoded) {
  try {
    return [...atob(encoded)].reverse().join('');
  } catch {
    return '';
  }
}
