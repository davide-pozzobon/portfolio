// Registro delle icone usabili dai file di dati (per nome).
// Si importano solo le icone usate, così il sito resta leggero.
import {
  ArrowUp,
  ArrowUpRight,
  Blocks,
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
  ImageIcon,
  Languages,
  Layers,
  Lightbulb,
  Mail,
  Minimize2,
  Monitor,
  PenTool,
  Rocket,
  Route,
  Search,
  Sparkles,
  Target,
  TrendingUp,
  User,
  Workflow,
  X,
} from 'lucide-react';

export const icons = {
  arrowUp: ArrowUp,
  arrowUpRight: ArrowUpRight,
  blocks: Blocks,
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
  image: ImageIcon,
  languages: Languages,
  layers: Layers,
  lightbulb: Lightbulb,
  mail: Mail,
  minimize: Minimize2,
  monitor: Monitor,
  penTool: PenTool,
  rocket: Rocket,
  route: Route,
  search: Search,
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
