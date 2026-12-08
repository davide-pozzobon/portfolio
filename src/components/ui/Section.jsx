import { Icon } from './icons.jsx';
import { DraftBadge } from './DraftBadge.jsx';
import { useReveal } from '../../hooks/useReveal.js';
import styles from './Section.module.css';
import reveal from './Reveal.module.css';

// Contenitore standard di una sezione: titolo con icona, eventuale sottotitolo e badge provvisorio.
// La sezione compare progressivamente quando entra nello schermo.
export function Section({ id, title, subtitle, icon, draft = false, children }) {
  const titleId = `${id}-title`;
  const [ref, shown] = useReveal();
  return (
    <section
      ref={ref}
      id={id}
      className={`${styles.section} ${reveal.reveal} ${shown ? reveal.shown : ''}`}
      aria-labelledby={titleId}
    >
      <div className={styles.head}>
        <h2 id={titleId} className={styles.title}>
          {icon && <Icon name={icon} size={22} className={styles.icon} />}
          <span>{title}</span>
        </h2>
        <DraftBadge show={draft} />
      </div>
      {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
      <div className={styles.body}>{children}</div>
    </section>
  );
}
