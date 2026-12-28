// Tools & Technologies (italiano): strumenti mostrati come bolle. Elenco definitivo fornito da Davide.
//
// Campi di ogni strumento (stessi "id" e stesso ordine in en/tools.js):
//   id      identificativo fisso, uguale nelle due lingue
//   name    nome leggibile (sempre visibile nella bolla)
//   logo    nome del file in src/assets/logos/ (senza .svg; fonti e licenze in LICENZE.md), oppure
//   glyph   segno disegnato da noi (vedi components/ui/ToolGlyph.jsx)
//   color   solo per i segni disegnati: colore che richiama il marchio, schiarito se troppo scuro
//   size    'lg' | 'md' | 'sm' — dimensione della bolla
// L'ordine alterna le dimensioni, così le righe di bolle risultano equilibrate.

export const toolsSection = {
  id: 'strumenti',
  draft: false,
  title: 'Tools & Technologies',
  icon: 'toolbox',
  label: 'Strumenti e tecnologie utilizzati',
  // Indicazione mostrata solo quando le bolle reagiscono al mouse (non su touch né con movimento ridotto)
  hint: 'Avvicina il mouse alle bolle',
  items: [
    { id: 'zucchetti', name: 'Zucchetti', glyph: 'stripedZ', color: '#3b76f6', size: 'md' },
    { id: 'dynamics-365', name: 'CRM Dynamics 365', logo: 'dynamics-365', size: 'lg' },
    { id: 'wildix', name: 'Wildix', glyph: 'waveW', color: '#8fa6e0', size: 'sm' },
    { id: 'sharepoint', name: 'SharePoint', logo: 'sharepoint', size: 'md' },
    { id: 'sql', name: 'SQL', glyph: 'database', color: '#7fb0d6', size: 'lg' },
    { id: 'as400', name: 'AS400', logo: 'ibm', size: 'md' },
    { id: 'tustena-crm', name: 'Tustena CRM', glyph: 'hexagon', color: '#fb8c4c', size: 'sm' },
    { id: 'arxivar', name: 'ARXivar', glyph: 'longX', color: '#f98b16', size: 'md' },
    { id: 'microsoft-365', name: 'Microsoft 365', logo: 'microsoft-365', size: 'lg' },
    { id: 'excel', name: 'Excel', logo: 'excel', size: 'md' },
    { id: 'jgalileo', name: 'JGalileo', glyph: 'wideJ', color: '#7f97da', size: 'sm' },
    { id: 'entra-id', name: 'Microsoft Entra ID', logo: 'entra-id', size: 'md' },
    { id: 'mindmanager', name: 'MindManager', glyph: 'mindMap', color: '#63b1e0', size: 'sm' },
    { id: 'github', name: 'GitHub', logo: 'github', size: 'md' },
    { id: 'claude-code', name: 'Claude Code', logo: 'claude', size: 'lg' },
    { id: 'chatgpt', name: 'ChatGPT', logo: 'chatgpt', size: 'md' },
    { id: 'react', name: 'React', logo: 'react', size: 'sm' },
    { id: 'miro', name: 'Miro', logo: 'miro', size: 'md' },
  ],
};
