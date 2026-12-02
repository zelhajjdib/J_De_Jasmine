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

| Fichier | Rôle |
| --- | --- |
| `index.html` | Accueil |
| `carte.html` | La carte complète |
| `notre-histoire.html` | Notre histoire |
| `contact.html` | Adresse, horaires, plan, devis |
| `partials/head.html` | Balises communes du `<head>` (polices, favicon, CSS) |
| `partials/header.html` | En-tête commun |
| `partials/footer.html` | Pied de page commun |
| `src/style.css` | Styles (couleurs en haut du fichier, dans `:root`) |
| `src/main.js` | Lien actif du menu, menu mobile, année |
| `public/` | Fichiers copiés tels quels (favicon, photos) |

Les partials sont insérés au build par un petit plugin dans `vite.config.js`
via le commentaire `<!-- @include partials/xxx.html -->`.
Pour ajouter une page : créer le fichier `.html`, l'ajouter dans `rollupOptions.input`
de `vite.config.js`, puis dans `partials/header.html` et `partials/footer.html`.

Les contenus à confirmer sont marqués `À COMPLÉTER` / `À VÉRIFIER` dans le HTML.

## Photos

Photos provisoires (libres de droits, usage commercial autorisé, sans attribution obligatoire),
à remplacer par de vraies photos de la boutique dans `public/images/` en gardant les mêmes noms :

| Fichier | Source |
| --- | --- |
| `hero.jpg` | Unsplash — Syed F Hashemi (`bGAPRnJITpQ`) |
| `patisserie.jpg` | Pexels 8147948 |
| `sale.jpg` | Pexels 18884737 |
| `crepes.jpg` | Pexels 4725646 |
| `boissons.jpg` | Pexels 30906049 |
| `commandes.jpg` | Pexels 7426864 |
| `histoire.jpg` | Pexels 8289924 |
| `histoire-2.jpg` | Pexels 8290047 |
| `contact.jpg` | Pexels 30906051 |

## Déploiement

Chaque push sur `main` lance `.github/workflows/deploy.yml` : build puis déploiement sur GitHub Pages.
Le site utilise des chemins relatifs (`base: './'`), il peut donc être déplacé sur un autre hébergeur ou un nom de domaine sans modification.
