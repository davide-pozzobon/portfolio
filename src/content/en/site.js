// General site texts (English): top bar, Hero, portrait, indicators.
// Same structure as content/it/site.js: see the notes there.
// Hero and indicators: final texts provided by Davide (24/12/2026), do not rephrase.

import portraitPlaceholder from '../../assets/images/portrait-placeholder.svg';

export const site = {
  lang: 'en',
  ownerName: 'Davide Pozzobon',

  ui: {
    draftBadge: 'Placeholder',
    draftBanner: 'Development preview — content marked as PLACEHOLDER is not final',
    showDraftBanner: true,
  },

  header: {
    monogram: 'DP.',
    monogramLabel: 'Davide Pozzobon — top of page',
    links: [
      { type: 'linkedin', label: 'LinkedIn profile', url: 'https://www.linkedin.com/in/davidepozzobon7/' },
      { type: 'github', label: 'GitHub profile', url: 'https://github.com/davide-pozzobon' },
      { type: 'email', label: 'Go to contact section', target: 'contatti' },
    ],
  },

  hero: {
    draft: false,
    eyebrow: 'Business Analyst & Digital Transformation', // shown in capitals by the style
    name: 'Davide Pozzobon',
    domains: ['Project Management', 'Process Improvement', 'Systems Integration', 'AI & Automation'],
    intro:
      'I turn slow, manual processes into digital solutions that people actually use: ERP, CRM, web platforms and AI agents. I follow every project from analysis to user training.',
    // The number is typed by hand: update it (also in it/) when a professional project is added.
    projectsLine: { before: "Below you'll find", strong: '15 real projects', after: ': problem, solution and results.' },
    cta: { label: 'Contact me', target: 'contatti' },
  },

  portrait: {
    draft: true,
    image: portraitPlaceholder,
    video: null,
    alt: 'Portrait of Davide Pozzobon (placeholder image)',
    caption: 'Placeholder photo — the portrait will go here, followed by the looping video',
  },

  indicators: {
    draft: false,
    label: 'Profile highlights',
    items: [
      { value: '5+ years', label: 'as a Business Analyst' },
      { icon: 'workflow', label: 'From analysis to go-live' },
      { icon: 'sparkles', label: 'AI-assisted development' },
    ],
  },
};
