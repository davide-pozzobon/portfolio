// Registro delle icone usabili dai file di dati (per nome).
// Si importano solo le icone usate, così il sito resta leggero.
import {
  ArrowUp,
  ArrowUpRight,
  Blocks,
  Bot,
  Brain,
  BrainCircuit,
  ChartColumnIncreasing,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  ClipboardList,
  Code,
  Dna,
  ExternalLink,
  FingerprintPattern,
  Flag,
  FlaskConical,
  Hammer,
  ImageIcon,
  Languages,
  Lightbulb,
  Mail,
  Minimize2,
  Monitor,
  Rocket,
  Route,
  Search,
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
  bot: Bot,
  brain: Brain,
  brainCircuit: BrainCircuit,
  chartColumn: ChartColumnIncreasing,
  chevronDown: ChevronDown,
  chevronRight: ChevronRight,
  chevronUp: ChevronUp,
  clipboardList: ClipboardList,
  close: X,
  code: Code,
  dna: Dna,
  externalLink: ExternalLink,
  fingerprint: FingerprintPattern,
  flag: Flag,
  flask: FlaskConical,
  hammer: Hammer,
  image: ImageIcon,
  languages: Languages,
  lightbulb: Lightbulb,
  mail: Mail,
  minimize: Minimize2,
  monitor: Monitor,
  rocket: Rocket,
  route: Route,
  search: Search,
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
