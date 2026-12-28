import { MotionConfig } from 'motion/react';
import { LanguageProvider } from './hooks/useLanguage.jsx';
import { ProjectRouteProvider } from './hooks/useProjectRoute.jsx';
import { projectIds } from './lib/projectIndex.js';
import { Header } from './components/sections/Header.jsx';
import { Hero } from './components/sections/Hero.jsx';
import { About } from './components/sections/About.jsx';
import { Projects } from './components/sections/Projects.jsx';
import { Skills } from './components/sections/Skills.jsx';
import { Tools } from './components/sections/Tools.jsx';
import { AiLab } from './components/sections/AiLab.jsx';
import { Method } from './components/sections/Method.jsx';
import { Contact } from './components/sections/Contact.jsx';
import { Footer } from './components/sections/Footer.jsx';
import { BackToTop } from './components/ui/BackToTop.jsx';
import styles from './App.module.css';

// Struttura della pagina: le sezioni nell'ordine approvato (requisiti §2.1).
// LanguageProvider: lingua attiva (IT/EN) per tutti i testi, vedi hooks/useLanguage.jsx.
// MotionConfig reducedMotion="user": con "movimento ridotto" le animazioni di movimento si disattivano.
export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <LanguageProvider>
        <ProjectRouteProvider knownIds={projectIds}>
          <div className={styles.page}>
            <Header />
            <main>
              <Hero />
              <About />
              <Projects />
              <Skills />
              <Tools />
              <AiLab />
              <Method />
              <Contact />
            </main>
            <Footer />
          </div>
          <BackToTop />
        </ProjectRouteProvider>
      </LanguageProvider>
    </MotionConfig>
  );
}
