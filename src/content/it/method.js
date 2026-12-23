// "Il mio metodo" (italiano): quattro fasi collegate (requisiti §4.7).
// Testi definitivi forniti da Davide (23/12/2026): non riformulare.
//
// example    esempio cliccabile sotto la fase: apre il popup del progetto "projectId"
//            (id di projects.js). I testi del popup arrivano da lì: non copiarli qui.

export const methodSection = {
  id: 'metodo',
  title: 'Il mio metodo',
  subtitle: 'Dal problema alla soluzione.',
  icon: 'route',
  phases: [
    {
      name: 'Analisi',
      icon: 'search',
      text: 'Parlo con chi svolge il lavoro ogni giorno, mappo i processi esistenti e raccolgo i requisiti.',
      example: {
        text: "Audit interni e mappatura dei processi in un'azienda appena acquisita",
        projectId: 'process-review',
      },
    },
    {
      name: 'Progettazione',
      icon: 'brain',
      text: "Ridisegno i processi, scrivo l'analisi funzionale e valuto fornitori e soluzioni.",
      example: {
        text: '11 flussi documentali e 46 classi definite in ARXivar',
        projectId: 'arxivar',
      },
    },
    {
      name: 'Realizzazione',
      icon: 'hammer',
      text: "Coordino sviluppatori e fornitori, eseguo test e collaudo e seguo il rilascio. Nei progetti personali sviluppo io, con l'AI.",
      example: {
        text: '4 fornitori coordinati per un CRM su misura',
        projectId: 'custom-crm',
      },
    },
    {
      name: 'Risultati',
      icon: 'trophy',
      text: 'Formo gli utenti, controllo che la soluzione venga usata e misuro i risultati.',
      example: {
        text: 'Da 18 minuti a 12 secondi per ogni scheda prodotto',
        projectId: 'ai-product-content',
      },
    },
  ],
};
