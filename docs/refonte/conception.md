# Direction et architecture — 29 novembre 2026

## Audit de départ
Commit conservé : 575c930, branche archive/pre-refonte-2026-11-29. Travail sur portfolio-redesign. Modification utilisateur .gitignore conservée. L'ancien portfolio comporte 14 études bilingues, rendu statique React/Vite, de nombreuses feuilles CSS superposées et des images générées. Les textes sont réutilisables après vérification, le moteur statique aussi ; l'interface et les règles de contenu sont remplacées.

Le dossier maître, absent de la première passe, a été consulté après son ajout au dépôt. CV DOCX public lu directement (XML OOXML). Attention : ancien domaine Sites dans le CV, pile Framatex divergente entre CV et code. Dates MPSI/PCSI non établies. Les classements sont déclarés par l'auteur et son CV ; une page de compétition ne suffit pas à prouver son rang.

## Références réellement consultées
- https://dribbble.com/shots/16740538-Miranda-Paper-Portfolio : composition éditoriale, identité typographique, palette papier. Ne pas reprendre son journal historique ni ses animations.
- https://www.siteinspire.com/websites/category/editorial : diversité des compositions, index séparés du récit d'accueil.
- https://www.cs.cmu.edu/~kmcrane/ : relation explicite entre résultats, publications, code et supports ; ne pas adopter son statut de chercheur publié.
- Behance : Architectural Portfolio: Print Edition et Architect portfolio | Editorial design repérés via recherche ; pages directes bloquées 403, analyse limitée aux aperçus indexés.
- Awwwards : Miranda et Stefan Vitasovic recherchés, pages directes en timeout. Ne pas présenter ces consultations comme une inspection visuelle complète.

## Trois directions étudiées
1. Atlas scientifique : fond clair froid, index compact, figures grandes. Très navigable, mais risque d'impersonnalité et de proximité avec une documentation.
2. Atelier photographique : grands portraits et photographies, compositions immersives. Identité forte mais trop peu de médias authentiques pour la soutenir sans répétitions.
3. Cahier d'ingénieur contemporain (retenu) : papier ivoire, encre forêt, accent vermillon, titres Newsreader et texte Manrope. Grands titres sobres, portrait réel, folios, filets rares, travaux présentés tantôt comme articles tantôt comme index. Concilie diversité scientifique, catalogue étendu et profondeur de lecture.

Le motif identitaire est typographique : une parenthèse rouge et des numéros d'édition, pas un graphe inventé. Les graphiques proviennent de résultats vérifiés ou portent explicitement la mention démonstration pédagogique. Aucun visuel généré dans le nouveau parcours.

## Choix technique
Conserver React 18, TypeScript strict et Vite avec génération HTML statique existante. Astro offrirait moins de JS, mais imposerait une migration du rendu et des composants sans bénéfice suffisant ici. Next ajouterait des conventions serveur inutiles pour ce site statique. Un unique catalogue typé alimente accueil, recherche, filtres, pages, compétences et métadonnées. CSS dédié remplace les couches historiques dans le bundle.

## Architecture de l'information
Deux langues, URLs stables et huit entrées : accueil, projets, recherche, parcours, compétences, distinctions, CV, contact. Une page par projet documenté. Les dépôts vides/forks/exercices et sujets non confirmés restent dans l'inventaire interne. Catalogue : recherche normalisée, domaines, nature, état ; index lisible sans JavaScript. Accueil : identité, sélection transdisciplinaire, démarche, accès au catalogue.

Modèle : identifiant stable, titres et contenu FR/EN, domaine, nature, état, période documentée, technologies, contribution, méthode, résultats typés (local/CV/holdout/compétition), limites, sources et niveau de vérification, médias avec provenance. Les identifiants techniques ne changent pas avec les traductions.

## Parcours
Recruteur : accueil → réalisation → contribution et preuves → CV/contact.
Pair technique : catalogue → domaine/recherche → méthode/résultats/code.
Lecteur scientifique : recherche → étude expérimentale → hypothèses, limites, ressources.
