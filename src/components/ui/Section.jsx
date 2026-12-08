import { Icon } from './icons.jsx';
import { DraftBadge } from './DraftBadge.jsx';
import styles from './Section.module.css';

// Contenitore standard di una sezione: titolo con icona, eventuale sottotitolo e badge provvisorio.
export function Section({ id, title, subtitle, icon, draft = false, children }) {
  const titleId = `${id}-title`;
  return (
    <section id={id} className={styles.section} aria-labelledby={titleId}>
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
