import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Il sito è pubblicato in un sottopercorso (davide-pozzobon.github.io/portfolio/),
// quindi tutti i percorsi di immagini, stili e script devono partire da /portfolio/.
export default defineConfig({
  base: '/portfolio/',
  plugins: [react()],
});
