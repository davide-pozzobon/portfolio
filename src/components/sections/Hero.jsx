import { Fragment } from 'react';
import { useContent } from '../../hooks/useLanguage.jsx';
import { Button } from '../ui/Button.jsx';
import { DraftBadge } from '../ui/DraftBadge.jsx';
import { scrollToSection } from '../../lib/scroll.js';
import { HeroPortrait } from './HeroPortrait.jsx';
import { HeroIndicators } from './HeroIndicators.jsx';
import styles from './Hero.module.css';

// Hero: riquadro di presentazione + riquadro ritratto (Bento asimmetrico) + 3 indicatori.
export function Hero() {
  const { site } = useContent('site');
  const { hero } = site;

  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.grid}>
        <div className={styles.intro}>
          <DraftBadge show={hero.draft} className={styles.badge} />
          <p className={styles.eyebrow}>{hero.eyebrow}</p>
          <h1 id="hero-title" className={styles.name}>
            {hero.name}
          </h1>
          <p className={styles.domains}>
            {/* Ogni ambito resta intero: si va a capo solo dopo il puntino */}
            {hero.domains.map((d, i) => (
              <Fragment key={d}>
                <span className={styles.domain}>
                  {d}
                  {i < hero.domains.length - 1 && <span aria-hidden="true"> ·</span>}
                </span>{' '}
              </Fragment>
            ))}
          </p>
          <p className={styles.text}>{hero.intro}</p>
          <p className={styles.text}>
            {hero.projectsLine.before} <strong className={styles.strong}>{hero.projectsLine.strong}</strong>
            {hero.projectsLine.after}
          </p>
          <div className={styles.actions}>
            <Button onClick={() => scrollToSection(hero.cta.target)}>{hero.cta.label}</Button>
            <Button variant="light" onClick={() => scrollToSection(hero.ctaProjects.target)}>
              {hero.ctaProjects.label}
            </Button>
          </div>
        </div>

        <HeroPortrait />
      </div>

      <HeroIndicators />
    </section>
  );
}
