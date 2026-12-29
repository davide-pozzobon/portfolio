import { Fragment, useEffect, useRef } from 'react';
import { Icon } from './icons.jsx';
import { LanguageSwitch } from './LanguageSwitch.jsx';
import dialogStyles from '../project/ProjectDialog.module.css';
import styles from './PrivacyDialog.module.css';

// Informativa privacy in un popup: stesso aspetto e comportamento di quello dei progetti.
// Lo stile della finestra è condiviso; la logica (apertura, chiusure, blocco dello scorrimento) è una copia
// di project/ProjectDialog.jsx, lasciato intatto per scelta: una correzione lì va riportata anche qui.
export function PrivacyDialog({ content, onClose }) {
  const dialogRef = useRef(null);
  const titleRef = useRef(null);
  const closing = useRef(false);
  const pressedOutside = useRef(false);
  const titleId = 'popup-privacy-title';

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
      className={dialogStyles.dialog}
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
      <div className={dialogStyles.panel}>
        <div className={dialogStyles.toolbar}>
          <LanguageSwitch />
          <button
            type="button"
            className={dialogStyles.closeX}
            aria-label={content.close}
            title={content.close}
            onClick={requestClose}
          >
            <Icon name="close" size={20} />
          </button>
        </div>

        <div className={dialogStyles.scroll}>
          <h2 id={titleId} ref={titleRef} className={dialogStyles.title} tabIndex={-1}>
            {content.title}
          </h2>
          <div className={styles.text}>
            <p>{content.intro}</p>
            {content.blocks.map(({ label, text }) => (
              <p key={label}>
                <strong>{label}</strong> {text}
              </p>
            ))}
            <p>
              {content.policies.label}{' '}
              {content.policies.links.map(({ label, url }, i) => (
                <Fragment key={url}>
                  {i > 0 && ' · '}
                  <a href={url} target="_blank" rel="noreferrer">
                    {label}
                  </a>
                </Fragment>
              ))}
            </p>
          </div>
        </div>
      </div>
    </dialog>
  );
}
