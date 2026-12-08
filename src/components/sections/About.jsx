import { about } from '../../content/it/about.js';
import { Section } from '../ui/Section.jsx';
import { ImagePlaceholder } from '../ui/ImagePlaceholder.jsx';
import styles from './About.module.css';

// "Chi sono": composizione editoriale (foto + testo) e timeline del percorso.
export function About() {
  const { photo, timeline } = about;

  return (
    <Section id={about.id} title={about.title} icon={about.icon} draft={about.draft}>
      <div className={styles.intro}>
        <div className={styles.photo}>
          {photo.image ? (
            <img src={photo.image} alt={photo.alt} loading="lazy" className={styles.photoImg} />
          ) : (
            <ImagePlaceholder label={photo.placeholderLabel} />
          )}
        </div>

        <div className={styles.text}>
          <h3 className={styles.heading}>{about.heading}</h3>
          {about.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </div>

      <div className={styles.timeline}>
        <h3 className={styles.timelineLabel}>{timeline.label}</h3>
        <ol className={styles.steps}>
          {timeline.items.map((item, i) => (
            <li key={`${item.role}-${i}`} className={styles.step}>
              <span className={styles.number} aria-hidden="true">
                {i + 1}
              </span>
              <div className={styles.stepBody}>
                <p className={styles.period}>{item.period}</p>
                <p className={styles.org}>{item.org}</p>
                <p className={styles.role}>{item.role}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
