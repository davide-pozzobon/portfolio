import { site } from '../../content/it/site.js';
import { BrandIcon } from '../ui/BrandIcon.jsx';
import { Icon } from '../ui/icons.jsx';
import { scrollToSection } from '../../lib/scroll.js';
import styles from './Header.module.css';

// Intestazione minimale: monogramma + icone di collegamento rapido. Nessun menu.
export function Header() {
  const { header, ui } = site;

  return (
    <header className={styles.header}>
      {ui.showDraftBanner && <p className={styles.banner}>{ui.draftBanner}</p>}
      <div className={styles.bar}>
        <button
          type="button"
          className={styles.monogram}
          aria-label={header.monogramLabel}
          data-page-start
          onClick={() => window.scrollTo({ top: 0 })}
        >
          {header.monogram}
        </button>

        <ul className={styles.links}>
          {header.links.map((link) => (
            <li key={link.type}>
              <QuickLink link={link} draftLabel={ui.draftBadge} />
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}

function QuickLink({ link, draftLabel }) {
  const icon = link.type === 'email' ? <Icon name="mail" size={18} /> : <BrandIcon name={link.type} />;

  // Scorre a una sezione della pagina (es. contatti)
  if (link.target) {
    return (
      <button type="button" className={styles.icon} aria-label={link.label} title={link.label} onClick={() => scrollToSection(link.target)}>
        {icon}
      </button>
    );
  }

  // Link non ancora disponibile: icona visibile ma non cliccabile
  if (!link.url) {
    const label = `${link.label} (${draftLabel})`;
    return (
      <span className={`${styles.icon} ${styles.disabled}`} role="img" aria-label={label} title={label}>
        {icon}
      </span>
    );
  }

  return (
    <a className={styles.icon} href={link.url} target="_blank" rel="noopener noreferrer" aria-label={link.label} title={link.label}>
      {icon}
    </a>
  );
}
