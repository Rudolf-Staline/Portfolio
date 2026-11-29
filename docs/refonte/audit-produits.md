# Audit des produits publics

Les README, arbres et fichiers d'implémentation ont été lus avec le connecteur GitHub. Le détail bilingue et les URLs de révision sont dans src/data/products-audited.json (archive d'audit) ; le contenu éditorial actuel est dans src/data/entries.json.

Découvertes : Framatex a une recherche documentaire FTS5/tsvector et une recette préparée, pas une validation métier acquise. Horizon contient un moteur d'ordonnancement heuristique pur. ECC Laundry applique ses règles en PostgreSQL et reste un projet indépendant non officiel. Clarté est Android/Kotlin, pas une interface React. Expense Manager est Rust/Tauri avec persistance de prix historiques. Base est BaseKit, moteur déclaratif React. Anglais est une présentation interactive The Tokyo Algorithm, pas un service d'apprentissage linguistique.

Omed-Bible et test sont des variantes de la famille Omed Scripture, regroupées. Les références Aurora dans le thème Omed Player ne suffisent pas à établir un produit distinct ; le nouveau sous-projet apps/aurora-player dans le workspace Forex est lui une fondation autonome identifiée. RudolfOS et LifeOS ne sont pas des systèmes d'exploitation et leurs architectures sont différentes.

House Prices conserve un score CV local avec prétraitement antérieur à la validation : pas de rang Kaggle ni généralisation prouvée. Omed Trading produit des scores heuristiques, sans probabilité calibrée ni rentabilité validée. Aucun compteur d'utilisateurs, déploiement commercial, audit de sécurité externe ou effet clinique n'est ajouté.
