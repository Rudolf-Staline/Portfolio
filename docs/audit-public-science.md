# Audit des dépôts scientifiques publics

Audit du 29 novembre 2026. Lecture directe par le connecteur GitHub des arbres récursifs et des fichiers cités ci-dessous. Aucun entraînement ni test des projets scientifiques n'a été exécuté pendant cet audit. Les résultats documentés ne deviennent pas des résultats reproduits. Aucun contenu de dépôt privé utilisé.

## Synthèse des corrections nécessaires

- Autonomous AutoML : **393 tests est un jalon historique**, pas le décompte courant ; le journal actuel déclare 451 tests réussis. Toujours qualifier ces nombres comme documentés, pas exécutés aujourd'hui.
- GeoAI : la livraison finale documentée dépasse maintenant la seule comparaison arbres/GRU : mélange égal LightGBM/GRU retenu. Les métriques sont OOF locales, pas celles du classement médaillé.
- WAXAL : le dépôt public `waxal` décrit le **wolof**, Whisper et Wav2Vec2, et ne prouve pas le pipeline multilingue décrit dans l'ancien portfolio. Distinguer variantes et sources.
- Forex : deux rapports publics portent sur des campagnes différentes (première campagne réelle non concluante, décomposition ultérieure négative). Ne pas fusionner leurs chiffres. Le dépôt accueille aussi **Aurora Player**, produit distinct sans dépendance fonctionnelle au scanner.
- PediAppend : nettoyage appris avant la séparation dans le point d'entrée ; ne pas qualifier ses scores de validation indépendante robuste.
- BioHub : détecteur LoG à sigma configuré dans le code actuel, pas une comparaison multiscale démontrée ; baseline V0, aucun rang vérifié.
- Aucun profil Kaggle ou Zindi personnel identifié avec certitude par la recherche publique. Les distinctions du brief restent déclarées par l'auteur tant qu'une preuve nominative manque.

## Financial Stress Prediction

Révision inspectée : `3bf4ce75ef52fb7e3025b99a0c7cd9114bd149c9`. Nature : résultat de compétition déclaré, expérimentation ML publique.

**Problème et méthode.** Classification tabulaire à partir de six mois de transactions. `EXP005.py` construit des variables mensuelles et des agrégats, entraîne LightGBM et sépare un jeu de validation avant une validation croisée stratifiée à cinq plis sur l'entraînement. Les paramètres de modèle sont fixés dans cette expérience : ne pas attribuer une optimisation Optuna spécifique à EXP005 sans distinguer le travail exploratoire antérieur.

**Résultats enregistrés dans EXP005 :** 182 variables originales ; 257 variables construites ; 29 familles mensuelles ; 28 tendances. ROC AUC CV : 0,8851407782 ± 0,0075687072. ROC AUC du jeu séparé : 0,8827088235. Log loss CV : 0,2760563334 ; validation : 0,2788833415. Ces nombres ne sont pas le score privé de la compétition.

**EXP007 :** suppression de 12 variables (245 conservées) ; ROC AUC CV 0,8848741575, validation 0,8821028186. Petite baisse, pas amélioration démontrée. Le JSON conserve aussi des références de scores publics EXP005/EXP006, distinctes des scores locaux. Le rang **4e/262 privé** est fourni par l'utilisateur, sans preuve nominative retrouvée ici.

Sources :
- [Implémentation EXP005](https://github.com/Rudolf-Staline/financial-stress-prediction/blob/main/EXP005.py)
- [Métriques EXP005](https://github.com/Rudolf-Staline/financial-stress-prediction/blob/main/EXP005_metadata.json)
- [Ablation EXP007](https://github.com/Rudolf-Staline/financial-stress-prediction/blob/main/EXP007_metadata.json)

Limite : existence de code et de résultats sauvegardés, mais absence de reproduction dans cet audit et absence d'association vérifiée au classement privé. Contribution : dépôt personnel ; attribution précise d'éventuels collaborateurs à confirmer.

## GeoAI Aquaculture

Révision inspectée : `b371254ef4f268cf1ef26306fe242f809127e6d0`. Nature : expérimentation de compétition, livraison documentée.

La partition s'effectue sur les observations originales **avant** génération des fenêtres temporelles. Le code vérifie unicité, couverture, graines et empreinte du manifeste de plis. Protocole : 1 821 originaux, 5 plis × 3 répétitions ; 5 463 prédictions OOF au niveau original et 43 704 au niveau fenêtre.

La livraison accepte LightGBM à 688 variables et un GRU masqué de 26 329 paramètres. Mélange 50/50 retenu selon une règle de robustesse et simplicité, même si 45/55 obtient une moyenne légèrement supérieure. OOF 50/50 : F1 0,981493 ; AUC 0,997225 ; combiné 0,987786 ; robuste 0,981581. La calibration améliore certains indicateurs probabilistes mais diminue les critères retenus : rejet documenté. Ajustement final sur 14 568 vues, 344 itérations LightGBM et 20 époques GRU ; livraison décrite de 1 030 lignes.

Sources :
- [Décision et livraison finale](https://github.com/Rudolf-Staline/GeoAi/blob/main/docs/FINAL_DELIVERY.md)
- [Implémentation des partitions](https://github.com/Rudolf-Staline/GeoAi/blob/main/src/geoai_aquaculture/validation/folds.py)

Limites : covariate shift explicitement maintenu ; diagnostic de prévalence sans correction appliquée ; fichiers de modèles et soumission ignorés par Git. La médaille de bronze déclarée ne découle pas automatiquement des scores OOF. Ne pas présenter la documentation de livraison comme preuve du fichier effectivement soumis au classement.

## Autonomous AutoML

Révision inspectée : `b862088d3c76b2ac969b411b6df2295b5c3adf99`. Nature : prototype logiciel avancé / version locale publiée dans le dépôt.

Le code crée et clone un pipeline frais par pli, ajuste sur les seules lignes d'entraînement, collecte les prédictions OOF, conserve les échecs et traite les limites de temps. Le journal documente SQLite, reprise, intégrité des artefacts et relecture des prédictions. La Trust Layer ajoute explication de sélection, télémétrie, certificat auto-vérifié et diagnostic Trust Gap isolé de la recherche.

Le journal annonce 451 tests courants, 394 au branchement Trust Layer, et conserve le jalon Build Week **393/393**. Ces comptes sont des preuves documentaires historiques. Le certificat est produit par l'outil : ce n'est pas une certification externe. CSV tabulaires seulement ; pas d'interface web ni traitement audio/image livré ; génération de notebook certifié et mémoire inter-datasets reportées.

Sources :
- [Journal des réalisations et contrôles](https://github.com/Rudolf-Staline/autonomous-automl/blob/main/IMPLEMENTATION_STATUS.md)
- [Évaluation par pli](https://github.com/Rudolf-Staline/autonomous-automl/blob/main/src/autonomous_automl/evaluation/evaluator.py)
- [Attribution de la collaboration Codex](https://github.com/Rudolf-Staline/autonomous-automl/blob/main/docs/CODEX_COLLABORATION.md)

Attribution éditoriale : projet individuel piloté par Rudolf avec assistance Codex explicitement documentée, et non code intégralement écrit sans assistance. Aucune victoire Build Week établie.

## NeuroGolf

Révision inspectée : `85cb5b2663f3069432ab0c9e9f3897100540bf96`. L'arbre public contient les artefacts binaires `task001.onnx` à `task400.onnx` ; pas de source Python ou README dans cet arbre. L'existence des graphes est vérifiée, leur validité, leur absence de poids entraînables et leur score ne sont pas démontrés par la seule liste. Le connecteur n'expose pas ces binaires en texte.

Source : [Dépôt d'artefacts](https://github.com/Rudolf-Staline/neurogolf).

**220e/2 963 et bronze** : déclaration de l'utilisateur, à relier à un profil nominatif ou à une capture authentique du classement. Des artefacts locaux existent dans `/home/praxede/kaggle/Neurogolf` ; ils n'ont pas été audités dans cette sous-tâche. Ne pas utiliser une grille inventée comme solution soumise.

## Google WAXAL / variante publique wolof

Révision inspectée : `57d2341f59a52398e890d43e9eb17f040dde11fe`. Le README est aspiratif (« victoire », objectif WER <10 %) et ne constitue pas une mesure. `src/train.py` sélectionne Whisper ou Wav2Vec2/CTC selon le nom du modèle ; `src/dataset.py` lit et rééchantillonne l'audio à 16 kHz, applique perturbation de vitesse et bruit, et reçoit des CSV entraînement/validation séparés.

Le dépôt ne prouve ni partition disjointe par locuteur, ni audit de 4 253 prédictions, ni 118 replis, ni entraînement en lingala/luganda/shona. Le code contient même `np.random.randn_like`, appel NumPy inexistant : sans exécution, le caractère pleinement fonctionnel ne peut être affirmé.

Sources :
- [README public wolof](https://github.com/Rudolf-Staline/waxal/blob/main/README.md)
- [Préparation audio](https://github.com/Rudolf-Staline/waxal/blob/main/src/dataset.py)
- [Entraînement](https://github.com/Rudolf-Staline/waxal/blob/main/src/train.py)

Traitement : inventorier comme expérimentation ; séparer du résultat de compétition déclaré et du projet WAXAL Modular ASR. Une autre source locale existe : `/home/praxede/Téléchargements/Documents/Rapport technique consolidé — Projet WAXAL ASR.md`, à auditer séparément. Médaille de bronze déclarée par l'utilisateur, non vérifiée nominativement ici.

## BioHub Cell Tracker

Révision inspectée : `0a5c5ba601076b5ee1ff39e64a8ea536a1695d86`. Baseline V0 de suivi 3D+t : LoG avec sigma configuré, normalisation par quantiles, traitement par blocs en profondeur et suppression des maxima trop proches en unités physiques. Appariement hongrois avec coût distance + variation du score ; candidats de division évalués géométriquement.

Sources :
- [Détection](https://github.com/Rudolf-Staline/biohub-cell-tracker/blob/main/src/biohub_tracker/detection.py)
- [Suivi](https://github.com/Rudolf-Staline/biohub-cell-tracker/blob/main/src/biohub_tracker/tracking.py)
- [Manifeste historique](https://github.com/Rudolf-Staline/biohub-cell-tracker/blob/main/ARTIFACT_MANIFEST.json)

Le manifeste déclare six tests réussis au 28 juillet 2026 ; non relancés ici. Pas de classement, de précision de détection ou de validation biologique établie. Ne pas appeler ce code modèle appris ni système validé en recherche biomédicale.

## Forex Scanner et Aurora Player

Révision inspectée : `da5bbeee07b2033e535d4b71f5a59d5b848381b1`. Le dépôt est maintenant un workspace à **deux produits indépendants**.

### Forex

Architecture Python/Streamlit avec données, indicateurs, signaux, backtests, persistance et garde-fous paper/demo. Le README explique la correction d'une fuite temporelle : pivot connu seulement à `i + window`. Les résultats antérieurs au correctif sont annoncés surévalués.

Le rapport narratif `edge_validation_report.md` conserve plusieurs campagnes : contrôle synthétique, puis première campagne réelle Dukascopy EUR/USD (~17 mois, 677 trades OOS), verdict non concluant et sous-puissant. Un autre artefact `reports/real/edge_decomposition.json` décrit **10 817 trades OOS sur six paires**, période 2019-02-15 à 2023-12-21, espérance brute 0,0043 R, coût moyen 0,0414 R, espérance nette −0,0371 R ; IC conservateur groupé [−0,0739 ; −0,0101]. Ce fichier constitue une preuve numérique négative pour cette campagne ; sa provenance exacte et le rapprochement avec le rapport narratif restent à préciser.

Sources :
- [README et correction causale](https://github.com/Rudolf-Staline/forex-supervised-scanner/blob/main/apps/forex-scanner/README.md)
- [Rapport de validation](https://github.com/Rudolf-Staline/forex-supervised-scanner/blob/main/apps/forex-scanner/docs/edge_validation_report.md)
- [Décomposition enregistrée](https://github.com/Rudolf-Staline/forex-supervised-scanner/blob/main/apps/forex-scanner/reports/real/edge_decomposition.json)

Conclusion éditoriale sûre : résultat négatif enregistré, distinction des campagnes, absence de promesse de rentabilité. L'affirmation globale « projet clôturé » n'est pas corroborée par l'état courant, qui contient des développements de supervision paper/demo.

### Aurora Player

Le README le qualifie de **foundation**, pas de produit grand public achevé. Arborescence React/TypeScript séparant domaine, application, infrastructure et UI ; moteur audio, file de lecture, parsing RSS, persistance IndexedDB et adaptateurs Google Drive sont présents avec tests correspondants. Le présent audit a lu le README et l'arbre de sources, pas exécuté les fonctionnalités.

Source : [Aurora Player](https://github.com/Rudolf-Staline/forex-supervised-scanner/tree/main/apps/aurora-player).

## PediAppend / Coding Week

Révision inspectée : `e694542c0e04ea18965f4bc8af6c06047353c007`. Projet académique Flask, comparaison SVM/Random Forest/LightGBM/CatBoost. `models/metrics.json` conserve pour Random Forest rappel 0,9785, AUC 0,9756 et AUC CV moyenne 0,9491 ± 0,0268. **Ne pas exposer ces scores sans limite méthodologique.**

`src/run.py` appelle `clean_data` puis `preprocess_data`. Le nettoyage apprend imputation, quantiles de clipping et sélection des variables corrélées à la cible sur l'ensemble reçu ; le split intervient ensuite. Le scaler est bien ajusté sur train seul, mais cela ne corrige pas les opérations précédentes. Conséquence : risque de fuite et optimisme du protocole. Reprendre les opérations apprises dans chaque partition avant toute conclusion de généralisation. Ce constat vient de la lecture du code, pas d'une mesure de l'ampleur du biais.

Sources :
- [Point d'entrée](https://github.com/Rudolf-Staline/Coding-week-project/blob/main/src/run.py)
- [Prétraitement](https://github.com/Rudolf-Staline/Coding-week-project/blob/main/src/data_processing.py)
- [Métriques enregistrées](https://github.com/Rudolf-Staline/Coding-week-project/blob/main/models/metrics.json)

Pas de validation clinique ni de dispositif médical établi. Contribution individuelle dans le projet collectif à préciser : le propriétaire du dépôt n'est pas automatiquement l'auteur exclusif de tous ses modules. Ne pas télécharger ni republier la base `app/history.db`.

## Explainable Churn ML Dashboard

Révision inspectée : `6415e2dcba747ba7d9ba2b4cfd3cf6910db0242f`. Prototype FastAPI + React ; modèle choisi par AUC, rappel puis F1 ; données de démonstration synthétiques si absence de fichier réel. Les explications locales sont les valeurs transformées pondérées par coefficients ou importances. Ce ne sont **pas des valeurs SHAP** ; pour les arbres, le signe de ces approximations ne démontre pas un effet causal individuel.

Sources :
- [Implémentation des facteurs](https://github.com/Rudolf-Staline/explainable-churn-ml-dashboard/blob/main/backend/app/explain_service.py)
- [Rapport de modèle](https://github.com/Rudolf-Staline/explainable-churn-ml-dashboard/blob/main/reports/model_report.md)

Les scores ne sont pas renseignés dans ce rapport ; ne pas en inventer. Calibration, monitoring, dérive et validation métier restent futurs. Nature : prototype fonctionnel documenté, pas déploiement commercial prouvé.

## Registre des vérifications manquantes

| Sujet | Preuve manquante / action |
|---|---|
| Tous classements Kaggle/Zindi | Profil nominatif relié avec certitude et résultat public/privé identifié |
| African Credit Scoring | Code/protocole public et preuve du rang 2/77 |
| WAXAL | Séparer variante wolof publique et chaîne multilingue locale ; retrouver soumission finale |
| AutoML | Exécution actuelle pour remplacer « tests documentés » par « tests exécutés » |
| Forex | Rapprocher chaque campagne de ses données, version et décision ; préciser clôture d'une stratégie versus activité du logiciel |
| PediAppend | Contributions collectives ; reprise du protocole sans fuite |
| NeuroGolf | Inspection des graphes binaires et rattachement à la soumission médaillée |
| BioHub/Churn | Exécution des prototypes et performances sur données réelles |
