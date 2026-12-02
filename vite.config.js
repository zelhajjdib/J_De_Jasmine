import { defineConfig } from 'vite';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const root = import.meta.dirname;

// Insère les morceaux communs (en-tête, pied de page) dans chaque page :
// <!-- @include partials/header.html -->
function htmlIncludes() {
  return {
    name: 'html-includes',
    transformIndexHtml: {
      order: 'pre',
      handler: (html) =>
        html.replace(/<!--\s*@include\s+([\w./-]+)\s*-->/g, (_, file) =>
          readFileSync(resolve(root, file), 'utf-8')
        ),
    },
    // recharge le navigateur quand un partial change en dev
    handleHotUpdate({ file, server }) {
      if (file.includes('partials')) server.ws.send({ type: 'full-reload' });
    },
  };
}

export default defineConfig({
  // chemins relatifs : fonctionne sur GitHub Pages comme sur un nom de domaine
  base: './',
  plugins: [htmlIncludes()],
  build: {
    outDir: 'dist',
    rollupOptions: {
      input: {
        accueil: resolve(root, 'index.html'),
        carte: resolve(root, 'carte.html'),
        histoire: resolve(root, 'notre-histoire.html'),
        contact: resolve(root, 'contact.html'),
      },
    },
  },
});
