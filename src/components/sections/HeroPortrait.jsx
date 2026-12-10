import { useContent } from '../../hooks/useLanguage.jsx';
import { DraftBadge } from '../ui/DraftBadge.jsx';
import { useReducedMotion, prefersSaveData } from '../../hooks/useReducedMotion.js';
import styles from './HeroPortrait.module.css';

// Ritratto della Hero. Già predisposto per il video:
// - se nei dati c'è "video" e il dispositivo lo consente → video muto in loop, con la foto come copertina;
// - altrimenti (nessun video, movimento ridotto, risparmio dati) → foto statica.
// Il riquadro ha sempre le stesse dimensioni, quindi il layout non cambia.
export function HeroPortrait() {
  const { site } = useContent('site');
  const { portrait } = site;
  const reducedMotion = useReducedMotion();
  const showVideo = Boolean(portrait.video) && !reducedMotion && !prefersSaveData();

  return (
    <figure className={styles.frame}>
      <span className={`${styles.sphere} ${styles.sphereLarge}`} aria-hidden="true" />
      <span className={`${styles.sphere} ${styles.sphereMedium}`} aria-hidden="true" />
      <span className={`${styles.sphere} ${styles.sphereSmall}`} aria-hidden="true" />

      {showVideo ? (
        <video
          className={styles.media}
          src={portrait.video}
          poster={portrait.image}
          autoPlay
          muted
          loop
          playsInline
          aria-label={portrait.alt}
        />
      ) : (
        <img className={styles.media} src={portrait.image} alt={portrait.alt} />
      )}

      {portrait.draft && (
        <figcaption className={styles.caption}>
          <DraftBadge />
          <span>{portrait.caption}</span>
        </figcaption>
      )}
    </figure>
  );
}
