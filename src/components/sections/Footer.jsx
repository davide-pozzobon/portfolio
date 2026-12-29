import { useLayoutEffect, useRef } from 'react';
import { useContent } from '../../hooks/useLanguage.jsx';
import { useDialogHistory } from '../../hooks/useDialogHistory.js';
import { PrivacyDialog } from '../ui/PrivacyDialog.jsx';
import styles from './Footer.module.css';

const PRIVACY_ID = 'privacy';

// Footer minimale: nome e dicitura del sito, attribuzione dei loghi, informativa privacy (in un popup).
export function Footer() {
  const { footer } = useContent('contact');
  const { credits } = footer;
  const { privacy } = useContent('privacy');
  const { openId, open, close } = useDialogHistory();
  const privacyOpen = openId === PRIVACY_ID;
  const triggerRef = useRef(null);
  const openedTop = useRef(null); // altezza del link sullo schermo all'apertura

  // Alla chiusura il link torna alla stessa altezza sullo schermo (se nel popup si è cambiata lingua,
  // i testi sopra possono essere più lunghi o più corti) e riprende il focus. Come in Method.jsx.
  useLayoutEffect(() => {
    const el = triggerRef.current;
    if (privacyOpen) {
      openedTop.current = el.getBoundingClientRect().top;
    } else if (openedTop.current !== null) {
      window.scrollBy({ top: el.getBoundingClientRect().top - openedTop.current, behavior: 'instant' });
      openedTop.current = null;
      el.focus({ preventScroll: true });
    }
  }, [privacyOpen]);

  return (
    <>
      <footer className={styles.footer}>
        <p>
          {footer.name} · {footer.tagline}
        </p>
        <p className={styles.credits}>
          {credits.before} <CreditLink {...credits.source} />, <CreditLink {...credits.license} />. {credits.after} ·{'\u00a0'}
          <button
            ref={triggerRef}
            type="button"
            className={styles.privacy}
            aria-haspopup="dialog"
            onClick={() => open(PRIVACY_ID)}
          >
            {privacy.linkLabel}
          </button>
        </p>
      </footer>
      {/* Fuori dal footer: non ne eredita testo centrato e dimensioni */}
      {privacyOpen && <PrivacyDialog content={privacy} onClose={close} />}
    </>
  );
}

function CreditLink({ label, url }) {
  return (
    <a href={url} target="_blank" rel="noreferrer">
      {label}
    </a>
  );
}
