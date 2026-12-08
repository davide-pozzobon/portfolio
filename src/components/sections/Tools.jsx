import { toolsSection } from '../../content/it/tools.js';
import { DraftBadge } from '../ui/DraftBadge.jsx';
import styles from './Tools.module.css';

// Piccoli spostamenti verticali per dare alle bolle una disposizione naturale, non a griglia.
const OFFSETS = [0, -18, 22, -8, 14, -22, 8, 20, -12];

// Tools & Technologies — versione STATICA (Passo 4).
// La fisica (fluttuazione, repulsione dal cursore, collisioni) arriva al Passo 7;
// questa disposizione resta come versione per "movimento ridotto".
// I nomi sono sempre scritti dentro le bolle: leggibili senza interagire.
export function Tools() {
  const { items } = toolsSection;

  return (
    <div className={styles.area}>
      <div className={styles.head}>
        <h3 className={styles.title}>{toolsSection.title}</h3>
        <DraftBadge show={toolsSection.draft} />
      </div>

      <ul className={styles.field} aria-label={toolsSection.label}>
        {items.map((tool, i) => (
          <li
            key={tool.name}
            className={`${styles.bubble} ${styles[tool.size ?? 'md']}`}
            style={{ '--dy': `${OFFSETS[i % OFFSETS.length]}px` }}
          >
            {tool.logo ? (
              <img className={styles.logo} src={tool.logo} alt="" />
            ) : (
              <span className={styles.symbol} style={{ color: tool.color }} aria-hidden="true">
                {tool.symbol}
              </span>
            )}
            <span className={styles.name}>{tool.name}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
