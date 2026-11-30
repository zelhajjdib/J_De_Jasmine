import { defineConfig } from 'vite';

// base './' : chemins relatifs -> fonctionne aussi bien sur GitHub Pages
// (https://<user>.github.io/<repo>/) que plus tard sur un nom de domaine.
export default defineConfig({
  base: './',
  build: {
    outDir: 'dist',
  },
});
