import { motion } from 'motion/react';
import { Icon } from '../ui/icons.jsx';
import { DraftBadge } from '../ui/DraftBadge.jsx';
import { ProjectKpis, ProjectStory, ProjectTags } from './ProjectContent.jsx';
import { ProjectMedia } from './ProjectMedia.jsx';
import styles from './Project.module.css';

const fadeIn = {
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0, transition: { delay: 0.15, duration: 0.35 } },
};

// Approfondimento del progetto, mostrato al posto della card.
// Usa la STESSA immagine della card (stesso campo "image" nei dati).
// Le sezioni di testo seguono "storyBlocks" della sezione (professionali e AI Lab ne hanno di diverse).
export function ProjectDetail({ project, number, config, detailId, onClose }) {
  const { labels } = config;
  const headingId = `${detailId}-title`;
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
          {labels.caseStudy} {String(number).padStart(2, '0')}
        </p>
        <h3 id={headingId} className={`${styles.detailTitle} ${styles.clearX}`} tabIndex={-1} data-detail-heading>
          {project.title}
        </h3>
        <p className={`${styles.meta} ${styles.clearX}`}>
          {project.category}
          <DraftBadge show={Boolean(project.draft)} className={styles.detailBadge} />
        </p>

        <ProjectKpis project={project} config={config} />
      </motion.header>

      <motion.div layoutId={`media-${project.id}`} className={styles.detailMedia}>
        <ProjectMedia project={project} alt={project.imageAlt} />
      </motion.div>

      <motion.div {...fadeIn}>
        <ProjectStory project={project} config={config} />
        <ProjectTags project={project} config={config} />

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
