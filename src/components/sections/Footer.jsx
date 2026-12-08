import { footer } from '../../content/it/contact.js';
import styles from './Footer.module.css';

// Footer minimale: nome e dicitura del sito.
export function Footer() {
  return (
    <footer className={styles.footer}>
      <p>
        {footer.name} · {footer.tagline} · {new Date().getFullYear()}
      </p>
    </footer>
  );
}
