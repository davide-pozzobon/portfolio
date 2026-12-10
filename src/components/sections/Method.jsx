import { useContent } from '../../hooks/useLanguage.jsx';
import { Section } from '../ui/Section.jsx';
import { Icon } from '../ui/icons.jsx';
import styles from './Method.module.css';

// "Il mio metodo": 4 fasi collegate. Orizzontali su desktop e tablet, verticali su smartphone.
export function Method() {
  const { methodSection } = useContent('method');
  return (
    <Section
      id={methodSection.id}
      title={methodSection.title}
      subtitle={methodSection.subtitle}
      icon={methodSection.icon}
      draft={methodSection.draft}
    >
      <ol className={styles.phases}>
        {methodSection.phases.map((phase, i) => (
          <li key={phase.name} className={styles.phase}>
            <div className={styles.marker}>
              <span className={styles.iconTile}>
                <Icon name={phase.icon} size={22} strokeWidth={1.75} />
              </span>
              {i < methodSection.phases.length - 1 && <span className={styles.connector} aria-hidden="true" />}
            </div>
            <div className={styles.body}>
              <p className={styles.step} aria-hidden="true">
                {String(i + 1).padStart(2, '0')}
              </p>
              <h3 className={styles.name}>{phase.name}</h3>
              <p className={styles.text}>{phase.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
