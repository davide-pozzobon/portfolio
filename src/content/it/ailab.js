// AI Lab — progetti personali (italiano). Stessa logica dei progetti professionali (vedi projects.js):
// ogni progetto è descritto una volta sola e ha un link diretto (…/portfolio/#id).
// Testi definitivi forniti da Davide (23/12/2026): non riformulare.
//
// Campi in più rispetto ai progetti professionali:
//   tech              tecnologie e strumenti (nella card e nell'approfondimento)
//   links             facoltativo: pulsanti { label, url } che si aprono in una nuova scheda
//   kpis              facoltativo: se manca non compare nulla
//   image: null       mostra il riquadro "Screenshot reale" finché non c'è lo screenshot
//   imagePlaceholder  testo e icona del riquadro segnaposto

import englishCodeImage from '../../assets/images/projects/ailab-01-english-code.webp';
import portfolioImage from '../../assets/images/projects/ailab-02-portfolio-mano-ita.webp';

export const aiLabSection = {
  id: 'ai-lab',
  title: 'AI Lab',
  subtitle: 'Progetti personali e AI-assisted development',
  icon: 'flask',
  cardKpiCount: 2,
  labels: {
    explore: 'Scopri il progetto',
    caseStudy: 'Progetto',
    showAll: (count) => (count === 1 ? 'Mostra un altro progetto' : `Mostra altri ${count} progetti`),
    showLess: 'Mostra meno',
    collapse: 'Riduci finestra',
    close: 'Chiudi approfondimento',
    kpis: 'Indicatori principali',
    tags: 'Tecnologie e strumenti',
    links: 'Collegamenti',
  },
  storyBlocks: [
    { key: 'idea', title: "L'idea", icon: 'lightbulb' },
    { key: 'features', title: 'Cosa fa', icon: 'blocks' },
    { key: 'making', title: "Come l'ho realizzato", icon: 'code' },
  ],
};

export const aiLabProjects = [
  {
    id: 'english-code',
    title: "English Code: l'app che mi allena a parlare inglese",
    category: 'Applicazione web',
    summary: 'Frasi pronte per colloqui e lavoro, da scrivere, ascoltare e dire a voce.',
    image: englishCodeImage,
    imageAlt: 'Schermata di English Code con una frase in inglese tradotta correttamente',
    tech: ['Claude Code', 'Python', 'JavaScript', 'React', 'Excel'],
    story: {
      idea:
        'Allenarmi a parlare inglese con frasi fatte, soprattutto per i colloqui e il lavoro.',
      features: [
        {
          label: 'Scelta delle frasi',
          text: "l'AI ne genera 50 alla volta, in quattro categorie (Colloquio, Business Analyst, Colleghi, Amici), e io decido quali tenere.",
        },
        {
          label: 'Allenamento scritto',
          text: 'traduzione in entrambe le direzioni, con più risposte accettate, e frasi da completare con la parola mancante.',
        },
        {
          label: 'Ascolto e voce',
          text: 'pronuncia audio, dettato, risposta a voce trascritta e confrontata con la frase corretta, registrazione da riascoltare.',
        },
        {
          label: 'Ripasso',
          text: 'le frasi sbagliate tornano presto, quelle sapute dopo giorni; sessioni con i soli errori.',
        },
        {
          label: 'Lavoro',
          text: 'dialoghi con la battuta mancante e glossario da Business Analyst.',
        },
        {
          label: 'Progressi',
          text: 'report di fine sessione, storico e grafici per categoria.',
        },
      ],
      making:
        "Ho progettato l'app da zero: funzioni, regole di correzione e protezioni sui dati (salvataggi sicuri, conferma prima di ogni modifica). L'ho sviluppata guidando Claude Code una funzione alla volta e collaudando ogni risultato. È nata sul mio PC (in Python), poi l'ho trasformata in un sito web, con il codice su GitHub.",
    },
  },
  {
    id: 'portfolio',
    title: "Questo portfolio: dai requisiti alla pubblicazione, sviluppato con l'AI",
    category: 'Sito web',
    summary: 'Il sito che stai guardando, costruito con Claude Code partendo da un documento di requisiti.',
    image: portfolioImage,
    imageAlt: 'Pagina iniziale di questo portfolio, con la presentazione e il ritratto animato di Davide Pozzobon',
    tech: ['Claude Code', 'React', 'Vite', 'GitHub', 'GitHub Pages'],
    story: {
      idea:
        "Raccontare i miei progetti meglio di quanto possa fare un CV e imparare a sviluppare con l'AI su un caso reale.",
      features:
        'Presenta percorso, progetti e competenze in italiano e inglese; ogni progetto si apre nella pagina e ha un link diretto da condividere; le bolle degli strumenti reagiscono al cursore; si adatta a computer, tablet e telefono.',
      making:
        'Ho scritto i requisiti, definito layout e contenuti, rivisto il piano di lavoro e collaudato ogni rilascio. Ho guidato lo sviluppo con Claude Code, un passo alla volta.',
    },
    links: [{ label: 'Vedi il codice su GitHub', url: 'https://github.com/davide-pozzobon/portfolio' }],
  },
];
