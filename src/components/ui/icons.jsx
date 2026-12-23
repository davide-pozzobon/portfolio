// Registro delle icone usabili dai file di dati (per nome).
// Si importano solo le icone usate, così il sito resta leggero.
import {
  ArrowUp,
  ArrowUpRight,
  Blocks,
  Brain,
  BrainCircuit,
  Briefcase,
  ChartColumnIncreasing,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  ClipboardList,
  Code,
  ExternalLink,
  Flag,
  Hammer,
  ImageIcon,
  Languages,
  Layers,
  Lightbulb,
  Mail,
  Minimize2,
  Monitor,
  Route,
  Search,
  Sparkles,
  Target,
  TrendingUp,
  Trophy,
  User,
  Workflow,
  X,
} from 'lucide-react';

export const icons = {
  arrowUp: ArrowUp,
  arrowUpRight: ArrowUpRight,
  blocks: Blocks,
  brain: Brain,
  brainCircuit: BrainCircuit,
  briefcase: Briefcase,
  chartColumn: ChartColumnIncreasing,
  chevronDown: ChevronDown,
  chevronRight: ChevronRight,
  chevronUp: ChevronUp,
  clipboardList: ClipboardList,
  close: X,
  code: Code,
  externalLink: ExternalLink,
  flag: Flag,
  hammer: Hammer,
  image: ImageIcon,
  languages: Languages,
  layers: Layers,
  lightbulb: Lightbulb,
  mail: Mail,
  minimize: Minimize2,
  monitor: Monitor,
  route: Route,
  search: Search,
  sparkles: Sparkles,
  target: Target,
  trendingUp: TrendingUp,
  trophy: Trophy,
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
