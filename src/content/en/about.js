// "About me" section (English). Final texts approved by Davide on 10/12/2026.
// Same structure as content/it/about.js: see the notes there.

// Foto della sezione (verticale 4:5, 1122×1402), diversa da quella della Hero.
import photoFile from '../../assets/images/about/ritratto-chi-sono.webp';

export const about = {
  id: 'chi-sono', // the section id does not change with the language
  draft: false,
  title: 'About me',
  icon: 'fingerprint',

  photo: {
    image: photoFile,
    alt: 'Photo of Davide Pozzobon',
    placeholderLabel: 'Personal photo',
    focus: '50% 20%',
  },

  heading: 'My professional journey',
  paragraphs: [
    'I am a Business Analyst with an analytical and multidisciplinary approach: I bridge business and technology, turning operational needs into concrete digital solutions.',
    'I have worked on web platforms, CRM and ERP systems, system integrations, data migration, document digitalization and process automation, including through the use of artificial intelligence. I follow projects end-to-end: from requirements analysis to testing, through go-live and user adoption and training.',
    'Today I am expanding my skills in Agentic Coding and AI-assisted Solution Building, developing solutions with AI tools; a concrete example is this very portfolio! I am looking for structured, innovative and possibly international environments.',
  ],

  timeline: {
    todayLabel: 'Today',
    workLabel: 'Work experience',
    work: [
      {
        company: 'Zaccariotto e Furlan',
        description: 'Professional services firm (accounting, tax, payroll, management reporting and controlling, extraordinary transactions).',
        roles: [
          {
            year: 2025,
            role: 'Business Analyst & Digital Transformation',
            skills:
              'Process mapping · Automation · CRM · ERP · Integrations · Microsoft 365 · Project management · Stakeholder management',
          },
        ],
      },
      {
        company: 'TreCuori',
        description: 'Corporate welfare technology company.',
        roles: [
          {
            year: 2021,
            role: 'Business Analyst & System Architect',
            skills:
              'Processes · Requirements gathering · Functional analysis · Data integration and migration · Automation and AI · Solution architecture · ERP · Project management',
          },
          {
            year: 2017,
            role: 'Account Manager & Operations',
            skills:
              'Corporate welfare · Client relations · Team coordination · Leadership · Training · General accounting · Cost accounting · Management reporting and controlling · Public tenders',
          },
        ],
      },
      {
        company: 'Alleanza Assicurazioni',
        description: 'Insurance company of the Generali Group.',
        roles: [{ year: 2016, role: 'Insurance Advisor', skills: 'Advisory · Client relations · Sales' }],
      },
      {
        company: 'Chess Clubs and Schools',
        description: null,
        roles: [{ year: 2014, role: 'Chess Instructor', skills: 'Teaching · Analytical thinking · Strategy' }],
      },
    ],

    // Formazione: periodo da "start" a "end". La pill sta alla riga dell'anno di inizio;
    // un segmento colorato sale fino alla posizione dell'anno di fine.
    education: {
      label: 'Education', // non mostrata: solo etichetta per i lettori di schermo
      items: [
        {
          start: 2021,
          end: 2024,
          title: "Bachelor's degree in Political Science, Economic Law – University of Padua",
          note: 'Thesis: "Business Plan: analysis of a business idea in the entertainment industry"',
        },
        {
          start: 2010,
          end: 2015,
          title: 'High school diploma in Business Information Systems – IIS Einaudi-Scarpa, Montebelluna',
          note: null,
        },
      ],
    },
  },

  // Interessi: "icon" è il nome in components/ui/icons.jsx, "tone" il colore ('accent' viola, 'light' bianco)
  offDuty: {
    label: 'Off-duty:',
    items: [
      { icon: 'dance', tone: 'accent', text: 'Latin and urban dancer' },
      { icon: 'wine', tone: 'light', text: 'AIS Sommelier' },
      { icon: 'pullUp', tone: 'accent', text: 'Calisthenics' },
      { icon: 'chessPawn', tone: 'light', text: 'Former chess player and instructor' },
    ],
  },
};
