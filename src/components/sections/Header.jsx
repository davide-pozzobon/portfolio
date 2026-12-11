import { useContent, useLanguage } from '../../hooks/useLanguage.jsx';
import { BrandIcon } from '../ui/BrandIcon.jsx';
import { Icon } from '../ui/icons.jsx';
import { scrollToSection } from '../../lib/scroll.js';
import styles from './Header.module.css';

// Intestazione minimale: monogramma + pulsante lingua + icone di collegamento rapido. Nessun menu.
// La barra resta fissa in alto durante lo scorrimento (sticky); la fascia "Anteprima" scorre via.
export function Header() {
  const { site } = useContent('site');
  const { header, ui } = site;

  return (
    <>
      {ui.showDraftBanner && <p className={styles.banner}>{ui.draftBanner}</p>}
      <header className={styles.header}>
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
    </>
  );
}

// Pulsante IT/EN: la lingua attiva è evidenziata; cambia lingua e aggiorna ?lang nell'indirizzo.
function LanguageSwitch() {
  const { lang, setLang } = useLanguage();
  const { languageSwitch } = useContent('language');

  return (
    <div className={styles.lang} role="group" aria-label={languageSwitch.label}>
      {languageSwitch.options.map((option) => (
        <button
          key={option.code}
          type="button"
          lang={option.code}
          className={styles.langOption}
          aria-pressed={lang === option.code}
          aria-label={option.name}
          title={option.name}
          onClick={() => setLang(option.code)}
        >
          {option.short}
        </button>
      ))}
    </div>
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
