// Tools & Technologies (italiano): strumenti mostrati come bolle.
// Elenco PROVVISORIO, ripreso dal mockup (requisiti §4.5, §11 n.9).
//
// Campi di ogni strumento:
//   name    nome leggibile (sempre visibile nella bolla)
//   symbol  sigla segnaposto, usata finché non c'è il logo
//   color   colore della sigla segnaposto
//   logo    (in futuro) file del logo ufficiale: se presente sostituisce la sigla
//   size    'lg' | 'md' | 'sm' — dimensione della bolla (leggere differenze, requisiti §4.5)

export const toolsSection = {
  draft: true,
  title: 'Tools & Technologies',
  label: 'Strumenti e tecnologie utilizzati',
  // Indicazione mostrata solo quando le bolle reagiscono al mouse (non su touch né con movimento ridotto)
  hint: 'Avvicina il mouse alle bolle',
  items: [
    { name: 'Dynamics 365', symbol: 'D365', color: '#c4b5fd', size: 'lg' },
    { name: 'Power Automate', symbol: '➤', color: '#60a5fa', size: 'sm' },
    { name: 'SharePoint', symbol: 'S', color: '#5eead4', size: 'lg' },
    { name: 'Entra ID', symbol: '◇', color: '#93c5fd', size: 'sm' },
    { name: 'Excel', symbol: 'X', color: '#4ade80', size: 'md' },
    { name: 'ARXivar', symbol: 'A', color: '#e9d5ff', size: 'md' },
    { name: 'Claude Code', symbol: '✳', color: '#fdba74', size: 'md' },
    { name: 'GitHub', symbol: 'GH', color: '#f3f3f5', size: 'md' },
    { name: 'Microsoft 365', symbol: 'M', color: '#c4b5fd', size: 'sm' },
  ],
};
