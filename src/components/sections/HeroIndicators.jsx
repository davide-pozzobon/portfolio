import { useContent } from '../../hooks/useLanguage.jsx';
import { DraftBadge } from '../ui/DraftBadge.jsx';
import { Icon } from '../ui/icons.jsx';
import styles from './HeroIndicators.module.css';

// Tre indicatori del profilo: un valore (es. "5+ anni") oppure un'icona, più una breve etichetta.
export function HeroIndicators() {
  const { site } = useContent('site');
  const { indicators } = site;

  return (
    <div className={styles.wrapper}>
      <ul className={styles.list} aria-label={indicators.label}>
        {indicators.items.map((item) => (
          <li key={item.label} className={styles.card}>
            <span className={styles.visual}>
              {item.value ? <span className={styles.value}>{item.value}</span> : <Icon name={item.icon} size={28} strokeWidth={1.75} />}
            </span>
            <span className={styles.label}>{item.label}</span>
          </li>
        ))}
      </ul>
      <DraftBadge show={indicators.draft} className={styles.badge} />
    </div>
  );
}
