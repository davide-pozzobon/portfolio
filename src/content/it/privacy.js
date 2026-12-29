// Informativa privacy (italiano), aperta dal link "Privacy" nel footer. Gemello inglese: content/en/privacy.js.
// Testo definitivo approvato da Davide (29/12/2026), non riformulare.
// Deve restare vero: se cambia il servizio di statistiche, l'hosting o ciò che il sito raccoglie, segnalarlo a Davide.

export const privacy = {
  linkLabel: 'Privacy',
  title: 'Privacy',
  close: 'Chiudi',
  intro: 'Questo sito non usa cookie e non ti chiede dati personali.',
  blocks: [
    {
      label: 'Statistiche.',
      text: "Per sapere quante persone visitano il sito uso GoatCounter. Raccoglie dati in forma aggregata: numero di visite, sito di provenienza, browser, sistema operativo, dimensione dello schermo e Paese. L'indirizzo IP non viene salvato nelle statistiche.",
    },
    {
      label: 'Hosting.',
      text: "Il sito è ospitato su GitHub Pages. GitHub può registrare l'indirizzo IP dei visitatori per motivi di sicurezza.",
    },
    {
      label: 'Contatti.',
      text: 'Se mi scrivi, uso i tuoi dati solo per risponderti. Per qualsiasi domanda trovi la mia email nella sezione Contatti.',
    },
  ],
  policies: {
    label: 'Informative complete:',
    links: [
      { label: 'GoatCounter', url: 'https://www.goatcounter.com/help/privacy' },
      { label: 'GitHub', url: 'https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement' },
    ],
  },
};
