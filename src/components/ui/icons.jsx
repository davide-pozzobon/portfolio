// Registro delle icone usabili dai file di dati (per nome).
// Si importano solo le icone usate, così il sito resta leggero.
import { Mail, Sparkles, Workflow } from 'lucide-react';

export const icons = {
  mail: Mail,
  sparkles: Sparkles,
  workflow: Workflow,
};

export function Icon({ name, ...props }) {
  const Component = icons[name];
  if (!Component) {
    if (import.meta.env.DEV) console.warn(`Icona "${name}" non registrata in icons.js`);
    return null;
  }
  return <Component aria-hidden="true" {...props} />;
}
