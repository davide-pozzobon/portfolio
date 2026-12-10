import { useRef } from 'react';
import { useContent } from '../../hooks/useLanguage.jsx';
import { DraftBadge } from '../ui/DraftBadge.jsx';
import { useMediaQuery } from '../../hooks/useMediaQuery.js';
import { useReducedMotion } from '../../hooks/useReducedMotion.js';
import { useBubblePhysics } from '../../hooks/useBubblePhysics.js';
import styles from './Tools.module.css';

// Piccoli spostamenti verticali per dare alle bolle una disposizione naturale, non a griglia.
const OFFSETS = [0, -18, 22, -8, 14, -22, 8, 20, -12];

// Tools & Technologies.
// - Con mouse (o penna) e animazioni consentite: bolle con fisica (fluttuazione, repulsione dal
//   cursore, collisioni, ritorno graduale) e l'indicazione "Avvicina il mouse alle bolle".
// - Su smartphone/touch: solo fluttuazione lenta e leggera, senza reazione al tocco né indicazione.
// - Con "movimento ridotto": disposizione statica.
// I nomi sono sempre scritti dentro le bolle: leggibili senza interagire.
export function Tools() {
  const { toolsSection } = useContent('tools');
  const { items } = toolsSection;
  const areaRef = useRef(null);
  const fieldRef = useRef(null);
  const finePointer = useMediaQuery('(hover: hover) and (pointer: fine)');
  const reduced = useReducedMotion();
  const mode = reduced ? null : finePointer ? 'interactive' : 'float';
  const physics = mode === 'interactive';
  useBubblePhysics(fieldRef, areaRef, mode);

  return (
    <div ref={areaRef} className={styles.area}>
      <div className={styles.head}>
        <h3 className={styles.title}>{toolsSection.title}</h3>
        <DraftBadge show={toolsSection.draft} />
      </div>

      <ul
        ref={fieldRef}
        className={`${styles.field} ${physics ? styles.live : ''} ${mode === 'float' ? styles.drift : ''}`}
        aria-label={toolsSection.label}
      >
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

      {physics && <p className={styles.hint}>{toolsSection.hint}</p>}
    </div>
  );
}
