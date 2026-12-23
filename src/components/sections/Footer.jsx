import { useContent } from '../../hooks/useLanguage.jsx';
import styles from './Footer.module.css';

// Footer minimale: nome e dicitura del sito, attribuzione dei loghi.
export function Footer() {
  const { footer } = useContent('contact');
  const { credits } = footer;
  return (
    <footer className={styles.footer}>
      <p>
        {footer.name} · {footer.tagline} · {new Date().getFullYear()}
      </p>
      <p className={styles.credits}>
        {credits.before} <CreditLink {...credits.source} />, <CreditLink {...credits.license} />. {credits.after}
      </p>
    </footer>
  );
}

function CreditLink({ label, url }) {
  return (
    <a href={url} target="_blank" rel="noreferrer">
      {label}
    </a>
  );
}
