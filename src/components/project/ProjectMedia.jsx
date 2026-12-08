import { ImagePlaceholder } from '../ui/ImagePlaceholder.jsx';

// Immagine principale del progetto (la stessa per card e approfondimento).
// Se l'immagine non c'è ancora, mostra il riquadro segnaposto indicato nei dati.
export function ProjectMedia({ project, alt }) {
  if (project.image) return <img src={project.image} alt={alt} loading="lazy" />;
  const ph = project.imagePlaceholder ?? {};
  return <ImagePlaceholder label={ph.label ?? project.imageAlt} icon={ph.icon ?? 'image'} />;
}
