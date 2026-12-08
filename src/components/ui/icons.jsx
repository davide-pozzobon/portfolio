// Registro delle icone usabili dai file di dati (per nome).
// Si importano solo le icone usate, così il sito resta leggero.
import {
  ArrowUpRight,
  Blocks,
  BrainCircuit,
  Briefcase,
  ChartColumnIncreasing,
  ChevronDown,
  ChevronUp,
  ClipboardList,
  Flag,
  ImageIcon,
  Layers,
  Mail,
  Minimize2,
  Monitor,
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
  brainCircuit: BrainCircuit,
  briefcase: Briefcase,
  chartColumn: ChartColumnIncreasing,
  chevronDown: ChevronDown,
  chevronUp: ChevronUp,
  clipboardList: ClipboardList,
  close: X,
  flag: Flag,
  image: ImageIcon,
  layers: Layers,
  mail: Mail,
  minimize: Minimize2,
  monitor: Monitor,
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
