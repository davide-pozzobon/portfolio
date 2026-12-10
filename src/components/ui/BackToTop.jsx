import { useEffect, useState } from 'react';
import { useContent } from '../../hooks/useLanguage.jsx';
import { useMediaQuery } from '../../hooks/useMediaQuery.js';
import { Icon } from './icons.jsx';
import styles from './BackToTop.module.css';

// Pulsante "Torna su".
// - Compare dopo aver scorso una parte della pagina.
// - Su smartphone compare solo quando si scorre verso l'alto (cioè quando serve) e si
//   nasconde scorrendo verso il basso, così non copre i pulsanti a tutta larghezza.
export function BackToTop() {
  const { backToTop } = useContent('contact');
  const narrow = useMediaQuery('(max-width: 640px)');
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;
    let frame = 0;

    const update = () => {
      frame = 0;
      const y = window.scrollY;
      const pastThreshold = y > window.innerHeight * backToTop.showAfterViewports;
      const goingUp = y < lastY;
      if (!pastThreshold) setVisible(false);
      else if (!narrow) setVisible(true);
      else if (Math.abs(y - lastY) > 4) setVisible(goingUp);
      lastY = y;
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(frame);
    };
  }, [narrow]);

  const goTop = () => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
    // Il focus torna all'inizio della pagina, utile per chi naviga da tastiera
    document.querySelector('[data-page-start]')?.focus({ preventScroll: true });
  };

  return (
    <button
      type="button"
      className={`${styles.button} ${visible ? styles.visible : ''}`}
      aria-label={backToTop.label}
      title={backToTop.label}
      tabIndex={visible ? 0 : -1}
      aria-hidden={!visible}
      onClick={goTop}
    >
      <Icon name="arrowUp" size={20} />
    </button>
  );
}
