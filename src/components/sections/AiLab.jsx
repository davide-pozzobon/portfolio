import { aiLabProjects, aiLabSection } from '../../content/it/ailab.js';
import { Section } from '../ui/Section.jsx';
import { ProjectGrid } from '../project/ProjectGrid.jsx';

// AI Lab: progetti personali. Stessa griglia ed espansione dei progetti professionali,
// ma tutti visibili (nessun "Mostra tutti"): il numero di card segue i progetti reali.
export function AiLab() {
  return (
    <Section
      id={aiLabSection.id}
      title={aiLabSection.title}
      subtitle={aiLabSection.subtitle}
      icon={aiLabSection.icon}
      draft={aiLabProjects.some((p) => p.draft)}
    >
      <ProjectGrid items={aiLabProjects} config={aiLabSection} />
    </Section>
  );
}
