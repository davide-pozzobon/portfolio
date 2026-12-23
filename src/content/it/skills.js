// Expertise & Skills (italiano): 4 macroaree con competenze in forma di tag.
// Testi definitivi forniti da Davide. Titoli delle aree in inglese in entrambe le lingue.
// Per aggiungere o togliere una competenza basta modificare l'elenco "skills" (anche in en/skills.js).

export const skillsSection = {
  id: 'competenze',
  draft: false,
  title: 'Expertise & Skills',
  icon: 'layers',
  // Etichetta letta dai lettori di schermo prima del nome dell'area
  listLabel: 'Competenze',
  areas: [
    {
      title: 'Business & Process Analysis',
      icon: 'chartColumn',
      skills: [
        'Raccolta requisiti',
        'Analisi funzionale',
        'Mappatura dei processi',
        'Ridisegno dei processi',
        'Controllo di gestione',
        'Privacy e GDPR',
      ],
    },
    {
      title: 'Project & Delivery Management',
      icon: 'clipboardList',
      skills: [
        'Project Management',
        'Agile / Scrum',
        'Coordinamento stakeholder',
        'Gestione fornitori',
        'Test e collaudo (UAT)',
        'Formazione',
        'Change Management',
      ],
    },
    {
      title: 'Digital Transformation',
      icon: 'monitor',
      skills: [
        'ERP',
        'CRM',
        'Integrazione di sistemi',
        'Migrazione dati',
        'Gestione documentale',
        'Digitalizzazione dei processi',
        'Amministrazione Microsoft 365',
      ],
    },
    {
      title: 'AI, Data & Automation',
      icon: 'brainCircuit',
      skills: [
        'Agenti AI',
        'Prompt Design',
        "Sviluppo con l'AI",
        'Automazione dei processi',
        'Dashboard e KPI',
      ],
    },
  ],
};
