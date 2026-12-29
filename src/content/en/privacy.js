// Privacy notice (English), opened by the "Privacy" link in the footer.
// Same structure as content/it/privacy.js: see the notes there. Final text approved by Davide (29/12/2026), do not rephrase.

export const privacy = {
  linkLabel: 'Privacy',
  title: 'Privacy',
  close: 'Close',
  intro: 'This website does not use cookies and does not ask for your personal data.',
  blocks: [
    {
      label: 'Statistics.',
      text: 'I use GoatCounter to see how many people visit the website. It collects data in aggregate form: number of visits, referring website, browser, operating system, screen size and country. Your IP address is not stored in the statistics.',
    },
    {
      label: 'Hosting.',
      text: "The website is hosted on GitHub Pages. GitHub may log visitors' IP addresses for security purposes.",
    },
    {
      label: 'Contact.',
      text: 'If you write to me, I use your data only to reply. For any questions, you can find my email in the contact section.',
    },
  ],
  policies: {
    label: 'Full privacy policies:',
    links: [
      { label: 'GoatCounter', url: 'https://www.goatcounter.com/help/privacy' },
      { label: 'GitHub', url: 'https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement' },
    ],
  },
};
