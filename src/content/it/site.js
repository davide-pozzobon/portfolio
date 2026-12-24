// Testi generali del sito (italiano): barra in alto, Hero, ritratto, indicatori. Gemello inglese: content/en/site.js.
// Hero e indicatori: testi definitivi forniti da Davide (24/12/2026), non riformulare.
// draft: true = segnaposto [PROVVISORIO]: il sito mostra il badge "PROVVISORIO".
// Resta solo sul ritratto, finché non arriva l'immagine definitiva.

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
      // url: null = link non disponibile (icona visibile ma non cliccabile)
      { type: 'linkedin', label: 'Profilo LinkedIn', url: 'https://www.linkedin.com/in/davidepozzobon7/' },
      { type: 'github', label: 'Profilo GitHub', url: 'https://github.com/davide-pozzobon' },
      { type: 'email', label: 'Vai ai contatti', target: 'contatti' },
    ],
  },

  hero: {
    draft: false,
    eyebrow: 'Business Analyst & Digital Transformation', // titolo professionale (mostrato in maiuscolo dallo stile)
    name: 'Davide Pozzobon',
    domains: ['Project Management', 'Process Improvement', 'Systems Integration', 'AI & Automation'],
    intro:
      "Trasformo processi lenti e manuali in soluzioni digitali che le persone usano davvero: ERP, CRM, piattaforme web e agenti AI. Seguo ogni progetto dall'analisi alla formazione degli utenti.",
    // Seconda frase, su una riga separata: "strong" è la parte in grassetto bianco.
    // Il numero è scritto a mano: aggiornarlo (anche in en/) quando si aggiunge un progetto professionale.
    projectsLine: { before: 'Qui sotto trovi', strong: '15 progetti reali', after: ': problema, soluzione e risultati.' },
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

  // Tre indicatori del profilo complessivo (requisiti §4.1): un valore o un'icona, più una breve etichetta
  indicators: {
    draft: false,
    label: 'Indicatori del profilo',
    items: [
      { value: '5+ anni', label: 'da Business Analyst' },
      { icon: 'workflow', label: "Dall'analisi al go-live" },
      { icon: 'sparkles', label: "Sviluppo con l'AI" },
    ],
  },
};
