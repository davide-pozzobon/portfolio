// Progetti professionali (italiano). Ogni progetto è descritto UNA volta sola:
// i componenti (card e approfondimento) leggono da qui.
//
// Campi di ogni progetto:
//   id           identificativo del link diretto (…/portfolio/#id): minuscole, numeri, trattini
//   featured     true = tra i 4 in evidenza nella griglia; false = visibile con "Mostra altri N progetti"
//   draft        true = segnaposto [PROVVISORIO]
//   title, category
//   context      contesto professionale, azienda SEMPRE anonima (requisiti §1.2)
//   image        immagine principale, unica per card e approfondimento
//   imageAlt     descrizione dell'immagine per chi non la vede
//   kpis         1-3 indicatori { value, label }: la card mostra i primi (cardKpiCount)
//   story        testi dell'approfondimento (sfida, obiettivi, contributo, soluzione, impatto)
//   tags         competenze e strumenti coinvolti
//
// KPI e testi qui sotto sono FINTI (segnaposto): i dati reali si inseriscono in fase contenuti.

import imgFatturazione from '../../assets/images/projects/automazione-fatturazione.svg';
import imgMigrazione from '../../assets/images/projects/migrazione-applicativa-dati.svg';
import imgApplicazioni from '../../assets/images/projects/evoluzione-applicazioni-business.svg';
import imgQuarto from '../../assets/images/projects/quarto-progetto.svg';
import imgProgetto5 from '../../assets/images/projects/progetto-5.svg';
import imgProgetto6 from '../../assets/images/projects/progetto-6.svg';

export const projectsSection = {
  id: 'progetti',
  title: 'Progetti professionali',
  subtitle: 'Problemi reali. Soluzioni. Risultati.',
  icon: 'briefcase',
  cardKpiCount: 2,
  labels: {
    explore: 'Esplora il progetto',
    caseStudy: 'Case study',
    // count = progetti in più rispetto a quelli in evidenza (calcolato dai dati)
    showAll: (count) => (count === 1 ? 'Mostra un altro progetto' : `Mostra altri ${count} progetti`),
    showLess: 'Mostra meno',
    collapse: 'Riduci finestra',
    close: 'Chiudi approfondimento',
    kpis: 'Indicatori principali',
    tags: 'Competenze e strumenti',
  },
  // Struttura uniforme dei case study (requisiti §4.3)
  storyBlocks: [
    { key: 'challenge', title: 'La sfida', icon: 'target' },
    { key: 'goals', title: 'Gli obiettivi', icon: 'flag' },
    { key: 'contribution', title: 'Il mio contributo', icon: 'user' },
    { key: 'solution', title: 'La soluzione', icon: 'blocks' },
    { key: 'impact', title: 'L’impatto', icon: 'trendingUp' },
  ],
};

// Testi segnaposto comuni [PROVVISORIO]
const placeholderStory = {
  challenge: 'Testo segnaposto: descrizione del problema aziendale e del contesto di partenza.',
  goals: 'Testo segnaposto: risultati attesi e necessità del business.',
  contribution: 'Testo segnaposto: responsabilità personali, attività svolte e ruolo nel progetto.',
  solution: 'Testo segnaposto: processi, funzionalità e tecnologie implementate.',
  impact: 'Testo segnaposto: risultati raggiunti, benefici operativi e valore per l’azienda.',
};

const placeholderKpis = [
  { value: '~0.000', label: 'Metrica 1' },
  { value: '0 → 0', label: 'Metrica 2' },
  { value: '−00%', label: 'Metrica 3' },
];

export const projects = [
  {
    id: 'automazione-fatturazione',
    featured: true,
    draft: true,
    title: 'Automazione della fatturazione',
    category: 'Process Improvement',
    context: 'Contesto aziendale anonimo (da definire)',
    image: imgFatturazione,
    imageAlt: 'Illustrazione astratta di documenti che scorrono lungo un flusso automatizzato (segnaposto)',
    kpis: placeholderKpis,
    story: placeholderStory,
    tags: ['Business Analysis', 'Automation', 'ERP', 'Process Improvement'],
  },
  {
    id: 'migrazione-applicativa-dati',
    featured: true,
    draft: true,
    title: 'Migrazione applicativa e dati',
    category: 'Digital Transformation',
    context: 'Contesto aziendale anonimo (da definire)',
    image: imgMigrazione,
    imageAlt: 'Illustrazione astratta di due sistemi collegati da un ponte di dati (segnaposto)',
    kpis: placeholderKpis,
    story: placeholderStory,
    tags: ['Digital Transformation', 'Data Migration', 'Project Management'],
  },
  {
    id: 'evoluzione-applicazioni-business',
    featured: true,
    draft: true,
    title: 'Evoluzione delle applicazioni business',
    category: 'Business Applications',
    context: 'Contesto aziendale anonimo (da definire)',
    image: imgApplicazioni,
    imageAlt: 'Illustrazione astratta di applicazioni collegate in rete (segnaposto)',
    kpis: placeholderKpis,
    story: placeholderStory,
    tags: ['Business Applications', 'CRM', 'Requirements'],
  },
  {
    id: 'quarto-progetto',
    featured: true,
    draft: true,
    title: 'Quarto progetto professionale',
    category: 'Da definire',
    context: 'Contesto aziendale anonimo (da definire)',
    image: imgQuarto,
    imageAlt: 'Illustrazione astratta di una griglia di elementi luminosi (segnaposto)',
    kpis: placeholderKpis,
    story: placeholderStory,
    tags: ['Da definire'],
  },
  {
    id: 'progetto-5',
    featured: false,
    draft: true,
    title: 'Progetto professionale 5',
    category: 'Da definire',
    context: 'Contesto aziendale anonimo (da definire)',
    image: imgProgetto5,
    imageAlt: 'Illustrazione astratta di orbite concentriche (segnaposto)',
    kpis: placeholderKpis.slice(0, 2),
    story: placeholderStory,
    tags: ['Da definire'],
  },
  {
    id: 'progetto-6',
    featured: false,
    draft: true,
    title: 'Progetto professionale 6',
    category: 'Da definire',
    context: 'Contesto aziendale anonimo (da definire)',
    image: imgProgetto6,
    imageAlt: 'Illustrazione astratta di onde di dati (segnaposto)',
    kpis: placeholderKpis.slice(0, 1),
    story: placeholderStory,
    tags: ['Da definire'],
  },
];
