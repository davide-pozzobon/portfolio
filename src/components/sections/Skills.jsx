import { useContent } from '../../hooks/useLanguage.jsx';
import { Section } from '../ui/Section.jsx';
import { Icon } from '../ui/icons.jsx';
import { Tools } from './Tools.jsx';
import styles from './Skills.module.css';

// Expertise & Skills: 4 macroaree (griglia 2×2), con subito sotto l'area Tools & Technologies.
export function Skills() {
  const { skillsSection } = useContent('skills');
  return (
    <Section id={skillsSection.id} title={skillsSection.title} icon={skillsSection.icon} draft={skillsSection.draft}>
      <ul className={styles.grid}>
        {skillsSection.areas.map((area) => (
          <li key={area.title} className={styles.card}>
            <Icon name={area.icon} size={22} strokeWidth={1.75} className={styles.icon} />
            <h3 className={styles.title}>{area.title}</h3>
            <ul className={styles.skills} aria-label={`${skillsSection.listLabel}: ${area.title}`}>
              {area.skills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </li>
        ))}
      </ul>

      <Tools />
    </Section>
  );
}
