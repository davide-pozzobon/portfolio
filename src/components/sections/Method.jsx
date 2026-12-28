import { useEffect, useLayoutEffect, useRef } from 'react';
import { useContent } from '../../hooks/useLanguage.jsx';
import { useDialogHistory } from '../../hooks/useDialogHistory.js';
import { ProjectDialog } from '../project/ProjectDialog.jsx';
import { Section } from '../ui/Section.jsx';
import { Icon } from '../ui/icons.jsx';
import { MethodLight } from './MethodLight.jsx';
import styles from './Method.module.css';

// "Il mio metodo": 4 fasi collegate da una linea percorsa da una luce (MethodLight.jsx). Orizzontali su desktop e tablet, verticali su smartphone.
// Ogni fase ha un esempio cliccabile che apre il progetto in un popup (testi da projects.js).
export function Method() {
  const { methodSection } = useContent('method');
  const { projects, projectsSection } = useContent('projects');
  const { openId, open, close } = useDialogHistory();
  const flowRef = useRef(null);
  const triggers = useRef(new Map());
  const opened = useRef(null); // esempio aperto e sua altezza sullo schermo

  const openProject = projects.find((p) => p.id === openId);

  useEffect(() => {
    if (!import.meta.env.DEV) return;
    for (const { name, example } of methodSection.phases) {
      if (example && !projects.some((p) => p.id === example.projectId)) {
        console.warn(`[dati] method.js → "${name}": progetto "${example.projectId}" inesistente`);
      }
    }
  }, [methodSection, projects]);

  // Alla chiusura l'esempio torna alla stessa altezza sullo schermo (se nel popup si è cambiata lingua,
  // i testi sopra possono essere più lunghi o più corti) e riprende il focus.
  useLayoutEffect(() => {
    if (openId) {
      const el = triggers.current.get(openId);
      if (el) opened.current = { id: openId, top: el.getBoundingClientRect().top };
      return;
    }
    if (!opened.current) return;
    const { id, top } = opened.current;
    opened.current = null;
    const el = triggers.current.get(id);
    if (!el) return;
    window.scrollBy({ top: el.getBoundingClientRect().top - top, behavior: 'instant' });
    el.focus({ preventScroll: true });
  }, [openId]);

  return (
    <Section
      id={methodSection.id}
      title={methodSection.title}
      subtitle={methodSection.subtitle}
      icon={methodSection.icon}
      draft={methodSection.draft}
    >
      <div ref={flowRef} className={styles.flow}>
        <ol className={styles.phases}>
          {methodSection.phases.map((phase, i) => (
            <li key={phase.icon} className={styles.phase}>
              <div className={styles.marker}>
                <span className={styles.iconTile} data-tile>
                  <Icon name={phase.icon} size={22} strokeWidth={1.75} />
                </span>
              </div>
              <div className={styles.body}>
                <p className={styles.step} aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </p>
                <h3 className={styles.name}>{phase.name}</h3>
                <p className={styles.text}>{phase.text}</p>
              </div>
              {phase.example && (
                <button
                  type="button"
                  ref={(el) =>
                    el
                      ? triggers.current.set(phase.example.projectId, el)
                      : triggers.current.delete(phase.example.projectId)
                  }
                  className={styles.example}
                  aria-haspopup="dialog"
                  onClick={() => open(phase.example.projectId)}
                >
                  <span className={styles.exampleText}>{phase.example.text}</span>
                  <Icon name="arrowUpRight" size={16} className={styles.exampleIcon} />
                </button>
              )}
            </li>
          ))}
        </ol>
        <MethodLight containerRef={flowRef} />
      </div>

      {openProject && (
        <ProjectDialog key={openProject.id} project={openProject} config={projectsSection} onClose={close} />
      )}
    </Section>
  );
}
