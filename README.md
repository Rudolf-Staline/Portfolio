# Rudolf Hounlete — Portfolio

Portfolio multipage français/anglais : 35 études de cas et huit pages de navigation par langue, soit 86 pages statiques, plus une 404. React, TypeScript strict et Vite. Préparé pour Vercel, **non déployé par la refonte**.

## Démarrer

Node >= 22.12 (validation locale sous Node 24).

```bash
npm ci
npm run dev
```

```bash
npm run build
npm run test:static
npm run preview -- --host 127.0.0.1 --port 4173
# Dans un autre terminal :
npm run test:browser
npm run test:runtime
```

Les tests navigateur utilisent Chrome système par défaut (`/usr/bin/google-chrome`). Pour un navigateur Playwright installé :

```bash
npx playwright install chromium
export CHROME_PATH="$(node --input-type=module -e 'import {chromium} from "@playwright/test"; console.log(chromium.executablePath())')"
npm run test:browser
```

Captures : `BASE_URL=http://127.0.0.1:4173 npm run screenshots`. Six largeurs : 320, 390, 768, 1024, 1440 et 1920 px.

## Modifier le contenu

- `src/data/entries.json` : catalogue canonique bilingue. Ajouter une entrée avec ID stable, domaine, nature, état, sources, contenu FR/EN, rôle et choix technique. Les pages, la recherche et le sitemap sont générés sans autre déclaration de route.
- `src/data/catalogue.ts` : types, vocabulaires, sélection d'accueil et résultats structurés. Le contrôle statique exige une source, une contribution et des limites dans chaque langue.
- `src/data/cvs.ts` : registre extensible des versions de CV et de leurs formats. Aucun lien fictif.
- `src/data/architecture.ts` : trois schémas bilingues. Le build produit les SVG et le composant produit leur version HTML accessible.
- `src/routes.ts` : routes, slugs historiques, métadonnées et correspondances de langue.
- `src/App.tsx` : composants de page et rédaction institutionnelle (parcours/contact). Les CV existants sont conservés ; ajouter une version seulement après inspection de son contenu et de son droit de diffusion.
- `src/atelier.css` : système de design, responsive, impression et réduction du mouvement.
- `scripts/prerender.mjs` : génération statique, médias responsives, métadonnées, sitemap, robots et suppression des anciens médias inutilisés du livrable.

Les anciens fichiers de contenu/CSS et visuels restent dans Git comme archives. Ils ne sont plus les sources du catalogue : **ne pas modifier `projects.ts`, `english.ts`, `pitches.ts` ou `work.ts` pour mettre à jour une fiche**. `work.ts` fournit encore un type uniquement. Les anciens assets générés et les anciennes pages de démonstration ne sont pas copiés dans le livrable final.

## Règles éditoriales

Une source accessible ne suffit pas à établir une performance. Distinguer résultat documenté, résultat reproduit, score local, validation croisée, holdout et classement. Les classements du brief sont déclaratifs faute de preuve nominative. Les contributions collectives et limites cliniques/méthodologiques restent explicites. Ne jamais ajouter d'audio de compétition, de données client, de secret ou de matériau de dépôt privé sans autorisation.

Le dossier maître a été consulté après son ajout à la racine du dépôt. Le fichier source est réservé au travail interne. Ondine et les matériaux industriels de fabrication additive ne sont pas publiés. Les sujets non confirmés restent dans le registre, pas dans des études fictives.

## Livrables et vérifications

- [Inventaire consolidé](docs/refonte/inventaire.md)
- [Audit scientifique public](docs/audit-public-science.md)
- [Audit local](docs/refonte/audit-local.md)
- [Registre des informations manquantes](docs/refonte/registre-verification.md)
- [Conception et références](docs/refonte/conception.md)
- [Système de design](docs/refonte/design-system.md)
- [Rapport de validation](docs/refonte/validation.md)
- `screenshots/final/` : captures du livrable final.

## Conservation et déploiement

Ancien état : commit `575c930`, branche `archive/pre-refonte-2026-11-29`. Nouvelle version : `portfolio-redesign`. `.gitignore` modifié par l'utilisateur avant la mission a été conservé. Pour consulter l'ancien site sans altérer la refonte : `git worktree add ../Portfolio-ancien archive/pre-refonte-2026-11-29`.

Vercel : configuration existante conservée, build `npm run build`, sortie `dist`, URLs avec slash final. Aucun serveur applicatif requis. Les pages de contenu sont lisibles sans JavaScript ; recherche, filtres, copie et démonstration sont des améliorations interactives. Les anciens fragments de navigation et `#projet/<id>` redirigent avec JavaScript ; les anciennes URLs d'études sont conservées.

Avant publication : relire le registre, vérifier le domaine canonique et obtenir l'autorisation de Rudolf. La CI vérifie le build et les tests ; elle ne déploie rien.
