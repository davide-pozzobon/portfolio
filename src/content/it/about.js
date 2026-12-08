// Sezione "Chi sono" (italiano). draft: true = segnaposto [PROVVISORIO].
// Datori di lavoro SEMPRE in forma anonima (requisiti §1.2): la descrizione definitiva
// di ciascuno si decide in fase contenuti (requisiti §11 n.7).

export const about = {
  id: 'chi-sono',
  draft: true,
  title: 'Chi sono',
  icon: 'user',

  // image: null = mostra il riquadro segnaposto "Fotografia personale"
  photo: {
    image: null,
    alt: 'Fotografia di Davide Pozzobon',
    placeholderLabel: 'Fotografia personale',
  },

  heading: 'Il mio percorso professionale',
  paragraphs: [
    'Paragrafo segnaposto sul profilo: chi sono, da dove arrivo e come si è evoluto il mio ruolo tra Business e IT.',
    'Paragrafo segnaposto sull’approccio: come lavoro con stakeholder, team tecnici e fornitori, e quali responsabilità ho gestito.',
    'Paragrafo segnaposto sulla direzione di crescita: interessi tecnologici, automazione e sviluppo assistito dall’AI.',
  ],

  timeline: {
    label: 'Percorso professionale',
    items: [
      {
        period: '20XX – oggi',
        org: 'Contesto aziendale anonimo (da definire)',
        role: 'Digital Transformation Analyst',
      },
      {
        period: '20XX – 20XX',
        org: 'Contesto aziendale anonimo (da definire)',
        role: 'Business Analysis · Product Ownership',
      },
      {
        period: '20XX – 20XX',
        org: 'Esperienze precedenti e formazione',
        role: 'Approfondimento da definire',
      },
    ],
  },
};
