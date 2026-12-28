// AI Lab — personal projects (English). Final texts provided by Davide on 23/12/2026: do not rephrase.
// Same structure, ids and order as content/it/ailab.js: see the notes there.

import englishCodeImage from '../../assets/images/projects/ailab-01-english-code.webp';
import portfolioImage from '../../assets/images/projects/ailab-02-portfolio-mano-eng.webp';

export const aiLabSection = {
  id: 'ai-lab',
  title: 'AI Lab',
  subtitle: 'Personal projects and AI-assisted development',
  icon: 'flask',
  cardKpiCount: 2,
  labels: {
    explore: 'Explore the project',
    caseStudy: 'Project',
    showAll: (count) => (count === 1 ? 'Show one more project' : `Show ${count} more projects`),
    showLess: 'Show less',
    collapse: 'Collapse',
    close: 'Close details',
    kpis: 'Key metrics',
    tags: 'Technologies and tools',
    links: 'Links',
  },
  storyBlocks: [
    { key: 'idea', title: 'The idea', icon: 'lightbulb' },
    { key: 'features', title: 'What it does', icon: 'blocks' },
    { key: 'making', title: 'How I built it', icon: 'code' },
  ],
};

export const aiLabProjects = [
  {
    id: 'english-code',
    title: 'English Code: the app that helps me practice speaking English',
    category: 'Web application',
    summary: 'Ready-made phrases for interviews and work, to write, hear and say aloud.',
    image: englishCodeImage,
    imageAlt: 'English Code screen showing an English sentence translated correctly',
    tech: ['Claude Code', 'Python', 'JavaScript', 'React', 'Excel'],
    story: {
      idea:
        'To practice speaking English using ready-made phrases, especially for job interviews and work.',
      features: [
        {
          label: 'Phrase selection',
          text: 'AI generates 50 at a time in four categories (Interview, Business Analyst, Colleagues, Friends), and I choose which to keep.',
        },
        {
          label: 'Writing practice',
          text: 'translation in both directions, with multiple accepted answers, and fill-in-the-blank exercises.',
        },
        {
          label: 'Listening and speaking',
          text: 'audio pronunciation, dictation, transcribed spoken answers checked against the correct phrase, and recordings to replay.',
        },
        {
          label: 'Review',
          text: 'phrases I get wrong reappear soon, those I know return after a few days; sessions focused solely on mistakes.',
        },
        {
          label: 'Work',
          text: 'dialogues with a missing line and a glossary for Business Analysts.',
        },
        {
          label: 'Progress',
          text: 'end-of-session reports, history and charts by category.',
        },
      ],
      making:
        'I designed the app from scratch: features, correction rules and data safeguards (secure saving, confirmation before every change). I developed it by guiding Claude Code one feature at a time and testing each result. It started on my PC (in Python), then I turned it into a website, with the code hosted on GitHub.',
    },
  },
  {
    id: 'portfolio',
    title: 'This portfolio: from requirements to launch, developed with AI',
    category: 'Website',
    summary: "The website you're viewing, built with Claude Code from a requirements document.",
    image: portfolioImage,
    imageAlt: 'Home page of this portfolio, with the introduction and animated portrait of Davide Pozzobon',
    tech: ['Claude Code', 'React', 'Vite', 'GitHub', 'GitHub Pages'],
    story: {
      idea:
        'To showcase my projects better than a CV can and learn AI-assisted development through a real project.',
      features:
        'Presents my career, projects and skills in Italian and English; each project opens within the page and has a direct shareable link; the tool bubbles respond to the cursor; the site adapts to desktops, tablets and phones.',
      making:
        'I wrote the requirements, defined the layout and content, reviewed the work plan and tested each release. I guided development with Claude Code, one step at a time.',
    },
    links: [{ label: 'View the code on GitHub', url: 'https://github.com/davide-pozzobon/portfolio' }],
  },
];
