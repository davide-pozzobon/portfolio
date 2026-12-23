import styles from './Tag.module.css';

// Etichette compatte per competenze e strumenti dei progetti (non cliccabili).
export function TagList({ tags, label }) {
  if (!tags?.length) return null;
  return (
    <ul className={styles.list} aria-label={label}>
      {tags.map((tag) => (
        <li key={tag} className={styles.tag}>
          {tag}
        </li>
      ))}
    </ul>
  );
}
