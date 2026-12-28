// Sezione "Chi sono" (italiano). Testi definitivi approvati da Davide il 10/12/2026.
// ECCEZIONE alla regola sui nomi: in questa sezione (timeline) i datori di lavoro sono nominati.
// Nelle altre sezioni (Progetti, AI Lab) le aziende restano SEMPRE anonime.
//
// Timeline: ogni ruolo e ogni titolo di studio ha un anno ("year"). Le due colonne
// (lavoro e formazione) sono allineate per anno in automatico: basta indicare l'anno giusto.
// Le competenze sono scritte come nel testo approvato, separate da " · ".

// Foto della sezione (verticale 4:5, 1122×1402), diversa da quella della Hero.
import photoFile from '../../assets/images/about/ritratto-chi-sono.webp';

export const about = {
  id: 'chi-sono',
  draft: false,
  title: 'Chi sono',
  icon: 'fingerprint',

  photo: {
    image: photoFile,
    alt: 'Fotografia di Davide Pozzobon',
    placeholderLabel: 'Fotografia personale',
    // Punto della foto che resta sempre visibile quando il riquadro la ritaglia (orizzontale, verticale)
    focus: '50% 20%',
  },

  heading: 'Il mio percorso professionale',
  paragraphs: [
    'Sono un Business Analyst con un approccio analitico e multidisciplinare: faccio da raccordo tra business e tecnologia, trasformando esigenze operative in soluzioni digitali concrete.',
    "Ho lavorato su piattaforme web, CRM ed ERP, integrazioni tra sistemi, migrazione dei dati, digitalizzazione documentale e automazione dei processi, anche attraverso l'utilizzo dell'intelligenza artificiale. Seguo i progetti end-to-end: dall'analisi dei requisiti al testing, fino al go-live e all'adozione e formazione da parte degli utenti.",
    "Oggi sto ampliando le mie competenze nella comprensione dell'Agentic Coding e nell'AI-assisted Solution Building, sviluppando soluzioni con strumenti AI; un esempio di progetto concreto è proprio questo mio portfolio! Cerco contesti strutturati, innovativi e possibilmente internazionali.",
  ],

  timeline: {
    todayLabel: 'Oggi',
    workLabel: 'Esperienze lavorative',
    work: [
      {
        company: 'Zaccariotto e Furlan',
        description: 'Studio di servizi professionali (amministrazione, fisco, lavoro, controllo di gestione, attività straordinarie).',
        roles: [
          {
            year: 2025,
            role: 'Business Analyst & Digital Transformation',
            skills:
              'Processi e mappatura · Automazione · CRM · ERP · Integrazioni · Microsoft 365 · Project management · Gestione stakeholder',
          },
        ],
      },
      {
        company: 'TreCuori',
        description: 'Azienda tecnologica del welfare aziendale.',
        roles: [
          {
            year: 2021,
            role: 'Business Analyst & System Architect',
            skills:
              'Processi · Raccolta dei requisiti · Analisi funzionale · Integrazione e migrazione dati · Automazione e AI · Architettura delle soluzioni · ERP · Project management',
          },
          {
            year: 2017,
            role: 'Account Manager & Operations',
            skills:
              'Welfare aziendale · Rapporto con il cliente · Coordinamento del team · Leadership · Formazione · Contabilità generale · Contabilità analitica · Controllo di gestione · Appalti e bandi pubblici',
          },
        ],
      },
      {
        company: 'Alleanza Assicurazioni',
        description: 'Compagnia assicurativa del Gruppo Generali.',
        roles: [{ year: 2016, role: 'Consulente assicurativo', skills: 'Consulenza · Rapporto con il cliente · Vendita' }],
      },
      {
        company: 'Circoli e Scuole di Scacchi',
        description: null,
        roles: [{ year: 2014, role: 'Istruttore di scacchi', skills: 'Didattica · Pensiero analitico · Strategia' }],
      },
    ],

    // Formazione: periodo da "start" a "end". La pill sta alla riga dell'anno di inizio;
    // un segmento colorato sale fino alla posizione dell'anno di fine.
    education: {
      label: 'Formazione', // non mostrata: solo etichetta per i lettori di schermo
      items: [
        {
          start: 2021,
          end: 2024,
          title: "Laurea in Scienze Politiche, Diritto dell'Economia – Università di Padova",
          note: 'Tesi: "Business Plan: analisi di un\'idea imprenditoriale nel settore dell\'entertainment"',
        },
        {
          start: 2010,
          end: 2015,
          title: 'Diploma in Sistemi Informativi Aziendali – IIS Einaudi-Scarpa, Montebelluna',
          note: '(Ragioniere programmatore)',
        },
      ],
    },
  },

  // Interessi: "icon" è il nome in components/ui/icons.jsx, "tone" il colore ('accent' viola, 'light' bianco)
  offDuty: {
    label: 'Off-duty:',
    items: [
      { icon: 'dance', tone: 'accent', text: 'Ballerino latino e urban' },
      { icon: 'wine', tone: 'light', text: 'Sommelier AIS' },
      { icon: 'pullUp', tone: 'accent', text: 'Calisthenics' },
      { icon: 'chessPawn', tone: 'light', text: 'Ex atleta e istruttore di scacchi' },
    ],
  },
};
