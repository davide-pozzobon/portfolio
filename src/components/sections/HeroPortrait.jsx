import { useEffect, useRef, useState } from 'react';
import { useContent } from '../../hooks/useLanguage.jsx';
import { useReducedMotion, prefersSaveData } from '../../hooks/useReducedMotion.js';
import styles from './HeroPortrait.module.css';

const blockMenu = (e) => e.preventDefault();

// Ritratto della Hero: video muto in loop, volutamente non interattivo (nessun controllo né modo di fermarlo).
// La foto (primo fotogramma) sta sopra il video e sparisce solo quando il video sta davvero andando:
// se non può partire (errore, risparmio energetico su iPhone) resta la foto, senza icone di riproduzione.
// Con movimento ridotto o risparmio dati il video non viene nemmeno caricato.
export function HeroPortrait() {
  const { site } = useContent('site');
  const { portrait } = site;
  const reducedMotion = useReducedMotion();
  const showVideo = Boolean(portrait.video) && !reducedMotion && !prefersSaveData();
  const [playing, setPlaying] = useState(false);

  return (
    <figure className={styles.frame} onContextMenu={blockMenu}>
      {showVideo && <PortraitVideo src={portrait.video} onPlayingChange={setPlaying} />}
      {/* Il testo alternativo sta sempre sulla foto, anche quando è coperta dal video */}
      <img
        className={`${styles.media} ${styles.photo} ${showVideo && playing ? styles.photoHidden : ''}`}
        src={portrait.image}
        alt={portrait.alt}
        draggable={false}
      />
    </figure>
  );
}

function PortraitVideo({ src, onPlayingChange }) {
  const ref = useRef(null);

  useEffect(() => {
    const video = ref.current;
    // I browser fanno partire da soli solo i video muti; React non scrive "muted" nell'HTML
    video.defaultMuted = true;
    video.muted = true;
    const play = () => {
      if (!document.hidden) video.play().catch(() => onPlayingChange(false));
    };
    const onPlaying = () => onPlayingChange(true);
    const onStop = () => onPlayingChange(false);

    video.addEventListener('playing', onPlaying);
    video.addEventListener('pause', onStop);
    video.addEventListener('error', onStop);
    // Se il browser lo ha fermato in una scheda nascosta, riparte al ritorno
    document.addEventListener('visibilitychange', play);
    play();
    return () => {
      video.removeEventListener('playing', onPlaying);
      video.removeEventListener('pause', onStop);
      video.removeEventListener('error', onStop);
      document.removeEventListener('visibilitychange', play);
      onPlayingChange(false);
    };
  }, [src, onPlayingChange]);

  return (
    <video
      ref={ref}
      className={styles.media}
      src={src}
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      disablePictureInPicture
      disableRemotePlayback
      tabIndex={-1}
      aria-hidden="true"
    />
  );
}
