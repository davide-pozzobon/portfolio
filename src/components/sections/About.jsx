import { useContent } from '../../hooks/useLanguage.jsx';
import { buildTimelineRows } from '../../lib/timelineRows.js';
import { Section } from '../ui/Section.jsx';
import { ImagePlaceholder } from '../ui/ImagePlaceholder.jsx';
import styles from './About.module.css';

// "Chi sono": composizione editoriale (foto + testo), poi timeline del percorso.
// Timeline: a sinistra il lavoro (aziende con i loro ruoli), a destra la formazione,
// allineate per anno (vedi lib/timelineRows.js). Su schermi stretti la formazione va sotto.
export function About() {
  const { about } = useContent('about');
  const { photo, timeline } = about;
  const { work, education } = timeline;
  const rows = buildTimelineRows(work, education.items);

  return (
    <Section id={about.id} title={about.title} icon={about.icon} draft={about.draft}>
      <div className={styles.intro}>
        <div className={styles.photo}>
          {photo.image ? (
            <img
              src={photo.image}
              alt={photo.alt}
              loading="lazy"
              className={styles.photoImg}
              style={{ '--focus': photo.focus }}
            />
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
        <div className={styles.columns} style={{ '--rows': rows.count }}>
          {/* Lavoro */}
          <div className={`${styles.column} ${styles.work}`}>
            <p className={styles.today}>{timeline.todayLabel}</p>
            <ol className={styles.list} aria-label={timeline.workLabel}>
              {work.map((company) => {
                const span = rows.company(company);
                return (
                  <li key={company.company} className={styles.company} style={{ '--row': `${span.start} / ${span.end}` }}>
                    <div className={styles.companyHead}>
                      <p className={styles.companyName}>{company.company}</p>
                      {company.description && <p className={styles.companyText}>{company.description}</p>}
                    </div>
                    <ol className={styles.roles}>
                      {company.roles.map((role) => (
                        <li key={role.year} className={styles.entry} style={{ '--row': rows.role(company, role.year) }}>
                          <span className={styles.pill}>{role.year}</span>
                          <div className={styles.entryBody}>
                            <p className={styles.entryTitle}>{role.role}</p>
                            <p className={styles.entryText}>{role.skills}</p>
                          </div>
                        </li>
                      ))}
                    </ol>
                  </li>
                );
              })}
            </ol>
          </div>

          {/* Formazione (senza intestazione visibile: l'etichetta è solo per i lettori di schermo) */}
          <div className={`${styles.column} ${styles.education}`}>
            {/* Segmenti dei periodi: solo grafica, dall'anno di fine fino alla pill dell'anno di inizio */}
            <div className={styles.periods} aria-hidden="true">
              {education.items.map((item) => {
                const span = rows.period(item);
                return <span key={item.title} className={styles.period} style={{ '--row': `${span.start} / ${span.end}` }} />;
              })}
            </div>
            <ol className={styles.list} aria-label={education.label}>
              {education.items.map((item) => (
                <li key={item.title} className={styles.entry} style={{ '--row': rows.education(item) }}>
                  <span className={styles.pill}>
                    {item.start} – {item.end}
                  </span>
                  <div className={styles.entryBody}>
                    <p className={styles.entryTitle}>{item.title}</p>
                    {item.note && <p className={styles.entryText}>{item.note}</p>}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <hr className={styles.divider} />
        <p className={styles.offDuty}>{about.offDuty}</p>
      </div>
    </Section>
  );
}
