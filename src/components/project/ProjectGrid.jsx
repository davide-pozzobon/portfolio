import { forwardRef, useEffect, useRef, useState } from 'react';
import { AnimatePresence, LayoutGroup, motion } from 'motion/react';
import { useProjectRoute } from '../../hooks/useProjectRoute.jsx';
import { useMediaQuery } from '../../hooks/useMediaQuery.js';
import { useReducedMotion } from '../../hooks/useReducedMotion.js';
import { Icon } from '../ui/icons.jsx';
import { ProjectCard } from './ProjectCard.jsx';
import { ProjectDetail } from './ProjectDetail.jsx';
import styles from './Project.module.css';

// Durata dell'espansione: letta dal tema (--duration-expand), con 0.45 s come riserva.
function readExpandSeconds() {
  const value = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--duration-expand'));
  return Number.isFinite(value) ? value : 0.45;
}
const EXPAND_SECONDS = typeof document !== 'undefined' ? readExpandSeconds() : 0.45;
const layoutTransition = { duration: EXPAND_SECONDS, ease: [0.22, 1, 0.36, 1] };

// Il progetto aperto si porta all'inizio della sua riga e occupa tutta la larghezza;
// la card che gli stava accanto scivola nella riga successiva.
function orderForDisplay(items, activeId, columns) {
  const index = items.findIndex((p) => p.id === activeId);
  if (index < 0 || columns < 2) return items;
  const rowStart = index - (index % columns);
  const ordered = [...items];
  const [active] = ordered.splice(index, 1);
  ordered.splice(rowStart, 0, active);
  return ordered;
}

// Griglia di progetti con espansione sul posto, riusabile (progetti professionali, AI Lab).
// collapsible = true: mostra solo i "featured" + pulsante "Mostra altri N progetti".
export function ProjectGrid({ items, config, collapsible = false }) {
  const { activeId, open, close } = useProjectRoute();
  const singleColumn = useMediaQuery('(max-width: 640px)');
  const reducedMotion = useReducedMotion();
  const [showAllChosen, setShowAllChosen] = useState(false);
  const gridRef = useRef(null);
  const itemRefs = useRef(new Map());
  const lastOpenedId = useRef(null);
  const isFirstRun = useRef(true);

  const featured = collapsible ? items.filter((p) => p.featured) : items;
  const others = collapsible ? items.filter((p) => !p.featured) : [];
  const activeProject = items.find((p) => p.id === activeId) ?? null;
  // Un progetto non in evidenza aperto da link diretto forza l'elenco completo
  const showAll = showAllChosen || Boolean(activeProject && others.includes(activeProject));
  const visible = showAll ? [...featured, ...others] : featured;
  const ordered = orderForDisplay(visible, activeId, singleColumn ? 1 : 2);
  const gridId = `${config.id}-griglia`;
  const scrollBehavior = reducedMotion ? 'auto' : 'smooth';

  // Apertura: porta il progetto in vista e sposta il focus sul titolo.
  // Chiusura: riporta la card in vista e le restituisce il focus.
  useEffect(() => {
    const firstRun = isFirstRun.current;
    isFirstRun.current = false;
    let timer;

    if (activeProject) {
      lastOpenedId.current = activeProject.id;
      timer = setTimeout(
        () => {
          const el = itemRefs.current.get(activeProject.id);
          if (!el) return;
          el.scrollIntoView({ behavior: firstRun ? 'auto' : scrollBehavior, block: 'start' });
          el.querySelector('[data-detail-heading]')?.focus({ preventScroll: true });
        },
        firstRun ? 50 : EXPAND_SECONDS * 1000,
      );
    } else if (lastOpenedId.current) {
      const id = lastOpenedId.current;
      lastOpenedId.current = null;
      timer = setTimeout(() => {
        const el = itemRefs.current.get(id);
        if (!el) return;
        el.scrollIntoView({ behavior: scrollBehavior, block: 'nearest' });
        el.querySelector('[data-card-trigger]')?.focus({ preventScroll: true });
      }, EXPAND_SECONDS * 1000);
    }
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeProject?.id]);

  // Tasto Esc: chiude il progetto aperto
  useEffect(() => {
    if (!activeProject) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') close();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeProject, close]);

  const toggleShowAll = () => {
    if (!showAll) {
      setShowAllChosen(true);
      return;
    }
    if (activeProject && others.includes(activeProject)) close();
    setShowAllChosen(false);
    // Riporta la pagina all'inizio della griglia
    const top = gridRef.current?.getBoundingClientRect().top ?? 0;
    if (top < 0) gridRef.current.scrollIntoView({ behavior: scrollBehavior, block: 'start' });
  };

  return (
    <LayoutGroup id={config.id}>
      <ul ref={gridRef} id={gridId} className={styles.grid}>
        <AnimatePresence initial={false} mode="popLayout">
          {ordered.map((project) => (
            <ProjectItem
              key={project.id}
              ref={(el) => (el ? itemRefs.current.set(project.id, el) : itemRefs.current.delete(project.id))}
              project={project}
              number={items.indexOf(project) + 1}
              config={config}
              expanded={project.id === activeId}
              onOpen={() => open(project.id)}
              onClose={close}
            />
          ))}
        </AnimatePresence>
      </ul>

      {collapsible && others.length > 0 && (
        <motion.div layout="position" transition={layoutTransition} className={styles.moreWrap}>
          <button type="button" className={styles.more} aria-expanded={showAll} aria-controls={gridId} onClick={toggleShowAll}>
            <span>{showAll ? config.labels.showLess : config.labels.showAll(others.length)}</span>
            <Icon name={showAll ? 'chevronUp' : 'chevronDown'} size={20} />
          </button>
        </motion.div>
      )}
    </LayoutGroup>
  );
}

const ProjectItem = forwardRef(function ProjectItem({ project, number, config, expanded, onOpen, onClose }, ref) {
  const detailId = `progetto-${project.id}`;
  return (
    <motion.li
      ref={ref}
      layout
      transition={layoutTransition}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, transition: { duration: 0.2 } }}
      className={`${styles.item} ${expanded ? styles.expanded : ''}`}
    >
      {expanded ? (
        <ProjectDetail project={project} number={number} config={config} detailId={detailId} onClose={onClose} />
      ) : (
        <ProjectCard project={project} config={config} detailId={detailId} onOpen={onOpen} />
      )}
    </motion.li>
  );
});
