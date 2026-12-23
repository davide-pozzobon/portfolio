// "My Method" (English): four connected phases. Same structure as content/it/method.js.
// Final texts provided by Davide (23/12/2026): do not rephrase.

export const methodSection = {
  id: 'metodo', // the section id does not change with the language
  title: 'My Method',
  subtitle: 'From problem to solution.',
  icon: 'route',
  phases: [
    {
      name: 'Analysis',
      icon: 'search',
      text: 'I talk to the people who do the work every day, map existing processes and gather requirements.',
      example: {
        text: 'Internal audits and process mapping in a newly acquired company',
        projectId: 'process-review',
      },
    },
    {
      name: 'Design',
      icon: 'brain',
      text: 'I redesign processes, write the functional analysis and evaluate vendors and solutions.',
      example: {
        text: '11 document workflows and 46 document classes defined in ARXivar',
        projectId: 'arxivar',
      },
    },
    {
      name: 'Delivery',
      icon: 'hammer',
      text: 'I coordinate developers and vendors, carry out testing and UAT, and oversee the release. In my personal projects, I do the development myself, with AI.',
      example: {
        text: '4 vendors coordinated for a customized CRM',
        projectId: 'custom-crm',
      },
    },
    {
      name: 'Results',
      icon: 'trophy',
      text: 'I train users, check that the solution is being used and measure the results.',
      example: {
        text: 'From 18 minutes to 12 seconds per product listing',
        projectId: 'ai-product-content',
      },
    },
  ],
};
