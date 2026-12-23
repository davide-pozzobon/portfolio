import { Icon } from '../ui/icons.jsx';
import { TagList } from '../ui/Tag.jsx';
import { KpiValue } from '../ui/KpiValue.jsx';
import styles from './Project.module.css';

// Parti dell'approfondimento di un progetto, condivise tra la griglia (ProjectDetail)
// e il popup degli esempi di "Il mio metodo" (ProjectDialog).

// Contenuto di un blocco: un testo, oppure un elenco puntato [{ label, text }] con la voce in grassetto.
function BlockContent({ content }) {
  if (!Array.isArray(content)) return <p className={styles.blockText}>{content}</p>;
  return (
    <ul className={`${styles.blockText} ${styles.blockList}`}>
      {content.map((item) => (
        <li key={item.label}>
          <strong>{item.label}:</strong> {item.text}
        </li>
      ))}
    </ul>
  );
}

// Metriche (1-4). Senza metriche non resta spazio vuoto.
export function ProjectKpis({ project, config }) {
  const kpis = project.kpis ?? [];
  if (kpis.length === 0) return null;
  return (
    <dl className={styles.detailKpis} aria-label={config.labels.kpis} data-count={kpis.length}>
      {kpis.map((kpi) => (
        <div key={kpi.label} className={styles.detailKpi}>
          <dt className={styles.kpiLabel}>{kpi.label}</dt>
          <dd className={styles.kpiValue}>
            <KpiValue value={kpi.value} />
          </dd>
        </div>
      ))}
    </dl>
  );
}

// Blocchi di testo, nell'ordine di "storyBlocks" della sezione.
export function ProjectStory({ project, config }) {
  return (
    <div className={styles.blocks}>
      {config.storyBlocks.map((block) =>
        project.story?.[block.key] ? (
          <section key={block.key} className={styles.block}>
            <Icon name={block.icon} size={20} className={styles.blockIcon} />
            <div>
              <h4 className={styles.blockTitle}>{block.title}</h4>
              <BlockContent content={project.story[block.key]} />
            </div>
          </section>
        ) : null,
      )}
    </div>
  );
}

// Competenze e strumenti.
export function ProjectTags({ project, config }) {
  const tags = project.tags ?? project.tech ?? [];
  if (tags.length === 0) return null;
  return (
    <div className={styles.tags}>
      <h4 className={styles.tagsTitle}>{config.labels.tags}</h4>
      <TagList tags={tags} label={config.labels.tags} />
    </div>
  );
}
