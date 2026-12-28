import { useEffect, useRef } from 'react';
import { Icon } from '../ui/icons.jsx';
import { LanguageSwitch } from '../ui/LanguageSwitch.jsx';
import { ProjectKpis, ProjectStory, ProjectTags } from './ProjectContent.jsx';
import { ProjectMedia } from './ProjectMedia.jsx';
import projectStyles from './Project.module.css';
import styles from './ProjectDialog.module.css';

// Progetto in un popup sopra la pagina. Usa <dialog> del browser:
// il resto della pagina non è raggiungibile, nemmeno da tastiera, finché è aperto.
// Si chiude con X, Esc, clic fuori; il tasto "Indietro" è gestito da useDialogHistory.
export function ProjectDialog({ project, config, onClose }) {
  const dialogRef = useRef(null);
  const titleRef = useRef(null);
  const closing = useRef(false);
  const pressedOutside = useRef(false);
  const titleId = `popup-${project.id}-title`;

  // Una sola chiusura per apertura: due richieste ravvicinate farebbero tornare indietro di due pagine
  const requestClose = () => {
    if (closing.current) return;
    closing.current = true;
    onClose();
  };
  const requestCloseRef = useRef(requestClose);
  requestCloseRef.current = requestClose;

  // Apertura, focus sul titolo e pagina sotto ferma. Il blocco va su body: su html sposterebbe la barra fissa.
  useEffect(() => {
    const dialog = dialogRef.current;
    const { body, documentElement } = document;
    const previous = { overflow: body.style.overflow, paddingRight: body.style.paddingRight };
    const scrollbar = window.innerWidth - documentElement.clientWidth;
    body.style.overflow = 'hidden';
    if (scrollbar > 0) body.style.paddingRight = `${scrollbar}px`;
    if (!dialog.open) dialog.showModal();
    titleRef.current?.focus({ preventScroll: true });
    return () => {
      body.style.overflow = previous.overflow;
      body.style.paddingRight = previous.paddingRight;
    };
  }, []);

  // Esc chiude solo il popup, non anche un progetto aperto nella griglia (che ascolta lo stesso tasto)
  useEffect(() => {
    const onKey = (e) => {
      if (e.key !== 'Escape') return;
      e.preventDefault();
      e.stopImmediatePropagation();
      requestCloseRef.current();
    };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, []);

  return (
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      aria-labelledby={titleId}
      // Chiusure decise dal browser (es. "Indietro" su Android)
      onCancel={(e) => {
        e.preventDefault();
        requestClose();
      }}
      onClose={requestClose}
      // Clic fuori: conta solo se anche la pressione è iniziata fuori (selezionare testo non chiude)
      onPointerDown={(e) => {
        pressedOutside.current = e.target === dialogRef.current;
      }}
      onClick={(e) => {
        if (pressedOutside.current && e.target === dialogRef.current) requestClose();
      }}
    >
      <div className={styles.panel}>
        <div className={styles.toolbar}>
          <LanguageSwitch />
          <button
            type="button"
            className={styles.closeX}
            aria-label={config.labels.close}
            title={config.labels.close}
            onClick={requestClose}
          >
            <Icon name="close" size={20} />
          </button>
        </div>

        <div className={styles.scroll}>
          <h3 id={titleId} ref={titleRef} className={styles.title} tabIndex={-1}>
            {project.title}
          </h3>
          <p className={styles.category}>{project.category}</p>
          <ProjectKpis project={project} config={config} />
          <div className={projectStyles.detailMedia}>
            <ProjectMedia project={project} alt={project.imageAlt} />
          </div>
          <ProjectStory project={project} config={config} />
          <ProjectTags project={project} config={config} />
        </div>
      </div>
    </dialog>
  );
}
