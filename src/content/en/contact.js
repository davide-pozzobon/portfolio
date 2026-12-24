// Contacts and footer (English). Final texts provided by Davide (24/12/2026).
// Same structure as content/it/contact.js. The encoded email is stored only there.

import { contactSection as itContactSection } from '../it/contact.js';

export const contactSection = {
  id: 'contatti', // the section id does not change with the language
  draft: false,
  title: "Let's get in touch",
  message: 'Professional opportunities and collaborations',
  emailEncoded: itContactSection.emailEncoded,
  emailLabel: 'Email',
  emailLoading: 'Email address',
  links: [
    { type: 'linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/in/davidepozzobon7/' },
    { type: 'github', label: 'GitHub', url: 'https://github.com/davide-pozzobon' },
  ],
  unavailable: 'link coming soon',
};

export const footer = {
  name: 'Davide Pozzobon',
  tagline: 'Professional Portfolio',
  // Attribution required by the CC BY 4.0 license of the selfh.st logos
  credits: {
    before: 'Some logos:',
    source: { label: 'selfh.st/icons', url: 'https://github.com/selfhst/icons' },
    license: { label: 'CC BY 4.0', url: 'https://creativecommons.org/licenses/by/4.0/deed.en' },
    after: 'Trademarks belong to their respective owners.',
  },
};

export const backToTop = {
  label: 'Back to top',
  showAfterViewports: 1.2,
};
