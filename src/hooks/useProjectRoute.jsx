import { createContext, useCallback, useContext, useEffect, useState } from 'react';

// Gestisce il link diretto dei progetti: …/portfolio/#id-progetto
// - aprendo un progetto l'indirizzo diventa #id; chiudendolo torna normale;
// - il tasto "Indietro" del browser chiude il progetto aperto;
// - un link a un progetto inesistente apre la homepage normale e ripulisce l'indirizzo.

const ProjectRouteContext = createContext(null);

function readHash(knownIds) {
  let raw = window.location.hash.slice(1);
  try {
    raw = decodeURIComponent(raw);
  } catch {
    return null;
  }
  return knownIds.has(raw) ? raw : null;
}

function cleanUrl() {
  return `${window.location.pathname}${window.location.search}`;
}

export function ProjectRouteProvider({ knownIds, children }) {
  const [activeId, setActiveId] = useState(() => readHash(knownIds));

  useEffect(() => {
    if (window.location.hash && !readHash(knownIds)) {
      window.history.replaceState(window.history.state, '', cleanUrl());
    }
    const sync = () => setActiveId(readHash(knownIds));
    window.addEventListener('popstate', sync);
    window.addEventListener('hashchange', sync);
    return () => {
      window.removeEventListener('popstate', sync);
      window.removeEventListener('hashchange', sync);
    };
  }, [knownIds]);

  const open = useCallback((id) => {
    const url = `${cleanUrl()}#${encodeURIComponent(id)}`;
    const state = { projectId: id, pushedBySite: true };
    // Se un progetto è già aperto lo sostituisce, così "Indietro" chiude e non riapre il precedente.
    if (window.history.state?.pushedBySite) window.history.replaceState(state, '', url);
    else window.history.pushState(state, '', url);
    setActiveId(id);
  }, []);

  const close = useCallback(() => {
    if (window.history.state?.pushedBySite) {
      window.history.back(); // l'evento popstate chiude il progetto
    } else {
      window.history.replaceState(null, '', cleanUrl()); // arrivati da link diretto
      setActiveId(null);
    }
  }, []);

  return <ProjectRouteContext.Provider value={{ activeId, open, close }}>{children}</ProjectRouteContext.Provider>;
}

export function useProjectRoute() {
  return useContext(ProjectRouteContext);
}
