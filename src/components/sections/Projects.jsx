import { projects, projectsSection } from '../../content/it/projects.js';
import { Section } from '../ui/Section.jsx';
import { ProjectGrid } from '../project/ProjectGrid.jsx';

// Progetti professionali: 4 in evidenza (griglia 2×2) + "Mostra tutti".
export function Projects() {
  const hasDrafts = projects.some((p) => p.draft);
  return (
    <Section
      id={projectsSection.id}
      title={projectsSection.title}
      subtitle={projectsSection.subtitle}
      icon={projectsSection.icon}
      draft={hasDrafts}
    >
      <ProjectGrid items={projects} config={projectsSection} collapsible />
    </Section>
  );
}
