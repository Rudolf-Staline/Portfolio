# Rapport de validation — 29 novembre 2026

## Périmètre livré

35 études en français et en anglais, huit pages de navigation par langue (accueil, catalogue, recherche, parcours, compétences, distinctions, CV, contact), 86 pages HTML statiques et une 404. Ancien état conservé dans la branche archive/pre-refonte-2026-11-29, refonte sur portfolio-redesign. Aucun push ni déploiement de production.

## Contrôles exécutés

- Compilation production Vite client + SSR + prérendu ; typage strict TypeScript (`tsc -b`, `npm run lint`).
- Vérification statique des 86 pages : h1 unique, langue, canonical, correspondances FR/EN, présence de contenu avant JavaScript, liens internes et assets, sitemap, 404 noindex, signature PDF et intégrité minimale du catalogue (source, contribution, limites, deux langues).
- Suite Playwright : recherche avec normalisation des accents, combinaison des trois filtres, état vide/réinitialisation, changement de langue sur une étude, menu clavier mobile, console, curseurs KdV, PDF/DOCX, catalogue sans JavaScript, anciens fragments, six largeurs, réduction du mouvement et texte à 200 %.
- Axe : règles WCAG 2 A/AA, 2.1 AA et 2.2 AA sur onze pages représentatives. Résultats détaillés dans le rapport Playwright local, règles appliquées visibles dans tests/portfolio.spec.ts.
- Parcours direct des 86 URLs dans Chrome, console et erreurs d'exécution ; page 404 consultée séparément. Résultat machine : runtime.json.
- 43 liens externes de sources : HTTP GET, 43 réponses réussies au moment du contrôle. Ce contrôle confirme l'accessibilité, pas l'exactitude scientifique de leur contenu. Détails : external-links.json.
- Audit npm : zéro vulnérabilité signalée au relevé final (npm-audit.json). Vite et plugin React actualisés pour résoudre les vulnérabilités de l'ancienne base.
- Recherche de signatures courantes de secrets dans src et dist : zéro résultat. C'est un contrôle par motifs, pas un audit de sécurité exhaustif. Aucun dépôt privé, audio de compétition, base patient ou dossier industriel copié dans public/.

## Inspections visuelles et corrections

Captures Chrome réelles aux largeurs 320, 390, 768, 1024, 1440 et 1920 px, pour accueil, catalogue, RiskSim, Financial Stress, Horizon Planner, recherche et parcours ; menu ouvert à 390 px. Scripts et captures livrés.

1. Première inspection : accueil trop petit sur certaines légendes et capture RiskSim difficile à consulter sur mobile. Correction : légendes/technologies plus grandes, capture ouvrable en taille originale, suppression de l'imbrication de liens.
2. Deuxième inspection : répétition des phrases dans les petites études, contraste des légendes proche du seuil AA, graphique pédagogique insuffisamment repéré. Correction : suppression des répétitions exactes, gris secondaire assombri, valeurs d'axes, sommaire et schémas plus lisibles, libellés de filtres explicites. Les résumés de compétition ont été purgés des rangs non qualifiés.
3. Finition : images responsives, préchargement des fontes utiles, noms accessibles, versions de CV pilotées par les données. Une capture finale lancée pendant une reconstruction a rencontré une réponse HTTP transitoire ; la série a été relancée après la fin du build.

Fichiers de cycle conservés ; la série final est celle du livrable. Les mesures de débordement sont automatiques ; la lecture visuelle a porté sur les compositions, la hiérarchie, les menus et les études représentatives, pas sur chaque pixel de chaque URL.

## Limites explicites

- Aucun test manuel avec lecteur d'écran matériel, Safari/iOS ou Firefox. Les tests Chrome et axe ne constituent pas une certification WCAG.
- Aucun Core Web Vital de terrain : Lighthouse est une mesure locale simulée, variable selon la machine et la charge. INP réel non mesuré.
- Pas d'exécution de tous les logiciels du portfolio, pas de reproduction des entraînements ML. Le site distingue preuves documentaires et résultats reproduits.
- Dossier maître consulté lors d’une passe complémentaire. Profils et rangs nominativement non établis ; périmètre privé exclu ; CV historique conservé. Voir registre-verification.md.
- Préparation Vercel vérifiée par production statique locale ; comportement du domaine public après déploiement non testé puisque la production n'a pas été modifiée.

## Mesure de l’accueil mobile

Lighthouse local a mesuré 97/100 en performance et 100/100 en accessibilité, bonnes pratiques et SEO sur la version précédant la dernière correction de texte. LCP à 2,7 s, CLS à 0 et TBT à 10 ms. Voir lighthouse-mobile-final.json pour les conditions et résultats bruts.

La revue de la capture anglaise GeoAI a révélé un texte de contexte hérité du français. La comparaison des champs FR/EN a identifié cinq fiches concernées. Les cinq contextes ont été traduits.
