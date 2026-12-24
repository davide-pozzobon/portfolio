// Contatti e footer (italiano). Nessun CV (decisione v1.1).
//
// EMAIL: qui NON si scrive mai l'indirizzo in chiaro, solo la sua forma codificata.
// Per ottenere la forma codificata di un indirizzo:
//   npm run encode-email -- indirizzo@dominio.it
// e incollare il risultato in "emailEncoded".
// È salvata solo qui: content/en/contact.js la riprende da questo file.
// Testi definitivi forniti da Davide (24/12/2026). Instagram e Facebook: esclusi per scelta.

export const contactSection = {
  id: 'contatti',
  draft: false,
  title: 'Entriamo in contatto',
  message: 'Opportunità professionali e collaborazioni',
  emailEncoded: 'bW9jLmxpYW1nQDdub2JvenpvcC5lZGl2YWQ=',
  emailLabel: 'Email',
  emailLoading: 'Indirizzo email', // testo mostrato per un istante prima che l'indirizzo venga ricomposto
  links: [
    // url: null = link non disponibile: compare la scritta "unavailable"
    { type: 'linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/in/davidepozzobon7/' },
    { type: 'github', label: 'GitHub', url: 'https://github.com/davide-pozzobon' },
  ],
  unavailable: 'link in arrivo',
};

export const footer = {
  name: 'Davide Pozzobon',
  tagline: 'Professional Portfolio',
  // Attribuzione richiesta dalla licenza CC BY 4.0 dei loghi selfh.st: non togliere finché si usano
  credits: {
    before: 'Alcuni loghi:',
    source: { label: 'selfh.st/icons', url: 'https://github.com/selfhst/icons' },
    license: { label: 'CC BY 4.0', url: 'https://creativecommons.org/licenses/by/4.0/deed.it' },
    after: 'I marchi appartengono ai rispettivi proprietari.',
  },
};

export const backToTop = {
  label: 'Torna su',
  // Compare dopo aver scorso questa frazione dell'altezza dello schermo
  showAfterViewports: 1.2,
};
