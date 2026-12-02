# Portfolio — Textes des projets

Source : 07c6a0a70253b372e214216cd65cd01b8470c2da

## Autonomous AutoML [automl]

### title

Autonomous AutoML

### context

Projet individuel · Build Week

### period

2026

### summary

Passer d’un CSV à un modèle évalué et à un rapport, avec contrôle des fuites de données et reprise des expériences.

### problem

Un score peut être trop beau pour être vrai si une variable révèle la cible ou si le prétraitement voit les données de validation.

### method

Python, scikit-learn et Optuna ; SQLite pour le suivi des essais ; empreintes de fichiers et relecture des prédictions pour contrôler les exports.

### result

393 tests au jalon Build Week ; 451 tests déclarés dans le journal actuel. CLI, essais reprenables et rapport HTML.

### note

Tests documentés dans le dépôt, non réexécutés pendant la refonte. Le certificat généré par l’outil n’est pas une certification externe.

### role

Projet individuel : spécifications, pipeline tabulaire, suivi des essais et contrôles des exports, avec Codex comme assistant au développement.

### paragraphs

Autonomous AutoML est un outil en ligne de commande. Il prend un fichier CSV et une cible, entraîne des modèles de classification ou de régression, puis exporte le pipeline retenu, les prédictions et un rapport HTML autonome. Ce projet individuel a été réalisé pendant la Build Week.

L’outil vise des scores crédibles. Les prétraitements sont ajustés dans chaque fold, de sorte que les données de validation n’influencent jamais l’entraînement, et il signale les variables qui copient la cible, les identifiants suspects et les informations qui n’existent qu’après le résultat. Optuna explore les modèles dans un budget fixé.

Chaque essai, réussi ou non, est enregistré dans SQLite. Une expérience interrompue reprend où elle s’est arrêtée, et les fichiers exportés sont contrôlés par empreinte avant que les prédictions ne soient relues.

Le jalon Build Week documentait 393 tests et trois démonstrations. Le journal actuel en déclare 451. Ces nombres ne constituent pas une exécution de tests réalisée pendant cette refonte. Codex a servi d’assistant au développement à partir de mes spécifications.

### decision

Ajuster les prétraitements dans chaque fold et conserver aussi les essais qui échouent. La fiabilité de l’évaluation passe avant la course au score.

### stack

Python · scikit-learn · Optuna · SQLite · Pytest

### sources

- Implementation status — https://github.com/Rudolf-Staline/autonomous-automl/blob/main/IMPLEMENTATION_STATUS.md
- Fold evaluation — https://github.com/Rudolf-Staline/autonomous-automl/blob/main/src/autonomous_automl/evaluation/evaluator.py
- Codex collaboration — https://github.com/Rudolf-Staline/autonomous-automl/blob/main/docs/CODEX_COLLABORATION.md

---

## RiskSim [risksim]

### title

RiskSim

### context

Stage · CHOUBEL CONSULTING

### period

Juil. - août 2026

### summary

Transformer un registre de risques en scénarios de coûts que l’on peut comparer et expliquer.

### problem

Laisser l’utilisateur modifier ses hypothèses, relancer la simulation et comparer des scénarios, à partir d’un registre de risques Excel.

### method

Simulation Monte Carlo (Python, NumPy) avec corrélations entre risques, percentiles et analyse de sensibilité ; interface React et TypeScript reliée au moteur.

### result

Une application Windows qui fonctionne en local : import et export Excel, édition des hypothèses, simulation et comparaison de scénarios.

### note

Les captures montrent la version S5 sur un scénario de démonstration. L’outil a été vérifié sur des cas synthétiques ; aucun dossier client réel n’a été utilisé.

### role

Développement en binôme. J’ai pris en charge le registre Excel, les visualisations, l’analyse de sensibilité, l’interface et la distribution Windows. Daniel Awaga a porté le moteur de calcul.

### paragraphs

RiskSim est un outil de simulation des coûts de projet, développé en binôme avec Daniel Awaga pendant le stage au service informatique de CHOUBEL CONSULTING à Casablanca, du 15 juillet au 28 août 2026. Il sert à évaluer le risque de dépasser un budget, notamment dans des études de faisabilité immobilière. Un registre peut contenir des risques rares mais coûteux, des aléas fréquents et des risques qui évoluent ensemble : la réserve à prévoir dépend de leur combinaison.

À partir d’un registre Excel, le moteur Python simule de nombreux scénarios de coûts. L’utilisateur choisit les distributions, renseigne les corrélations entre risques, et obtient les percentiles P50, P80 et P90, la probabilité de dépasser le budget et le classement des risques qui pèsent le plus sur le résultat. Modifier une hypothèse et relancer le calcul montre tout de suite son effet.

Daniel a porté le moteur de calcul. Ma contribution couvre le registre Excel, les visualisations des résultats, l’analyse de sensibilité, l’interface, ainsi que la distribution Windows et la documentation de prise en main. J’ai proposé de remplacer le prototype Streamlit par une interface React et TypeScript ; le tuteur a retenu cette proposition.

Une règle de fonctionnement a compté : une matrice de corrélation invalide est refusée au lieu d’être corrigée en silence, pour que les hypothèses de l’utilisateur restent les siennes. Le périmètre porte sur les coûts ; la dimension des délais est reportée à une version suivante.

### decision

J’ai proposé le passage de Streamlit à React et TypeScript, retenu par le tuteur, pour faire évoluer l’interface autour du travail de l’utilisateur.

### stack

Python · NumPy · React · TypeScript · Monte Carlo

### sources

- CV · Rudolf Hounlete

---

## Dossier Jaune [dossier-jaune]

### title

Dossier Jaune

### context

Projet d’innovation · Centrale Casablanca

### period

2026

### summary

Donner aux équipes textiles et à leurs clients un espace commun pour suivre les pièces d’une commande.

### problem

Les pièces d’une commande textile circulent entre équipes et clients, avec des accès et des versions à maîtriser.

### method

Le code sépare accès, versions, recherche et circuits de validation. La recherche utilise FTS5 sous SQLite et tsvector/GIN sous PostgreSQL ; les droits sont appliqués avant restitution.

### result

Un prototype avec dossiers par commande, espace client, droits par sous-dossier et annotations PDF versionnées.

### note

Prototype d’innovation en cours. La recette métier est préparée, mais aucune validation par les collaborateurs n’est attestée dans le protocole public ; aucun gain industriel mesuré.

### role

Développement de la plateforme dans le cadre du projet d’innovation, traduction des besoins en parcours et évolution de l’ergonomie au fil des retours.

### paragraphs

Dans une commande textile, les documents circulent entre plusieurs intervenants. Le projet Dossier Jaune rassemble les pièces d’une commande dans un dossier commun, organisé en sous-dossiers métier.

Le prototype prévoit un espace interne et un espace client. Chaque utilisateur accède aux documents selon ses droits. Un lecteur PDF permet d’annoter un fichier et de sauvegarder une nouvelle version.

Je développe la plateforme et fais évoluer son ergonomie au fil des échanges du projet d’innovation. Le périmètre continue de s’affiner avec les retours du terrain.

### decision

Un dossier par commande, une création progressive et des droits par sous-dossier : l’organisation de l’outil suit celle du travail.

### stack

Python · FastAPI · PostgreSQL · JavaScript

### sources

- VERSION_0.20.md — https://github.com/Rudolf-Staline/Framatex/blob/c727a5aaadccde6946ec910362fb11ed59367c9f/VERSION_0.20.md
- document_search.py — https://github.com/Rudolf-Staline/Framatex/blob/c727a5aaadccde6946ec910362fb11ed59367c9f/app/document_search.py
- RECETTE_PILOTE.md — https://github.com/Rudolf-Staline/Framatex/blob/c727a5aaadccde6946ec910362fb11ed59367c9f/RECETTE_PILOTE.md

---

## WAXAL ASR [waxal]

### title

WAXAL ASR

### context

Google WAXAL ASR Challenge

### period

2026

### summary

Comparer et assembler des systèmes de reconnaissance vocale pour trois langues africaines.

### problem

Séparer les locuteurs entre entraînement et validation, et distinguer une erreur de reconnaissance d’un échec technique ou d’une sortie vide.

### method

Le rapport consolidé distingue socle CTC, architecture modulaire de post-correction et routage par langue.

### result

Le rapport local décrit un assemblage Sunbird/MMS par langue. Bronze déclaré par l’auteur ; aucun score présenté comme revérifié ici.

### note

Le dépôt public waxal concerne une autre variante wolof. La concordance acoustique de la variante modulaire n’a pas atteint une validation complète.

### role

Préparation audio, chaîne d’entraînement CTC et évaluation des erreurs par langue ; audit des prédictions historiques.

### paragraphs

J’ai préparé les enregistrements en lingala, luganda et shona et construit une chaîne d’entraînement CTC avec évaluation WER/CER par langue.

La validation sépare les locuteurs afin d’évaluer des voix inédites. L’audit de 4 253 prédictions historiques distingue erreurs de transcription, sorties vides et échecs techniques.

L’architecture exploratoire de correction linguistique et contrôle acoustique a ensuite été simplifiée vers un routage Sunbird/MMS par langue, documenté dans le rapport consolidé.

### decision

Séparer les locuteurs entre entraînement et validation pour évaluer la reconnaissance sur des voix inconnues.

### stack

Python · PyTorch · CTC · MMS · Traitement audio

### sources

- Rapport technique consolidé WAXAL · juillet–août 2026

---

## WAXAL · Architecture modulaire [waxal-modular]

### title

WAXAL · Architecture modulaire

### context

Étude expérimentale · documentation locale

### summary

Étudier une post-correction linguistique contrôlée par le signal audio.

### method

Séparer transcription native, correction linguistique et vérification de concordance acoustique, avant transcription finale.

### result

Le rapport consolidé décrit une architecture implémentée et testée par composants, puis une simplification vers un routage par langue.

### note

La validation complète de la concordance acoustique n’a pas été atteinte. Ne pas attribuer le résultat de compétition à cette architecture exploratoire.

### role

Travail exploratoire documenté dans les fichiers du projet ; périmètre décrit ci-dessous.

### paragraphs

Étudier une post-correction linguistique contrôlée par le signal audio.

Séparer transcription native, correction linguistique et vérification de concordance acoustique, avant transcription finale.

Le rapport consolidé décrit une architecture implémentée et testée par composants, puis une simplification vers un routage par langue.

### decision

Séparer transcription native, correction linguistique et vérification de concordance acoustique, avant transcription finale.

### stack

Python · ASR · CTC

### sources

- Rapport technique consolidé WAXAL · phase B

---

## Analyse Forex [03]

### title

Analyse Forex

### context

Projet personnel

### period

2026

### summary

Construire un backtest chronologique et établir, hors échantillon, que les coûts absorbent le signal testé.

### problem

Séparer données, signaux et évaluation, et garder une chronologie sans information future.

### method

Python, Pandas, Streamlit et SQLite ; données, signaux et backtests séparés ; validation walk-forward fixée à l’avance.

### result

Une campagne enregistrée de 10 817 trades hors échantillon donne une espérance nette de −0,0371 R. Le coût moyen (0,0414 R) absorbe le signal brut (0,0043 R).

### note

Un rapport antérieur reste non concluant sur 677 trades. Ces campagnes sont distinctes. Le rejet d’une stratégie n’implique pas l’arrêt du logiciel.

### role

Développement de l’application Python, des modules de signaux et de backtesting, et d’un protocole de validation fixé à l’avance.

### paragraphs

Un signal de trading doit être évalué avec les informations réellement disponibles au moment de la décision. Le scanner sépare données, signaux, backtests et suivi des sessions.

La confirmation des pivots a été corrigée pour éviter de placer un signal avant sa date de connaissance. Le README signale que les résultats antérieurs étaient surévalués.

La décomposition enregistrée sur six paires donne une espérance nette négative. L’intervalle conservateur groupé [−0,0739 ; −0,0101] R reste sous zéro. Cette campagne montre pourquoi les coûts doivent entrer dans la conclusion.

Le rapport narratif et le fichier numérique concernent des campagnes différentes. Les rapprocher de leurs versions et données reste nécessaire ; le dépôt conserve aussi des outils de supervision paper/demo.

### decision

N’utiliser un signal qu’après sa confirmation et inclure les coûts de transaction dans le verdict.

### stack

Python · Pandas · Backtesting · Architecture logicielle

### sources

- Recorded decomposition — https://github.com/Rudolf-Staline/forex-supervised-scanner/blob/main/apps/forex-scanner/reports/real/edge_decomposition.json
- Validation report — https://github.com/Rudolf-Staline/forex-supervised-scanner/blob/main/apps/forex-scanner/docs/edge_validation_report.md

---

## BioHub Cell Tracker [biohub]

### title

BioHub Cell Tracker

### context

Kaggle · Suivi cellulaire

### period

Baseline V0

### summary

Relier des cellules dans des volumes 3D successifs, y compris lorsqu’elles se divisent.

### method

Détecteur Laplacien de Gauss à sigma configuré ; association hongroise en unités physiques et hypothèses de division.

### result

Une chaîne reproductible de lecture Zarr, détection, association temporelle et export de soumission audité.

### note

Baseline V0 sans précision biologique ni classement établis. Les tests historiques ne sont pas réexécutés ici.

### role

Construction de la baseline : lecture Zarr, détection multi-échelle, association temporelle et export audité.

### paragraphs

Relier des cellules dans des volumes 3D successifs, y compris lorsqu’elles se divisent.

Détecteur Laplacien de Gauss à sigma configuré ; association hongroise en unités physiques et hypothèses de division.

Une chaîne reproductible de lecture Zarr, détection, association temporelle et export de soumission audité.

### decision

Effectuer les associations en unités physiques et contrôler les invariants du graphe avant l’export.

### stack

Python · NumPy · SciPy · Zarr · pandas

### sources

- Detection — https://github.com/Rudolf-Staline/biohub-cell-tracker/blob/main/src/biohub_tracker/detection.py
- Tracking — https://github.com/Rudolf-Staline/biohub-cell-tracker/blob/main/src/biohub_tracker/tracking.py

---

## GeoAI Aquaculture [geoai]

### title

GeoAI Aquaculture

### context

GeoAI Aquaculture Pond Identification Challenge

### period

2026

### summary

Identifier des bassins aquacoles à partir de séries satellitaires incomplètes.

### problem

Douze mois d’observations à l’entraînement, mais seulement quatre à six mois radar consécutifs au test, avec des lacunes optiques en plus.

### method

1 821 observations, séparation avant fenêtrage, 5 plis × 3 répétitions ; LightGBM à 688 variables et GRU de 26 329 paramètres.

### result

Mélange LightGBM/GRU 50/50 : F1 OOF 0,981493 et AUC OOF 0,997225 documentés. Bronze déclaré par l’auteur.

### note

Les scores OOF sont locaux. La livraison finale est documentée, mais son lien avec la soumission médaillée reste à établir.

### role

Préparation des séries Sentinel, protocole de validation et comparaison de modèles de gradient boosting avec un GRU compact.

### paragraphs

Les observations originales sont réparties entre les plis avant la génération des fenêtres. Cette décision évite qu’une même série, vue sous deux fenêtres différentes, se retrouve à la fois dans l’entraînement et dans la validation.

La livraison documentée retient un mélange à parts égales entre LightGBM et un GRU masqué. Le mélange 45/55 a une moyenne légèrement supérieure, mais le choix 50/50 suit une règle de robustesse et de simplicité ; il ne s’agit pas seulement de prendre le maximum observé.

La calibration a été étudiée puis écartée : elle améliore certains indicateurs probabilistes tout en dégradant les critères retenus. La préparation finale décrit 14 568 vues, 344 itérations LightGBM et 20 époques GRU. Ce journal de livraison ne prouve pas à lui seul quel fichier a été soumis au classement.

### decision

Reproduire les mois manquants dans la validation pour mesurer les modèles dans des conditions proches de celles du test.

### stack

Python · LightGBM · PyTorch · GRU · Sentinel-1 / 2

### sources

- Final delivery — https://github.com/Rudolf-Staline/GeoAi/blob/main/docs/FINAL_DELIVERY.md
- Fold construction — https://github.com/Rudolf-Staline/GeoAi/blob/main/src/geoai_aquaculture/validation/folds.py

---

## PediAppend [01]

### title

PediAppend

### context

Coding Week · Centrale Casablanca

### period

2026

### summary

Associer classification et explications SHAP dans un prototype académique consacré à l’appendicite pédiatrique.

### problem

Préparer les données, comparer des classifieurs en privilégiant le rappel, et expliquer la contribution de chaque variable.

### method

Préparation des données, comparaison de quatre classifieurs (SVM, Random Forest, LightGBM, CatBoost), explications SHAP, interface Flask.

### result

Un prototype web qui associe prédiction et explications, avec tests automatisés et graphiques d’évaluation.

### note

Prototype académique sans validation clinique. Le nettoyage apprend certaines transformations avant le split : le protocole doit être repris dans chaque partition avant de conclure sur la généralisation.

### role

Participation au projet collectif de Coding Week. Le dépôt documente préparation, modèles, explications et interface ; la répartition individuelle détaillée reste à préciser.

### paragraphs

PediAppend est un projet de la Coding Week de Centrale Casablanca. À partir du jeu de données de Regensburg (782 patients et 53 variables brutes issues d’observations cliniques, biologiques et échographiques), il prédit une appendicite pédiatrique et explique ses prédictions.

Le projet couvre la préparation des données et la comparaison de quatre familles de classifieurs : SVM, Random Forest, LightGBM et CatBoost. Le rappel est l’indicateur suivi de près : dans ce contexte, manquer un cas n’a pas le même poids que signaler un cas à tort.

Les analyses SHAP montrent quelles variables pèsent dans le modèle, notamment les observations échographiques, le diamètre de l’appendice et les marqueurs biologiques.

Le prototype Flask permet de saisir les observations d’un patient et d’afficher la prédiction avec ses explications. Le dépôt contient le code, les tests automatisés et les graphiques d’évaluation. Il s’agit d’un projet académique : aucune validation clinique n’a été menée et l’outil n’est pas destiné aux soins.

### decision

Accorder une attention particulière au rappel, puis rendre visibles les variables qui pèsent sur la prédiction.

### stack

Python · scikit-learn · SHAP · Flask · Pytest

### sources

- Pipeline — https://github.com/Rudolf-Staline/Coding-week-project/blob/main/src/run.py
- Preprocessing — https://github.com/Rudolf-Staline/Coding-week-project/blob/main/src/data_processing.py

---

## Stress financier [financial-stress]

### title

Stress financier

### context

Financial Stress Prediction Challenge

### period

2026

### summary

Représenter six mois de transactions pour prédire le stress financier.

### problem

Représenter l’évolution mensuelle des transactions sans perdre l’information que les totaux écrasent.

### method

Comparer des représentations mensuelles et leurs ablations sur un même protocole, en séparant validation croisée et jeu de validation.

### result

EXP005 : ROC AUC 0,88514 ± 0,00757 en validation croisée ; 0,88271 sur le jeu séparé. Le rang privé 5e/262 est déclaré par l’auteur.

### note

Métriques enregistrées, non reproduites lors de cet audit. Le classement privé n’a pas été vérifié nominativement.

### role

Construction de variables mensuelles et d’agrégats, comparaison des expériences, sélection de variables et réglage de LightGBM avec Optuna.

### paragraphs

Deux historiques peuvent avoir le même total et des trajectoires mensuelles opposées. L’expérience EXP005 construit 257 variables à partir de 182 variables originales, notamment des représentations mensuelles et des tendances.

Un jeu de validation est séparé avant la validation croisée stratifiée à cinq plis sur l’entraînement. EXP005 utilise des paramètres LightGBM fixés ; l’usage d’Optuna appartient au travail exploratoire plus large et ne décrit pas un réglage imbriqué dans cette expérience.

L’ablation EXP007 retire 12 variables et en conserve 245. L’AUC CV passe de 0,88514 à 0,88487, et l’AUC du jeu séparé de 0,88271 à 0,88210. La simplification n’apporte donc pas d’amélioration mesurée : conserver cette comparaison est aussi utile que conserver le meilleur score.

### decision

Représenter la trajectoire des transactions, puis mesurer l’apport de chaque changement de variables avec une validation séparée.

### stack

Python · LightGBM · Optuna · Classification

### sources

- EXP005 · implementation — https://github.com/Rudolf-Staline/financial-stress-prediction/blob/main/EXP005.py
- EXP005 · metrics — https://github.com/Rudolf-Staline/financial-stress-prediction/blob/main/EXP005_metadata.json
- EXP007 · ablation — https://github.com/Rudolf-Staline/financial-stress-prediction/blob/main/EXP007_metadata.json

---

## NeuroGolf [neurogolf]

### title

NeuroGolf

### context

Kaggle · NeuroGolf Championship

### period

2026

### summary

Construire des graphes ONNX pour des transformations de grilles sous contrainte de taille.

### method

Graphes ONNX de logique pure, sans poids entraînables, pour des transformations de grilles ARC-AGI sous contrainte de taille.

### result

400 artefacts ONNX présents dans le dépôt. Médaille de bronze Kaggle déclarée par l’auteur.

### note

La présence des graphes ne prouve ni leur score ni leur validité. La médaille n’a pas été vérifiée indépendamment.

### role

Construction de graphes ONNX de logique pure pour les transformations de grilles ARC-AGI.

### paragraphs

Encoder le raisonnement sur des grilles dans des graphes ONNX compacts. Médaille de bronze Kaggle.

Graphes ONNX de logique pure, sans poids entraînables, pour des transformations de grilles ARC-AGI sous contrainte de taille.

400 artefacts ONNX présents dans le dépôt. Médaille de bronze Kaggle déclarée par l’auteur.

### decision

Encoder directement les règles sans poids entraînables, dans une compétition où la taille de la solution fait partie du score.

### stack

ONNX · ARC-AGI · Raisonnement visuel

### sources

- ONNX artefacts — https://github.com/Rudolf-Staline/neurogolf

---

## Fongbe · Reconnaissance vocale tonale [fongbe-asr]

### title

Fongbe · Reconnaissance vocale tonale

### context

Étude expérimentale · documentation locale

### summary

Préserver les distinctions tonales dans une chaîne de transcription frugale.

### method

Code d’entraînement CTC sur w2v-BERT, locuteurs de validation séparés, normalisation tonale, syllabification et préparation d’un export quantifié.

### result

Chaîne expérimentale et scripts de préparation documentés ; pas de score officiel revendiqué.

### note

Un premier essai utilisait des données non autorisées pour la compétition : il reste hors compétition. La nouvelle chaîne prévoit les données autorisées, sans résultat final établi. Aucun audio ni transcription redistribué.

### role

Travail exploratoire documenté dans les fichiers du projet ; périmètre décrit ci-dessous.

### paragraphs

Préserver les distinctions tonales dans une chaîne de transcription frugale.

Code d’entraînement CTC sur w2v-BERT, locuteurs de validation séparés, normalisation tonale, syllabification et préparation d’un export quantifié.

Chaîne expérimentale et scripts de préparation documentés ; pas de score officiel revendiqué.

### decision

Code d’entraînement CTC sur w2v-BERT, locuteurs de validation séparés, normalisation tonale, syllabification et préparation d’un export quantifié.

### stack

Python · PyTorch · CTC · ASR

### sources

- Fongbe · train_competition.py et rapport du premier essai

---

## Feux intelligents [02]

### title

Feux intelligents

### context

Learning by Doing · Centrale Casablanca

### period

2025 - 2026

### summary

Relier la détection de véhicules par caméra à la commande de feux sur un carrefour miniature.

### problem

Adapter les phases aux flux observés en respectant les combinaisons de voies compatibles.

### method

Estimation des flux avec YOLOv8 et K-Means ; sélection de phases compatibles et pilotage des feux sur Raspberry Pi.

### result

Une maquette de carrefour dont les feux réagissent à une estimation visuelle du trafic.

### note

Maquette académique : pas de validation de sécurité routière ni de gain mesuré sur un carrefour réel. La répartition détaillée des contributions collectives reste à préciser.

### role

Participation au projet collectif Learning by Doing : chaîne vision, décision et commande documentée dans le CV. Attribution individuelle de chaque module à préciser.

### paragraphs

Une voie attend au rouge pendant qu’une autre, presque vide, garde le vert. Ce projet de Learning by Doing, à Centrale Casablanca (2025-2026), fait varier la commande des feux selon les véhicules observés, en respectant les mouvements compatibles dans le carrefour.

Une caméra filme la maquette. YOLOv8 détecte les véhicules et K-Means intervient dans l’estimation des flux par voie. Une logique de décision choisit ensuite les phases à partir des combinaisons de voies compatibles.

Un Raspberry Pi pilote la maquette physique : la chaîne complète tourne sur un carrefour miniature, de la détection des véhicules à la commande des feux.

### decision

Choisir les phases à partir des voies compatibles et du trafic observé sur la maquette.

### stack

YOLOv8 · Computer Vision · K-Means · Raspberry Pi · Python

### sources

- CV · Rudolf Hounlete

---

## Propagation de solitons [05]

### title

Propagation de solitons

### context

Formation expérimentale · Centrale Casablanca

### period

2026

### summary

Étudier la propagation d’une impulsion dans une ligne électrique et comparer l’expérience à la simulation.

### problem

Relier des mesures à l’oscilloscope à un modèle numérique de propagation non linéaire.

### method

Montage d’une ligne électrique non linéaire, acquisitions à l’oscilloscope, simulation LTspice et traitement des signaux en Python.

### result

Une comparaison entre acquisitions expérimentales et simulation d’une chaîne de vingt cellules.

### note

Travail académique documenté dans le CV. Rapport expérimental et mesures brutes à joindre ; aucun score de comparaison numérique revendiqué.

### role

Projet expérimental : acquisitions à l’oscilloscope, simulation LTspice et traitement des signaux avec Python.

### paragraphs

Une impulsion injectée dans une ligne électrique non linéaire change-t-elle de forme en se propageant ? Ce projet expérimental de Centrale Casablanca étudie la propagation de solitons, cellule par cellule.

Sur le montage, les signaux sont acquis à l’oscilloscope à chaque cellule. En parallèle, une chaîne de vingt cellules simulée dans LTspice sert de référence numérique. Le traitement des signaux se fait en Python, ce qui permet de comparer directement mesures et simulation.

Le projet rapproche aussi la propagation électrique de deux analogies, hydraulique et mécanique.

### decision

Comparer les signaux cellule par cellule pour suivre l’évolution de l’impulsion dans la ligne.

### stack

Python · LTspice · Traitement du signal · Simulation numérique · Instrumentation

### sources

- CV · Rudolf Hounlete

---

## African Credit Scoring [credit]

### title

African Credit Scoring

### context

Zindi · African Credit Scoring

### period

2026

### summary

Modélisation du risque de crédit dans une compétition Zindi.

### method

Modélisation du risque de crédit pour la compétition African Credit Scoring sur Zindi.

### result

2e sur 77, classement déclaré par l’auteur et repris dans son CV.

### note

Code, protocole et preuve nominative du classement non disponibles dans les sources vérifiées.

### role

Participation à la compétition African Credit Scoring et construction d’une solution de prédiction du risque.

### paragraphs

Modélisation du risque de crédit dans une compétition Zindi.

Modélisation du risque de crédit pour la compétition African Credit Scoring sur Zindi.

2e sur 77, classement déclaré par l’auteur et repris dans son CV.

### decision

Le code de cette participation n’est pas public ; le résultat présenté ici est le classement obtenu.

### stack

Machine learning · Risque de crédit

### sources

- CV · Rudolf Hounlete

---

## Churn Dashboard [churn-dashboard]

### title

Churn Dashboard

### context

Projet personnel · Prédiction et explicabilité

### period

Prototype

### summary

Relier l’entraînement à une API et à un tableau de bord pour consulter le risque de départ et ses facteurs associés.

### method

Comparaison de régression logistique, Random Forest et Gradient Boosting, avec sélection par ROC-AUC, rappel puis F1.

### result

Une chaîne d’entraînement, une API FastAPI et une interface React présentant le risque estimé et les facteurs associés.

### note

Les données fournies sont synthétiques et servent à valider le fonctionnement. Les contributions sont des approximations, pas des valeurs SHAP ni des explications causales.

### role

Développement d’une chaîne de comparaison de modèles, d’une API FastAPI et d’une interface de restitution.

### paragraphs

Le projet transforme un fichier de données clients en un outil de scoring. Le pipeline prépare les variables, compare les modèles et sauvegarde les artefacts nécessaires à l’inférence.

Une API expose la prédiction individuelle et par lot. Pour chaque client, elle renvoie une probabilité de départ, un niveau de risque et cinq facteurs locaux approximatifs ; l’interface rend ces sorties consultables.

### decision

Exposer la prédiction individuelle et par lot, avec des facteurs locaux consultables pour chaque client.

### stack

Python · scikit-learn · FastAPI · React · TypeScript

### sources

- GitHub — https://github.com/Rudolf-Staline/explainable-churn-ml-dashboard

---

## HOTOSM · Segmentation routière [hotosm]

### title

HOTOSM · Segmentation routière

### context

Étude expérimentale · documentation locale

### summary

Extraire un réseau routier à partir d’images aériennes.

### method

U-Net à encodeur ResNet18, augmentation, AdamW, puis vectorisation héritée du starter.

### result

Pipeline et export de soumission documentés ; pas de score officiel confirmé.

### note

Le holdout aléatoire ne garantit pas la séparation géographique. Le F1 des masques ne remplace pas l’évaluation des lignes et du graphe.

### role

Travail exploratoire documenté dans les fichiers du projet ; périmètre décrit ci-dessous.

### paragraphs

Extraire un réseau routier à partir d’images aériennes.

U-Net à encodeur ResNet18, augmentation, AdamW, puis vectorisation héritée du starter.

Pipeline et export de soumission documentés ; pas de score officiel confirmé.

### decision

U-Net à encodeur ResNet18, augmentation, AdamW, puis vectorisation héritée du starter.

### stack

Python · PyTorch · U-Net · Shapely

### sources

- HOTOSM · README et train.py, dossier local

---

## Name That LLM [name-that-llm]

### title

Name That LLM

### context

Étude expérimentale · documentation locale

### summary

Identifier un modèle de langage à partir du texte qu’il produit.

### method

Comparer TF-IDF, stylométrie et représentations DeBERTa avec cinq plis disjoints par prompt ; sélection dans les plis internes.

### result

Balanced accuracy OOF de la procédure V4 sélectionnée : 0,3756, contre 0,3115 pour la logistique caractères.

### note

Scores locaux documentés sur 2 699 passages ; aucun score public reproduit. L’intervalle bootstrap mesure la variabilité entre prompts à modèles fixés.

### role

Travail exploratoire documenté dans les fichiers du projet ; périmètre décrit ci-dessous.

### paragraphs

Identifier un modèle de langage à partir du texte qu’il produit.

Comparer TF-IDF, stylométrie et représentations DeBERTa avec cinq plis disjoints par prompt ; sélection dans les plis internes.

Balanced accuracy OOF de la procédure V4 sélectionnée : 0,3756, contre 0,3115 pour la logistique caractères.

### decision

Comparer TF-IDF, stylométrie et représentations DeBERTa avec cinq plis disjoints par prompt ; sélection dans les plis internes.

### stack

Python · scikit-learn · DeBERTa · GroupKFold

### sources

- NameThatLLM_phase2 · phase2_resultats.md

---

## Obscura [obscura]

### title

Obscura

### context

Étude expérimentale · documentation locale

### summary

Prédire cinq indicateurs atmosphériques à partir d’images et de variables environnementales.

### method

Images Sentinel-2, variables météo et terrain ; validation groupée par site, erreur quadratique moyenne masquée.

### result

Un dossier d’expérimentation et des fichiers de métriques sont présents. Aucun classement revendiqué.

### note

Cibles normalisées sans unités physiques accessibles ; valeurs absentes à masquer. Généralisation à des sites inconnus à évaluer séparément.

### role

Travail exploratoire documenté dans les fichiers du projet ; périmètre décrit ci-dessous.

### paragraphs

Prédire cinq indicateurs atmosphériques à partir d’images et de variables environnementales.

Images Sentinel-2, variables météo et terrain ; validation groupée par site, erreur quadratique moyenne masquée.

Un dossier d’expérimentation et des fichiers de métriques sont présents. Aucun classement revendiqué.

### decision

Images Sentinel-2, variables météo et terrain ; validation groupée par site, erreur quadratique moyenne masquée.

### stack

Python · Sentinel-2 · GroupKFold

### sources

- OBSCURA · README, outputs/metrics.json

---

## Climate Risk & Health [climate-risk-health]

### title

Climate Risk & Health

### context

Étude expérimentale · documentation locale

### summary

Étudier la sensibilité au climat dans un défi de classification.

### method

Seuil fixé à 0,5 ; critère combinant 60 % de F1 et 40 % d’AUC.

### result

Journal de recherche disponible pour 3 146 lignes d’entraînement.

### note

Ce projet est distinct du défi UIT sur le stockage de l’eau. Aucun rang ou résultat clinique validé revendiqué.

### role

Travail exploratoire documenté dans les fichiers du projet ; périmètre décrit ci-dessous.

### paragraphs

Étudier la sensibilité au climat dans un défi de classification.

Seuil fixé à 0,5 ; critère combinant 60 % de F1 et 40 % d’AUC.

Journal de recherche disponible pour 3 146 lignes d’entraînement.

### decision

Seuil fixé à 0,5 ; critère combinant 60 % de F1 et 40 % d’AUC.

### stack

Python · Classification · Validation

### sources

- Climate · journal_recherche_climate.md

---

## Omed Trading [omed-trading]

### title

Omed Trading

### context

Projet personnel · code public

### summary

Explorer des indicateurs de marché dans une interface d’analyse.

### method

Un score déterministe combine tendance multi-horizon, momentum, volume et niveaux de prix. Le module de risque calcule des niveaux à partir de l’ATR et du risque saisi ; une interface React consomme le backend Python.

### result

Implémentation consultable dans les fichiers sources.

### note

Les scores sont heuristiques : aucune probabilité calibrée, rentabilité ou validation hors échantillon n’est démontrée. Projet distinct du scanner Forex validé séparément.

### role

Développement du projet personnel documenté dans ce dépôt. Les collaborations éventuelles ne sont pas détaillées dans les sources consultées.

### paragraphs

Explorer des indicateurs de marché dans une interface d’analyse.

Un score déterministe combine tendance multi-horizon, momentum, volume et niveaux de prix. Le module de risque calcule des niveaux à partir de l’ATR et du risque saisi ; une interface React consomme le backend Python.

### decision

Un score déterministe combine tendance multi-horizon, momentum, volume et niveaux de prix. Le module de risque calcule des niveaux à partir de l’ATR et du risque saisi ; une interface React consomme le backend Python.

### stack

Python · React · TypeScript · NumPy

### sources

- scorer.py — https://github.com/Rudolf-Staline/Omed-Trading/blob/b7560368d9a31545d18b9288ea299e8b6227cd7c/backend/analyzer/scorer.py
- risk_manager.py — https://github.com/Rudolf-Staline/Omed-Trading/blob/b7560368d9a31545d18b9288ea299e8b6227cd7c/backend/analyzer/risk_manager.py

---

## House Prices [house-prices-advanced-regression-techniques]

### title

House Prices

### context

Projet personnel · code public

### summary

Comparer des modèles de régression sur les prix immobiliers du défi Kaggle.

### method

Variables de surface, d’âge et de qualité, cible log1p, modèles régularisés et boosting. Le rapport documente une RMSE logarithmique locale de 0,126678 pour Lasso en validation croisée à cinq folds.

### result

Implémentation consultable dans les fichiers sources.

### note

Aucun score Kaggle confirmé. Le prétraitement est réalisé avant la validation croisée et certaines imputations utilisent train et test concaténés : ce score ne démontre pas une évaluation entièrement isolée.

### role

Développement du projet personnel documenté dans ce dépôt. Les collaborations éventuelles ne sont pas détaillées dans les sources consultées.

### paragraphs

Comparer des modèles de régression sur les prix immobiliers du défi Kaggle.

Variables de surface, d’âge et de qualité, cible log1p, modèles régularisés et boosting. Le rapport documente une RMSE logarithmique locale de 0,126678 pour Lasso en validation croisée à cinq folds.

### decision

Variables de surface, d’âge et de qualité, cible log1p, modèles régularisés et boosting. Le rapport documente une RMSE logarithmique locale de 0,126678 pour Lasso en validation croisée à cinq folds.

### stack

Python · pandas · scikit-learn

### sources

- advanced_report.md — https://github.com/Rudolf-Staline/House-Prices-Advanced-Regression-Techniques/blob/9dced9e93911ca36f99ac0436440734c08ed5089/projects/kaggle-house-prices/reports/advanced_report.md
- advanced_model.py — https://github.com/Rudolf-Staline/House-Prices-Advanced-Regression-Techniques/blob/9dced9e93911ca36f99ac0436440734c08ed5089/projects/kaggle-house-prices/src/advanced_model.py

---

