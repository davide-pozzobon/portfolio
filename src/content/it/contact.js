// Contatti e footer (italiano). Nessun CV (decisione v1.1).
//
// EMAIL: qui NON si scrive mai l'indirizzo in chiaro, solo la sua forma codificata.
// Per ottenere la forma codificata di un indirizzo:
//   npm run encode-email -- indirizzo@dominio.it
// e incollare il risultato in "emailEncoded".
// Valore attuale: indirizzo SEGNAPOSTO su dominio di esempio (example.com), non reale.

export const contactSection = {
  id: 'contatti',
  draft: true,
  title: 'Entriamo in contatto',
  message: 'Opportunità professionali e collaborazioni',
  emailEncoded: 'bW9jLmVscG1heGVAZW1vbmdvYy5lbW9u',
  emailLabel: 'Email',
  emailLoading: 'Indirizzo email', // testo mostrato per un istante prima che l'indirizzo venga ricomposto
  links: [
    // url: null = link non ancora disponibile [PROVVISORIO]
    { type: 'linkedin', label: 'LinkedIn', url: null },
    { type: 'github', label: 'GitHub', url: 'https://github.com/davide-pozzobon' },
  ],
  unavailable: 'link in arrivo',
};

export const footer = {
  name: 'Davide Pozzobon',
  tagline: 'Professional Portfolio',
};

export const backToTop = {
  label: 'Torna su',
  // Compare dopo aver scorso questa frazione dell'altezza dello schermo
  showAfterViewports: 1.2,
};
