// Registro delle icone usabili dai file di dati (per nome).
// Si importano solo le icone usate, così il sito resta leggero.
import {
  ArrowUpRight,
  Blocks,
  Briefcase,
  ChevronDown,
  ChevronUp,
  Flag,
  ImageIcon,
  Mail,
  Minimize2,
  Sparkles,
  Target,
  TrendingUp,
  User,
  Workflow,
  X,
} from 'lucide-react';

export const icons = {
  arrowUpRight: ArrowUpRight,
  blocks: Blocks,
  briefcase: Briefcase,
  chevronDown: ChevronDown,
  chevronUp: ChevronUp,
  close: X,
  flag: Flag,
  image: ImageIcon,
  mail: Mail,
  minimize: Minimize2,
  sparkles: Sparkles,
  target: Target,
  trendingUp: TrendingUp,
  user: User,
  workflow: Workflow,
};

export function Icon({ name, ...props }) {
  const Component = icons[name];
  if (!Component) {
    if (import.meta.env.DEV) console.warn(`Icona "${name}" non registrata in icons.jsx`);
    return null;
  }
  return <Component aria-hidden="true" {...props} />;
}
