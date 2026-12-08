import { Icon } from './icons.jsx';
import styles from './ImagePlaceholder.module.css';

// Riquadro mostrato al posto di un'immagine non ancora disponibile.
export function ImagePlaceholder({ label, icon = 'image', className = '' }) {
  return (
    <div className={`${styles.placeholder} ${className}`} role="img" aria-label={label}>
      <Icon name={icon} size={30} strokeWidth={1.5} className={styles.icon} />
      <span>{label}</span>
    </div>
  );
}
