import { motion } from 'motion/react';
import { Icon } from '../ui/icons.jsx';
import { TagList } from '../ui/Tag.jsx';
import { DraftBadge } from '../ui/DraftBadge.jsx';
import { ProjectMedia } from './ProjectMedia.jsx';
import { KpiValue } from '../ui/KpiValue.jsx';
import styles from './Project.module.css';

const fadeIn = {
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0, transition: { delay: 0.15, duration: 0.35 } },
};

// Approfondimento del progetto, mostrato al posto della card.
// Usa la STESSA immagine della card (stesso campo "image" nei dati).
// Le sezioni di testo seguono "storyBlocks" della sezione (professionali e AI Lab ne hanno di diverse).
export function ProjectDetail({ project, number, config, detailId, onClose }) {
  const { labels, storyBlocks } = config;
  const headingId = `${detailId}-title`;
  const tags = project.tags ?? project.tech ?? [];
  const links = (project.links ?? []).filter((l) => l.url);

  return (
    <div id={detailId} className={styles.detail} role="region" aria-labelledby={headingId}>
      <div className={styles.toolbar}>
        <button type="button" className={styles.closeX} aria-label={labels.close} title={labels.close} onClick={onClose}>
          <Icon name="close" size={20} />
        </button>
      </div>

      <motion.header {...fadeIn} className={styles.detailHead}>
        <p className={`${styles.eyebrow} ${styles.clearX}`}>
          {labels.caseStudy} {String(number).padStart(2, '0')} · {project.category}
        </p>
        <h3 id={headingId} className={`${styles.detailTitle} ${styles.clearX}`} tabIndex={-1} data-detail-heading>
          {project.title}
        </h3>
        <p className={`${styles.meta} ${styles.clearX}`}>
          {project.context}
          <DraftBadge show={project.draft} className={styles.detailBadge} />
        </p>

        {project.kpis?.length > 0 && (
          <dl className={styles.detailKpis} aria-label={labels.kpis} style={{ '--kpi-count': project.kpis.length }}>
            {project.kpis.map((kpi) => (
              <div key={kpi.label} className={styles.detailKpi}>
                <dt className={styles.kpiLabel}>{kpi.label}</dt>
                <dd className={styles.kpiValue}>
                  <KpiValue value={kpi.value} />
                </dd>
              </div>
            ))}
          </dl>
        )}
      </motion.header>

      <motion.div layoutId={`media-${project.id}`} className={styles.detailMedia}>
        <ProjectMedia project={project} alt={project.imageAlt} />
      </motion.div>

      <motion.div {...fadeIn}>
        <div className={styles.blocks}>
          {storyBlocks.map((block) =>
            project.story?.[block.key] ? (
              <section key={block.key} className={styles.block}>
                <Icon name={block.icon} size={20} className={styles.blockIcon} />
                <div>
                  <h4 className={styles.blockTitle}>{block.title}</h4>
                  <p className={styles.blockText}>{project.story[block.key]}</p>
                </div>
              </section>
            ) : null,
          )}
        </div>

        {tags.length > 0 && (
          <div className={styles.tags}>
            <h4 className="visually-hidden">{labels.tags}</h4>
            <TagList tags={tags} label={labels.tags} />
          </div>
        )}

        {links.length > 0 && (
          <ul className={styles.links} aria-label={labels.links}>
            {links.map((link) => (
              <li key={link.url}>
                <a className={styles.link} href={link.url} target="_blank" rel="noopener noreferrer">
                  <span>{link.label}</span>
                  <Icon name="externalLink" size={16} />
                </a>
              </li>
            ))}
          </ul>
        )}

        <div className={styles.detailFooter}>
          <button type="button" className={styles.collapse} onClick={onClose}>
            <Icon name="minimize" size={18} />
            <span>{labels.collapse}</span>
          </button>
        </div>
      </motion.div>
    </div>
  );
}
