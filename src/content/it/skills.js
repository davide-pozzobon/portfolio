// Expertise & Skills (italiano): 4 macroaree con competenze in forma di tag.
// Nomi delle macroaree e competenze sono PROVVISORI (requisiti §4.4, §11 n.9): ripresi dal mockup.
// Per aggiungere o togliere una competenza basta modificare l'elenco "skills".

export const skillsSection = {
  id: 'competenze',
  draft: true,
  title: 'Expertise & Skills',
  icon: 'layers',
  areas: [
    {
      title: 'Business & Process Analysis',
      icon: 'chartColumn',
      skills: ['Requirements', 'Functional Analysis', 'Process Mapping', 'Process Redesign'],
    },
    {
      title: 'Project & Delivery Management',
      icon: 'clipboardList',
      skills: ['Project Management', 'Product Ownership', 'UAT', 'Vendor Management'],
    },
    {
      title: 'Digital Transformation',
      icon: 'monitor',
      skills: ['ERP', 'CRM', 'Business Applications', 'Integration', 'Change Management'],
    },
    {
      title: 'AI, Data & Automation',
      icon: 'brainCircuit',
      skills: ['AI-assisted Development', 'Workflow Automation', 'Data Analysis'],
    },
  ],
};
