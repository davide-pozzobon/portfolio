import { useRef } from 'react';
import { useContent } from '../../hooks/useLanguage.jsx';
import { Section } from '../ui/Section.jsx';
import { ToolLogo } from '../ui/ToolLogo.jsx';
import { ToolGlyph } from '../ui/ToolGlyph.jsx';
import { useMediaQuery } from '../../hooks/useMediaQuery.js';
import { useReducedMotion } from '../../hooks/useReducedMotion.js';
import { useBubblePhysics } from '../../hooks/useBubblePhysics.js';
import styles from './Tools.module.css';

// Piccoli spostamenti verticali per dare alle bolle una disposizione naturale, non a griglia.
// Restano sotto metà dello spazio tra le righe (Tools.module.css), così le bolle ferme non si toccano.
const OFFSETS = [0, -8, 9, -4, 7, -9, 4, 8, -6];

// Tools & Technologies: titolo come le altre sezioni, bolle nel riquadro.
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
    <Section id={toolsSection.id} title={toolsSection.title} icon={toolsSection.icon} draft={toolsSection.draft}>
      <div ref={areaRef} className={styles.area}>
        <ul
          ref={fieldRef}
          className={`${styles.field} ${physics ? styles.live : ''}`}
          aria-label={toolsSection.label}
        >
          {items.map((tool, i) => (
            <li
              key={tool.id}
              className={`${styles.bubble} ${styles[tool.size ?? 'md']}`}
              style={{ '--dy': `${OFFSETS[i % OFFSETS.length]}px` }}
            >
              <span className={styles.symbol} style={{ color: tool.color }} aria-hidden="true">
                {tool.logo ? <ToolLogo name={tool.logo} /> : <ToolGlyph name={tool.glyph} />}
              </span>
              <span className={styles.name}>{tool.name}</span>
            </li>
          ))}
        </ul>

        {physics && <p className={styles.hint}>{toolsSection.hint}</p>}
      </div>
    </Section>
  );
}
