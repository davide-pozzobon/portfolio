// "About me" section (English). Final texts approved by Davide on 10/12/2026.
// Same structure as content/it/about.js: see the notes there.

// Foto della sezione: src/assets/images/about/ritratto-chi-sono.webp (1122×1402, 4:5).
// Finché il file non c'è si mostra il riquadro segnaposto.
const photoFile = Object.values(
  import.meta.glob('../../assets/images/about/ritratto-chi-sono.webp', { eager: true, import: 'default' }),
)[0];

export const about = {
  id: 'chi-sono', // the section id does not change with the language
  draft: false,
  title: 'About me',
  icon: 'user',

  photo: {
    image: photoFile ?? null,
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
        description: 'Professional services firm (accounting, tax, payroll, management control, extraordinary transactions).',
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
              'Corporate welfare · Client relations · Team coordination · Leadership · Training · General accounting · Cost accounting · Management control',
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

    education: {
      label: 'Education',
      items: [
        {
          year: 2021,
          title: "Bachelor's degree in Political Science, Economic Law – University of Padua",
          note: 'Thesis: "Business Plan: analysis of a business idea in the entertainment industry"',
        },
        {
          year: 2010,
          title: 'Diploma in Business Information Systems – IIS Einaudi-Scarpa, Montebelluna',
          note: '(Accounting & IT technical diploma)',
        },
      ],
    },
  },

  offDuty: 'Off-duty: Latin and urban dancer | AIS Sommelier | Calisthenics | Former chess player and instructor',
};
