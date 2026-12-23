// Tools & Technologies (italiano): strumenti mostrati come bolle. Elenco definitivo fornito da Davide.
//
// Campi di ogni strumento (stessi "id" e stesso ordine in en/tools.js):
//   id      identificativo fisso, uguale nelle due lingue
//   name    nome leggibile (sempre visibile nella bolla)
//   symbol  sigla scritta sopra il nome, oppure
//   glyph   segno disegnato da noi al posto della sigla (vedi components/ui/ToolGlyph.jsx)
//   color   colore che richiama il marchio, schiarito se troppo scuro per lo sfondo. Nessun logo ufficiale.
//   size    'lg' | 'md' | 'sm' — dimensione della bolla
// L'ordine alterna le dimensioni, così le righe di bolle risultano equilibrate.

export const toolsSection = {
  draft: false,
  title: 'Tools & Technologies',
  label: 'Strumenti e tecnologie utilizzati',
  // Indicazione mostrata solo quando le bolle reagiscono al mouse (non su touch né con movimento ridotto)
  hint: 'Avvicina il mouse alle bolle',
  items: [
    { id: 'zucchetti', name: 'Zucchetti', symbol: 'Z', color: '#3b76f6', size: 'md' },
    { id: 'dynamics-365', name: 'CRM Dynamics 365', symbol: 'D365', color: '#7da6ff', size: 'lg' },
    { id: 'wildix', name: 'Wildix', glyph: 'waveW', color: '#9a9ca1', size: 'sm' },
    { id: 'sharepoint', name: 'SharePoint', symbol: 'S', color: '#5eead4', size: 'md' },
    { id: 'sql', name: 'SQL', symbol: 'SQL', color: '#7fb0d6', size: 'lg' },
    { id: 'as400', name: 'AS400', symbol: 'IBM i', color: '#78a9ff', size: 'md' },
    { id: 'tustena-crm', name: 'Tustena CRM', glyph: 'hexagon', color: '#fb8c4c', size: 'sm' },
    { id: 'arxivar', name: 'ARXivar', glyph: 'longX', color: '#f98b16', size: 'md' },
    { id: 'microsoft-365', name: 'Microsoft 365', symbol: 'M365', color: '#a5a0ff', size: 'lg' },
    { id: 'excel', name: 'Excel', symbol: 'X', color: '#4ade80', size: 'md' },
    { id: 'jgalileo', name: 'JGalileo', glyph: 'slantJ', color: '#c4a5f5', size: 'sm' },
    { id: 'entra-id', name: 'Microsoft Entra ID', symbol: 'ID', color: '#5cb8ff', size: 'md' },
    { id: 'mindmanager', name: 'MindManager', symbol: 'MM', color: '#63b1e0', size: 'sm' },
    { id: 'github', name: 'GitHub', symbol: 'GH', color: '#f3f3f5', size: 'md' },
    { id: 'claude-code', name: 'Claude Code', symbol: '✳', color: '#d97757', size: 'lg' },
    { id: 'chatgpt', name: 'ChatGPT', symbol: 'GPT', color: '#f3f3f5', size: 'md' },
    { id: 'react', name: 'React', symbol: 'R', color: '#61dafb', size: 'sm' },
    { id: 'miro', name: 'Miro', symbol: 'M', color: '#ffd02f', size: 'md' },
  ],
};
