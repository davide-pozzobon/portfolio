// Expertise & Skills (inglese): stessa struttura e stesso ordine di it/skills.js.

export const skillsSection = {
  id: 'competenze', // the section id does not change with the language
  draft: false,
  title: 'Expertise & Skills',
  icon: 'layers',
  // Etichetta letta dai lettori di schermo prima del nome dell'area
  listLabel: 'Skills',
  areas: [
    {
      title: 'Business & Process Analysis',
      icon: 'chartColumn',
      skills: [
        'Requirements Gathering',
        'Functional Analysis',
        'Process Mapping',
        'Process Redesign',
        'Management Reporting & Controlling',
        'Privacy & GDPR',
      ],
    },
    {
      title: 'Project & Delivery Management',
      icon: 'clipboardList',
      skills: [
        'Project Management',
        'Agile / Scrum',
        'Stakeholder Coordination',
        'Vendor Management',
        'Testing & UAT',
        'Training',
        'Change Management',
      ],
    },
    {
      title: 'Digital Transformation',
      icon: 'monitor',
      skills: [
        'ERP',
        'CRM',
        'Systems Integration',
        'Data Migration',
        'Document Management',
        'Process Digitization',
        'Microsoft 365 Administration',
      ],
    },
    {
      title: 'AI, Data & Automation',
      icon: 'brainCircuit',
      skills: [
        'AI Agents',
        'Prompt Design',
        'AI-assisted Development',
        'Process Automation',
        'Dashboards & KPIs',
      ],
    },
  ],
};
