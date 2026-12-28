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
  ChessPawn,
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
  Toolbox,
  TrendingUp,
  Trophy,
  User,
  Wine,
  Workflow,
  X,
} from 'lucide-react';

// Coppia che balla: Material Design Icons "dance-ballroom" (Apache 2.0, vedi assets/logos/LICENZE.md)
function DanceBallroom({ size = 24, ...props }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...props}>
      <path
        fill="currentColor"
        d="M14 3.5c0 .83-.67 1.5-1.5 1.5S11 4.33 11 3.5S11.67 2 12.5 2s1.5.67 1.5 1.5M8.5 5C7.67 5 7 5.67 7 6.5S7.67 8 8.5 8S10 7.33 10 6.5S9.33 5 8.5 5m5.5 7l-.78-2.25h2.96l2.16-1.08c.37-.17.52-.63.33-1a.737.737 0 0 0-1-.34l-.82.41l-.49-.84c-.29-.65-1-1.02-1.7-.86l-2.47.53c-.69.15-1.19.78-1.19 1.5v.7l-2.43 1.62h.01c-.08.07-.19.16-.25.28l-.89 1.77l-1.78.89c-.37.17-.52.64-.33 1.01a.753.753 0 0 0 1.01.33l2.22-1.11L9.6 11.5L11 13c-1 3-8 7-8 7s4 2 9 2s9-2 9-2s-5-4-7-8m2.85-.91l-.32.16h-1.2l.06.16c.52 1.03 1.28 2.09 2.11 3.03l-.53-3.41z"
      />
    </svg>
  );
}

// Persona alla sbarra: disegnata per il sito
function PullUp({ size = 24, ...props }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M3 3h18" />
      <path d="M7.5 3v5L12 11l4.5-3V3" />
      <circle cx="12" cy="6.2" r="1.8" />
      <path d="M12 11v5.5" />
      <path d="M12 16.5 9.8 21.5" />
      <path d="M12 16.5 14.2 21.5" />
    </svg>
  );
}

// Pedone degli scacchi pieno
function ChessPawnFilled(props) {
  return <ChessPawn fill="currentColor" {...props} />;
}

export const icons = {
  arrowUp: ArrowUp,
  arrowUpRight: ArrowUpRight,
  blocks: Blocks,
  bot: Bot,
  brain: Brain,
  brainCircuit: BrainCircuit,
  chartColumn: ChartColumnIncreasing,
  chessPawn: ChessPawnFilled,
  chevronDown: ChevronDown,
  chevronRight: ChevronRight,
  chevronUp: ChevronUp,
  clipboardList: ClipboardList,
  close: X,
  code: Code,
  dance: DanceBallroom,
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
  pullUp: PullUp,
  rocket: Rocket,
  route: Route,
  search: Search,
  target: Target,
  toolbox: Toolbox,
  trendingUp: TrendingUp,
  trophy: Trophy,
  user: User,
  wine: Wine,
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
