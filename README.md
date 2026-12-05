# MotionAI Website

Site commercial de MotionAI : vitrine (`/`) et maquette du portail de maintenance (`/portail`).
HTML, CSS et JavaScript statiques, sans dépendance.

```
npm start        # http://localhost:4174
```

- `public/index.html`, `public/js/site.js` : vitrine et formulaire de demande d'audit. L'envoi est simulé : il n'y a pas encore de backend (voir le `TODO` dans `site.js`).
- `public/portail.html`, `public/js/portail.js` : portail de démo. Données fictives, actions simulées dans le navigateur.

## Tests

Le site est testé par MotionAI lui-même, comme application `motionai-website` :
- spec : `../MotionAI/doc/specs/site-motionai.md` ;
- scénarios : `../MotionAI/feature/motionai-website/` ;
- steps et Page Objects : `../MotionAI/component/motionai-website/`.

```
cd ../MotionAI
npx bddgen && npx playwright test --project=motionai-website
```

Les tests reposent sur les libellés visibles et les rôles ARIA (`role="alert"` pour les erreurs, `role="status"` pour les confirmations). Un libellé modifié ici doit l'être aussi dans `component/motionai-website/constant.ts`.
