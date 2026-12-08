import { Header } from './components/sections/Header.jsx';
import { Hero } from './components/sections/Hero.jsx';
import { About } from './components/sections/About.jsx';
import styles from './App.module.css';

// Struttura della pagina: le sezioni vengono aggiunte qui, nell'ordine approvato (requisiti §2.1).
export default function App() {
  return (
    <div className={styles.page}>
      <Header />
      <main>
        <Hero />
        <About />
      </main>
    </div>
  );
}
