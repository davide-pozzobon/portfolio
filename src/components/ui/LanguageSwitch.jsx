import { useContent, useLanguage } from '../../hooks/useLanguage.jsx';
import styles from './LanguageSwitch.module.css';

// Pulsante IT/EN (barra in alto e popup dei progetti): la lingua attiva è evidenziata; cambia lingua e aggiorna ?lang nell'indirizzo.
export function LanguageSwitch() {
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
