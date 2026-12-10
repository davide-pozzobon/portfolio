import { useContent } from '../../hooks/useLanguage.jsx';
import styles from './DraftBadge.module.css';

// Badge "PROVVISORIO": compare sui blocchi che nei dati hanno draft: true.
export function DraftBadge({ show = true, className = '' }) {
  const { site } = useContent('site');
  if (!show) return null;
  return <span className={`${styles.badge} ${className}`}>{site.ui.draftBadge}</span>;
}
