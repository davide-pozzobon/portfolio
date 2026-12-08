// Testi generali del sito (italiano). In futuro: content/en/site.js.
// draft: true = segnaposto [PROVVISORIO]: il sito mostra il badge "PROVVISORIO".
// In fase contenuti si sostituisce il testo e si toglie draft.

import portraitPlaceholder from '../../assets/images/portrait-placeholder.svg';

export const site = {
  lang: 'it',
  ownerName: 'Davide Pozzobon',

  // Etichette generiche dell'interfaccia
  ui: {
    draftBadge: 'Provvisorio',
    draftBanner: 'Anteprima di sviluppo — i contenuti contrassegnati come PROVVISORIO non sono definitivi',
    showDraftBanner: true,
  },

  // Intestazione minimale: monogramma + collegamenti rapidi (icone)
  header: {
    monogram: 'DP.',
    monogramLabel: 'Davide Pozzobon — inizio pagina',
    links: [
      // url: null = link non ancora disponibile [PROVVISORIO]
      { type: 'linkedin', label: 'Profilo LinkedIn', url: null, draft: true },
      { type: 'github', label: 'Profilo GitHub', url: 'https://github.com/davide-pozzobon' },
      { type: 'email', label: 'Vai ai contatti', target: 'contatti' },
    ],
  },

  hero: {
    draft: true,
    eyebrow: 'Business & Technology', // titolo professionale [PROVVISORIO]
    name: 'Davide Pozzobon',
    domains: ['Business Analysis', 'Digital Transformation', 'Process Improvement', 'AI & Automation'],
    intro:
      'Testo di presentazione segnaposto: due o tre righe su chi sono, cosa faccio e quale valore porto alle aziende, dall’analisi delle esigenze al rilascio delle soluzioni.',
    cta: { label: 'Contattami', target: 'contatti' },
  },

  // Ritratto della Hero. Per attivare il video basta indicare il file in "video":
  // la foto resta come copertina e come alternativa (movimento ridotto, risparmio dati).
  portrait: {
    draft: true,
    image: portraitPlaceholder,
    video: null,
    alt: 'Ritratto di Davide Pozzobon (immagine segnaposto)',
    caption: 'Foto segnaposto — qui andrà il ritratto, poi il video in loop',
  },

  // Tre indicatori del profilo complessivo (2-3 parole ciascuno, requisiti §4.1)
  indicators: {
    draft: true,
    label: 'Indicatori del profilo',
    items: [
      { value: '6+', label: 'Anni di esperienza' },
      { icon: 'workflow', label: 'End-to-End Delivery' },
      { icon: 'sparkles', label: 'Digital Innovation' },
    ],
  },
};
