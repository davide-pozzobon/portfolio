import styles from './Tag.module.css';

// Etichetta compatta per competenze e strumenti.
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
