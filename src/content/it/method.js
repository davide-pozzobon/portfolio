// "Il mio metodo" (italiano): quattro fasi collegate (requisiti §4.7).
// Testi PROVVISORI, ripresi dalle specifiche. Il nome della fase 2 ("Design" o
// "Progettazione") si decide in fase contenuti (requisiti §11 n.3).

export const methodSection = {
  id: 'metodo',
  draft: true,
  title: 'Il mio metodo',
  subtitle: 'Dal problema alla soluzione.',
  icon: 'route',
  phases: [
    {
      name: 'Analisi',
      icon: 'search',
      text: 'Comprendere le esigenze, ascoltare gli stakeholder, analizzare i processi esistenti e individuare inefficienze e opportunità.',
    },
    {
      name: 'Design',
      icon: 'penTool',
      text: 'Definire processi TO-BE, requisiti, funzionalità e soluzioni.',
    },
    {
      name: 'Delivery',
      icon: 'rocket',
      text: 'Coordinare implementazione, testing, rilascio e adozione delle soluzioni. Nei progetti personali, realizzarle direttamente con lo sviluppo assistito dall’AI.',
    },
    {
      name: 'Impatto',
      icon: 'chartColumn',
      text: 'Misurare i benefici, raccogliere feedback e migliorare progressivamente la soluzione.',
    },
  ],
};
