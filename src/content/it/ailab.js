// AI Lab — progetti personali (italiano). Stessa logica dei progetti professionali:
// ogni progetto è descritto una volta sola e ha un link diretto (…/portfolio/#id).
//
// Campi in più rispetto ai progetti professionali:
//   summary           breve descrizione (nella card)
//   tech              tecnologie principali (nella card e nell'approfondimento)
//   links             collegamenti opzionali: demo, repository GitHub { label, url }
//   image: null       mostra il riquadro "Screenshot reale" finché non c'è lo screenshot
//   imagePlaceholder  testo e icona del riquadro segnaposto
//
// Testi PROVVISORI: contenuti definitivi in fase contenuti (requisiti §4.6, §11 n.8).

export const aiLabSection = {
  id: 'ai-lab',
  title: 'AI Lab',
  subtitle: 'Progetti personali e AI-assisted development',
  icon: 'sparkles',
  cardKpiCount: 0,
  labels: {
    explore: 'Scopri il progetto',
    caseStudy: 'Progetto',
    // count = progetti in più rispetto a quelli in evidenza (calcolato dai dati)
    showAll: (count) => (count === 1 ? 'Mostra un altro progetto' : `Mostra altri ${count} progetti`),
    showLess: 'Mostra meno',
    collapse: 'Riduci finestra',
    close: 'Chiudi approfondimento',
    kpis: 'Indicatori principali',
    tags: 'Tecnologie',
    links: 'Collegamenti',
  },
  storyBlocks: [
    { key: 'need', title: 'L’esigenza', icon: 'target' },
    { key: 'features', title: 'Funzionalità', icon: 'blocks' },
    { key: 'aiProcess', title: 'Sviluppo assistito dall’AI', icon: 'sparkles' },
    { key: 'challenges', title: 'Difficoltà e soluzioni', icon: 'flag' },
    { key: 'result', title: 'Il risultato', icon: 'trendingUp' },
  ],
};

const placeholderStory = {
  need: 'Testo segnaposto: problema o esigenza personale da cui nasce il progetto.',
  features: 'Testo segnaposto: requisiti e funzionalità implementate.',
  aiProcess: 'Testo segnaposto: come è stato usato lo sviluppo assistito dall’AI e quale è stato il mio ruolo.',
  challenges: 'Testo segnaposto: difficoltà affrontate e soluzioni adottate.',
  result: 'Testo segnaposto: risultato ottenuto ed eventuali evoluzioni future.',
};

export const aiLabProjects = [
  {
    id: 'english-learning-app',
    draft: true,
    title: 'English Learning App',
    category: 'Applicazione web per lo studio dell’inglese',
    context: 'Progetto personale',
    summary: 'Descrizione breve segnaposto dell’applicazione e del suo obiettivo.',
    image: null,
    imagePlaceholder: { label: 'Screenshot reale (da inserire)', icon: 'languages' },
    imageAlt: 'Screenshot dell’applicazione English Learning App',
    tech: ['Da definire'],
    story: placeholderStory,
    links: [],
  },
  {
    id: 'portfolio-professionale',
    draft: true,
    title: 'Professional Portfolio',
    category: 'Progettazione e sviluppo AI-assisted',
    context: 'Progetto personale',
    summary: 'Descrizione breve segnaposto: questo sito, dai requisiti alla pubblicazione.',
    image: null,
    imagePlaceholder: { label: 'Screenshot reale (da inserire)', icon: 'code' },
    imageAlt: 'Screenshot del portfolio professionale',
    tech: ['React', 'Vite', 'Claude Code'],
    story: placeholderStory,
    links: [{ label: 'Repository GitHub', url: 'https://github.com/davide-pozzobon/portfolio' }],
  },
];
