import { useRef } from 'react';
import { useContent } from '../../hooks/useLanguage.jsx';
import { useCenterBand } from '../../hooks/useCenterBand.js';
import { buildTimelineRows } from '../../lib/timelineRows.js';
import { Section } from '../ui/Section.jsx';
import { Icon } from '../ui/icons.jsx';
import { ImagePlaceholder } from '../ui/ImagePlaceholder.jsx';
import styles from './About.module.css';

// "Chi sono": composizione editoriale (foto + testo), poi timeline del percorso.
// Timeline: a sinistra il lavoro (aziende con i loro ruoli), a destra la formazione,
// allineate per anno (vedi lib/timelineRows.js). Su schermi stretti la formazione va sotto.
// Scorrendo, le pill degli anni (data-year) si illuminano nella fascia centrale dello schermo.
export function About() {
  const { about } = useContent('about');
  const timelineRef = useRef(null);
  useCenterBand(timelineRef, '[data-year]', about);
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

      <div ref={timelineRef} className={styles.timeline}>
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
                          <span className={styles.pill} data-year>{role.year}</span>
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
            <ol className={styles.list} aria-label={education.label}>
              {education.items.map((item) => (
                <li key={item.title} className={styles.study} style={{ '--row': rows.education(item) }}>
                  {/* Solo grafica: pill dell'anno di fine (in alto), segmento oro, pill dell'anno di inizio (in basso) */}
                  <span className={`${styles.pill} ${styles.studyEnd}`} data-year aria-hidden="true">
                    {item.end}
                  </span>
                  <span className={styles.studyLine} aria-hidden="true" />
                  {/* Copia invisibile del testo: riserva l'altezza nella riga dell'anno di fine, così le pill
                      restano ferme mentre il testo visibile si centra tra le due (solo a colonne affiancate) */}
                  <div className={`${styles.entryBody} ${styles.studyBody} ${styles.studySizer}`} aria-hidden="true">
                    <p className={styles.entryTitle}>{item.title}</p>
                    {item.note && <p className={styles.entryText}>{item.note}</p>}
                  </div>
                  <div className={`${styles.entryBody} ${styles.studyBody}`}>
                    <p className={styles.entryTitle}>
                      <span className="visually-hidden">
                        {item.start} – {item.end}:{' '}
                      </span>
                      {item.title}
                    </p>
                    {item.note && <p className={styles.entryText}>{item.note}</p>}
                  </div>
                  <span className={`${styles.pill} ${styles.studyStart}`} data-year aria-hidden="true">
                    {item.start}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <hr className={styles.divider} />
        <div className={styles.offDuty}>
          <p id="off-duty">{about.offDuty.label}</p>
          <ul className={styles.interests} aria-labelledby="off-duty">
            {about.offDuty.items.map((item) => (
              <li key={item.icon} className={styles.interest}>
                <Icon name={item.icon} size={20} className={styles[item.tone]} />
                {item.text}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
