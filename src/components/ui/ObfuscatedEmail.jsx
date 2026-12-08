import { useEffect, useState } from 'react';
import { decodeEmail } from '../../lib/email.js';

// Mostra un indirizzo email cliccabile partendo dalla sua forma codificata.
// L'indirizzo viene ricomposto solo nel browser, dopo il caricamento della pagina:
// nel codice pubblicato non compare mai in chiaro.
export function ObfuscatedEmail({ encoded, loadingLabel, className, children }) {
  const [address, setAddress] = useState('');

  useEffect(() => {
    setAddress(decodeEmail(encoded));
  }, [encoded]);

  if (!address) {
    return <span className={className}>{children?.(loadingLabel) ?? loadingLabel}</span>;
  }

  return (
    <a className={className} href={`mailto:${address}`}>
      {children?.(address) ?? address}
    </a>
  );
}
