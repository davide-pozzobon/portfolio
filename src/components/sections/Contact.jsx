import { useContent } from '../../hooks/useLanguage.jsx';
import { BrandIcon } from '../ui/BrandIcon.jsx';
import { Icon } from '../ui/icons.jsx';
import { DraftBadge } from '../ui/DraftBadge.jsx';
import { ObfuscatedEmail } from '../ui/ObfuscatedEmail.jsx';
import { useReveal } from '../../hooks/useReveal.js';
import styles from './Contact.module.css';
import reveal from '../ui/Reveal.module.css';

// Contatti: email (offuscata), LinkedIn, GitHub. Nessun CV.
// È la destinazione di "Contattami" (Hero) e dell'icona email nell'intestazione.
export function Contact() {
  const { contactSection } = useContent('contact');
  const c = contactSection;
  const titleId = `${c.id}-title`;
  const [ref, shown] = useReveal();

  return (
    <section
      ref={ref}
      id={c.id}
      className={`${styles.section} ${reveal.reveal} ${shown ? reveal.shown : ''}`}
      aria-labelledby={titleId}
    >
      <div className={styles.card}>
        <DraftBadge show={c.draft} className={styles.badge} />
        <h2 id={titleId} className={styles.title}>
          {c.title}
        </h2>
        <p className={styles.message}>{c.message}</p>

        <ObfuscatedEmail encoded={c.emailEncoded} loadingLabel={c.emailLoading} className={styles.email}>
          {(text) => (
            <>
              <Icon name="mail" size={20} />
              <span>{text}</span>
            </>
          )}
        </ObfuscatedEmail>

        <ul className={styles.links}>
          {c.links.map((link) => (
            <li key={link.type}>
              {link.url ? (
                <a className={styles.link} href={link.url} target="_blank" rel="noopener noreferrer">
                  <BrandIcon name={link.type} size={20} />
                  <span>{link.label}</span>
                </a>
              ) : (
                <span className={`${styles.link} ${styles.disabled}`}>
                  <BrandIcon name={link.type} size={20} />
                  <span>
                    {link.label} <span className={styles.note}>({c.unavailable})</span>
                  </span>
                </span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
