import { motion } from 'motion/react';
import { Icon } from '../ui/icons.jsx';
import { TagList } from '../ui/Tag.jsx';
import { ProjectMedia } from './ProjectMedia.jsx';
import { KpiValue } from '../ui/KpiValue.jsx';
import styles from './Project.module.css';

// Anteprima del progetto: immagine, KPI (se presenti), titolo, categoria e contesto,
// breve descrizione e tecnologie (se presenti, es. AI Lab), invito ad approfondire.
// L'intera card è cliccabile (il pulsante nel titolo si estende su tutta la card).
export function ProjectCard({ project, config, detailId, onOpen }) {
  const { labels, cardKpiCount = 2 } = config;
  const kpis = (project.kpis ?? []).slice(0, cardKpiCount);

  return (
    <div className={styles.card}>
      <motion.div layoutId={`media-${project.id}`} className={styles.cardMedia}>
        <ProjectMedia project={project} alt="" />
      </motion.div>

      <div className={styles.cardBody}>
        {kpis.length > 0 && (
          <dl className={styles.cardKpis}>
            {kpis.map((kpi) => (
              <div key={kpi.label} className={styles.cardKpi}>
                <dt className={styles.kpiLabel}>{kpi.label}</dt>
                <dd className={styles.kpiValue}>
                  <KpiValue value={kpi.value} />
                </dd>
              </div>
            ))}
          </dl>
        )}

        <h3 className={styles.cardTitle}>
          <button
            type="button"
            className={styles.trigger}
            data-card-trigger
            aria-expanded="false"
            aria-controls={detailId}
            onClick={onOpen}
          >
            {project.title}
            <span className="visually-hidden"> — {labels.explore}</span>
          </button>
        </h3>
        <p className={styles.meta}>
          {project.category}
          {project.context && <span className={styles.context}> · {project.context}</span>}
        </p>
        {project.summary && <p className={styles.summary}>{project.summary}</p>}
        {project.tech?.length > 0 && (
          <div className={styles.cardTech}>
            <TagList tags={project.tech} label={labels.tags} />
          </div>
        )}

        <p className={styles.cardFooter} aria-hidden="true">
          <span>{labels.explore}</span>
          <Icon name="arrowUpRight" size={16} />
        </p>
      </div>
    </div>
  );
}
