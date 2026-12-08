import { MotionConfig } from 'motion/react';
import { ProjectRouteProvider } from './hooks/useProjectRoute.jsx';
import { projectIds } from './lib/projectIndex.js';
import { Header } from './components/sections/Header.jsx';
import { Hero } from './components/sections/Hero.jsx';
import { About } from './components/sections/About.jsx';
import { Projects } from './components/sections/Projects.jsx';
import { Skills } from './components/sections/Skills.jsx';
import styles from './App.module.css';

// Struttura della pagina: le sezioni vengono aggiunte qui, nell'ordine approvato (requisiti §2.1).
// MotionConfig reducedMotion="user": con "movimento ridotto" le animazioni di movimento si disattivano.
export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ProjectRouteProvider knownIds={projectIds}>
        <div className={styles.page}>
          <Header />
          <main>
            <Hero />
            <About />
            <Projects />
            <Skills />
          </main>
        </div>
      </ProjectRouteProvider>
    </MotionConfig>
  );
}
