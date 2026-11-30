# Le Jardin de Jasmine — site vitrine

Traiteur · Pâtisserie fine orientale · Crêpes — rue Solférino, Compiègne.

## Développement

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # génère dist/
npm run preview  # prévisualise le build
```

## Structure

- `index.html` : tout le contenu du site (sections repérées par des commentaires `À COMPLÉTER` / `À VÉRIFIER`)
- `src/style.css` : styles ; les couleurs de l'enseigne sont dans `:root` en haut du fichier
- `src/main.js` : menu mobile et animations
- `public/` : fichiers copiés tels quels (favicon, futures photos)

## Déploiement

Chaque push sur `main` lance `.github/workflows/deploy.yml` : build puis déploiement sur GitHub Pages.
Le site utilise des chemins relatifs (`base: './'`), il peut donc être déplacé sur un autre hébergeur ou un nom de domaine sans modification.
