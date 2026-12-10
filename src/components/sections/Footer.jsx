import { useContent } from '../../hooks/useLanguage.jsx';
import styles from './Footer.module.css';

// Footer minimale: nome e dicitura del sito.
export function Footer() {
  const { footer } = useContent('contact');
  return (
    <footer className={styles.footer}>
      <p>
        {footer.name} · {footer.tagline} · {new Date().getFullYear()}
      </p>
    </footer>
  );
}
