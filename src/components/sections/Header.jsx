import { useContent } from '../../hooks/useLanguage.jsx';
import { BrandIcon } from '../ui/BrandIcon.jsx';
import { Icon } from '../ui/icons.jsx';
import { LanguageSwitch } from '../ui/LanguageSwitch.jsx';
import { scrollToSection } from '../../lib/scroll.js';
import styles from './Header.module.css';

const LOGO = `${import.meta.env.BASE_URL}favicon.svg`;

// Intestazione minimale: logo + pulsante lingua + icone di collegamento rapido. Nessun menu.
// La barra resta fissa in alto durante lo scorrimento (sticky).
// Il logo è public/favicon.svg, lo stesso file della scheda del browser: sostituendolo cambia ovunque.
export function Header() {
  const { site } = useContent('site');
  const { header, ui } = site;

  return (
    <header className={styles.header}>
      <div className={styles.bar}>
        <button
          type="button"
          className={styles.monogram}
          aria-label={header.monogramLabel}
          data-page-start
          onClick={() => window.scrollTo({ top: 0 })}
        >
          <img src={LOGO} alt="" className={styles.logo} draggable="false" />
        </button>

        <div className={styles.actions}>
          <LanguageSwitch />
          <ul className={styles.links}>
            {header.links.map((link) => (
              <li key={link.type}>
                <QuickLink link={link} draftLabel={ui.draftBadge} />
              </li>
            ))}
          </ul>
        </div>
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
