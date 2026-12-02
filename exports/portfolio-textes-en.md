# Portfolio — Project texts

Source : 07c6a0a70253b372e214216cd65cd01b8470c2da

## Autonomous AutoML [automl]

### title

Autonomous AutoML

### context

Individual Build Week project

### period

2026

### summary

Take a CSV to an evaluated model and report, with leakage checks and resumable experiments.

### problem

Prevent inflated scores caused by target leakage or preprocessing that sees validation data.

### method

Python, scikit-learn and Optuna, SQLite trial tracking, file hashes and prediction readback checks.

### result

393 tests at the Build Week milestone; 451 reported in the current development log. CLI, resumable trials and HTML reporting.

### note

Test counts are documented, not rerun for this portfolio. The tool’s certificate is not an external certification.

### role

Individual project: specifications, tabular pipeline, trial tracking and export checks, with Codex assisting development.

### paragraphs

Autonomous AutoML takes a CSV and target, trains classification or regression models and exports a fitted pipeline, predictions and a standalone HTML report.

Preprocessing is fitted inside each fold. Checks flag target copies, suspicious identifiers and information only available after the outcome. Optuna explores candidates within a fixed budget.

SQLite records successful and failed trials so interrupted experiments can resume. File hashes and prediction readback checks verify exported artefacts.

The Build Week milestone documented 393 tests and three demonstrations; the current log reports 451. These counts were not rerun during the redesign. I defined the specifications and used Codex as a development assistant.

### decision

Fit preprocessing inside each fold and preserve failed trials as well as successful ones.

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

Internship at CHOUBEL CONSULTING

### period

July - August 2026

### summary

Turn a risk register into cost scenarios that can be compared and explained.

### problem

Let users revise assumptions, rerun a simulation and compare cost scenarios from an Excel risk register.

### method

Monte Carlo simulation in Python and NumPy, correlated risks, percentiles and sensitivity analysis, connected to a React and TypeScript interface.

### result

A local Windows application with Excel import and export, simulation and scenario comparison.

### note

Verified on synthetic cases. No real client files were used. Screenshots show a demonstration scenario.

### role

Built in a pair. I owned the Excel register, visualisations, sensitivity analysis, interface and Windows distribution. Daniel Awaga led the calculation engine.

### paragraphs

RiskSim estimates the risk of a project exceeding its budget. I built it with Daniel Awaga during my internship at CHOUBEL CONSULTING in Casablanca, from 15 July to 28 August 2026. Rare, expensive events and frequent, correlated risks require more than a flat contingency percentage.

The Python engine reads an Excel risk register and simulates cost scenarios. Users choose distributions, enter correlations and inspect P50, P80 and P90, the probability of exceeding the budget and the risks driving the result.

Daniel led the calculation engine. I handled the Excel register, visualisations, sensitivity analysis, interface, Windows packaging and user documentation. I proposed the move from Streamlit to React and TypeScript, which our supervisor approved.

Invalid correlation matrices are rejected rather than silently adjusted. The implemented scope covers costs; schedule risk was deferred.

### decision

I proposed replacing Streamlit with React and TypeScript to organise the interface around the user’s workflow. Our supervisor approved the change.

### stack

Python · NumPy · React · TypeScript · Monte Carlo

### sources

- CV · Rudolf Hounlete

---

## Dossier Jaune [dossier-jaune]

### title

Dossier Jaune

### context

Innovation project at Centrale Casablanca

### period

2026

### summary

Give textile teams and their clients a shared space for the documents behind an order.

### problem

Textile order documents move between teams and clients, requiring control over access and versions.

### method

Access control, versioning, search and approval workflows are separate modules. Search uses SQLite FTS5 or PostgreSQL tsvector/GIN, with permissions checked before returning documents.

### result

A prototype with one dossier per order, client access, permissions by subfolder and versioned PDF annotations.

### note

An ongoing innovation prototype. The public acceptance protocol is prepared but does not attest to staff validation or measured industrial benefits.

### role

Platform development, translation of requirements into workflows and iterative interface changes based on feedback.

### paragraphs

Textile order documents pass between several teams and clients. Dossier Jaune brings them into a common dossier organised by business subfolder.

The prototype includes internal and client spaces, permissions by subfolder and a PDF viewer that saves annotations as a new version.

I develop the platform and revise its workflows from feedback gathered during the innovation project. A dossier can be created progressively before all order information is available.

### decision

One dossier per order, progressive creation and permissions by subfolder mirror the way the work is organised.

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

Google WAXAL ASR Challenge on Zindi

### period

2026

### summary

Comparing and combining speech recognition systems for three African languages.

### problem

Keep speakers separate between training and validation, and distinguish recognition errors from technical failures or empty outputs.

### method

The consolidated report separates a CTC foundation, modular post-correction and language-specific routing.

### result

The local report describes a language-specific Sunbird/MMS ensemble. Bronze reported by the author; no score is claimed as independently reverified here.

### note

The public waxal repository is a different Wolof variant. Acoustic consistency in the modular variant did not reach full validation.

### role

Audio preparation, CTC training pipeline, per-language evaluation and historical prediction auditing.

### paragraphs

I prepared Lingala, Luganda and Shona recordings and built a CTC training pipeline with language-specific WER/CER evaluation.

Validation separates speakers to evaluate unseen voices. An audit of 4,253 historical predictions distinguishes transcription errors, empty outputs and technical failures.

The exploratory linguistic correction and acoustic verification architecture was subsequently simplified into language-specific Sunbird/MMS routing, documented in the consolidated report.

### decision

Keep speakers disjoint between training and validation to assess recognition on unfamiliar voices.

### stack

Python · PyTorch · CTC · MMS · Audio processing

### sources

- Rapport technique consolidé WAXAL · juillet–août 2026

---

## WAXAL · Modular architecture [waxal-modular]

### title

WAXAL · Modular architecture

### context

Experimental study · local documentation

### summary

Exploring language correction constrained by the audio signal.

### method

Separate native transcription, language correction and acoustic consistency checks before producing the final transcript.

### result

The consolidated report describes implementation and component testing, followed by simplification to language-specific routing.

### note

Full acoustic consistency validation was not reached. The competition result must not be attributed to this exploratory architecture.

### role

Exploratory work documented in the project files; scope described below.

### paragraphs

Exploring language correction constrained by the audio signal.

Separate native transcription, language correction and acoustic consistency checks before producing the final transcript.

The consolidated report describes implementation and component testing, followed by simplification to language-specific routing.

### decision

Separate native transcription, language correction and acoustic consistency checks before producing the final transcript.

### stack

Python · ASR · CTC

### sources

- Rapport technique consolidé WAXAL · phase B

---

## Forex research platform [03]

### title

Forex research platform

### context

Personal project

### period

2026

### summary

Build a chronological backtest and establish that transaction costs absorb the tested signal out of sample.

### problem

Separate data, signals and evaluation, and use only information available at the time of each decision.

### method

Python, Streamlit and SQLite; separate data and signal modules; confirmed pivots and a predeclared walk-forward protocol.

### result

A recorded campaign of 10,817 out-of-sample trades has net expectancy of −0.0371 R. Average costs (0.0414 R) absorb the raw signal (0.0043 R).

### note

An earlier 677-trade report remains inconclusive. These are different campaigns. Rejecting a strategy does not imply that software development stopped.

### role

Python application, signal and backtesting modules, and a validation protocol fixed in advance.

### paragraphs

A trading signal must be evaluated using information available at decision time. The scanner separates data, signals, backtests and session tracking.

Pivot confirmation was corrected to prevent signals from being placed before they were knowable. The README acknowledges that earlier results were overstated.

The recorded six-pair campaign has negative net expectancy. Its conservative grouped interval [−0.0739, −0.0101] R stays below zero, illustrating the importance of transaction costs.

The narrative report and numerical artefact refer to different campaigns. Their versions and data still need reconciliation; the repository also retains paper/demo supervision tools.

### decision

Only act on confirmed signals and include transaction costs in the final verdict.

### stack

Python · Pandas · Backtesting · Software architecture

### sources

- Recorded decomposition — https://github.com/Rudolf-Staline/forex-supervised-scanner/blob/main/apps/forex-scanner/reports/real/edge_decomposition.json
- Validation report — https://github.com/Rudolf-Staline/forex-supervised-scanner/blob/main/apps/forex-scanner/docs/edge_validation_report.md

---

## BioHub Cell Tracker [biohub]

### title

BioHub Cell Tracker

### context

Kaggle cell tracking

### period

Baseline V0

### summary

Link cells across successive 3D volumes, including candidate division events.

### method

Laplacian-of-Gaussian detection with a configured sigma; Hungarian matching in physical units and division hypotheses.

### result

A reproducible Zarr-reading, detection, temporal association and audited submission-export pipeline.

### note

V0 baseline with no established biological accuracy or leaderboard result. Historical tests were not rerun here.

### role

Baseline construction: Zarr reading, multiscale detection, temporal assignment and audited export.

### paragraphs

Link cells across successive 3D volumes, including candidate division events.

Laplacian-of-Gaussian detection with a configured sigma; Hungarian matching in physical units and division hypotheses.

A reproducible Zarr-reading, detection, temporal association and audited submission-export pipeline.

### decision

Use physical coordinates for assignment and check graph invariants before submission export.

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

Zindi GeoAI Aquaculture Pond Identification

### period

2026

### summary

Identifying aquaculture ponds from incomplete satellite time series.

### problem

Training covers twelve months, while the test set provides only four to six consecutive months of radar data and has additional gaps in optical observations.

### method

1,821 original observations, split before window generation, 5 folds × 3 repeats; 688-feature LightGBM and a 26,329-parameter GRU.

### result

Documented 50/50 LightGBM/GRU blend: OOF F1 0.981493 and OOF AUC 0.997225. Bronze medal reported by the author.

### note

OOF scores are local. Final delivery is documented, but its connection to the medal-winning submission remains unverified.

### role

Sentinel time-series preparation, validation protocol and comparison of gradient boosting with a compact GRU.

### paragraphs

Original observations are assigned to folds before windows are generated. This prevents two windows from the same series from appearing on opposite sides of the training-validation boundary.

The documented delivery uses equal weights for LightGBM and a masked GRU. A 45/55 blend has a slightly higher mean, but the 50/50 choice follows a robustness and simplicity rule rather than simply selecting the observed maximum.

Calibration was investigated and rejected: it improved some probabilistic indicators while reducing the selected criteria. Final preparation documents 14,568 views, 344 LightGBM iterations and 20 GRU epochs. The delivery log alone does not prove which file was submitted to the leaderboard.

### decision

Mask missing months during validation to approximate the actual test conditions.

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

Coding Week at Centrale Casablanca

### period

2026

### summary

Combine classification and SHAP explanations in an academic paediatric appendicitis prototype.

### problem

Compare classifiers with attention to recall and make the contribution of each variable inspectable.

### method

Data preparation; comparison of SVM, Random Forest, LightGBM and CatBoost; recall-focused evaluation and SHAP explanations.

### result

A classification pipeline for 782 patients and 53 raw variables, SHAP analyses, a Flask interface and automated tests.

### note

Academic prototype without clinical validation. Some cleaning transformations are learned before the split; preprocessing must be fitted within each partition before drawing generalisation conclusions.

### role

Contribution to a Coding Week team project. The repository documents preprocessing, models, explanations and interface; detailed individual ownership remains to be clarified.

### paragraphs

This academic project studies paediatric appendicitis using 782 patient records and 53 raw variables. The task includes data preparation, classifier comparison and inspection of prediction factors.

SVM, Random Forest, LightGBM and CatBoost are compared with particular attention to recall. SHAP visualisations expose variables contributing to model predictions.

A Flask interface brings predictions and explanations together, supported by automated tests on critical pipeline steps.

### decision

Prioritise recall in model evaluation, then expose the variables contributing to a prediction.

### stack

Python · scikit-learn · SHAP · Flask · Pytest

### sources

- Pipeline — https://github.com/Rudolf-Staline/Coding-week-project/blob/main/src/run.py
- Preprocessing — https://github.com/Rudolf-Staline/Coding-week-project/blob/main/src/data_processing.py

---

## Financial Stress Prediction [financial-stress]

### title

Financial Stress Prediction

### context

Zindi Financial Stress Prediction Challenge

### period

2026

### summary

Representing six months of transactions to predict financial stress.

### problem

Represent how transactions evolve month by month without losing the information hidden by totals.

### method

Compare monthly representations and feature ablations under the same protocol, keeping cross-validation separate from the holdout.

### result

EXP005: cross-validation ROC AUC 0.88514 ± 0.00757; separate holdout 0.88271. The author reports 5th/262 on the private leaderboard.

### note

Recorded metrics, not reproduced in this audit. The leaderboard position has not been independently matched to a named profile.

### role

Monthly feature engineering, experiment comparison, feature selection and LightGBM tuning with Optuna.

### paragraphs

Two histories can have the same total and opposite monthly trajectories. EXP005 constructs 257 features from 182 original variables, including monthly representations and trends.

A holdout is separated before stratified five-fold cross-validation on the training partition. EXP005 uses fixed LightGBM parameters; Optuna belongs to the broader exploratory work and does not imply nested tuning in this experiment.

EXP007 removes 12 features, retaining 245. CV AUC changes from 0.88514 to 0.88487 and holdout AUC from 0.88271 to 0.88210. The simplification shows no measured improvement. Keeping this comparison is as useful as retaining the best score.

### decision

Represent the transaction trajectory, then test each feature change against a separate validation set.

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

Kaggle NeuroGolf Championship

### period

2026

### summary

Building ONNX graphs for grid transformations under a size constraint.

### method

Pure-logic ONNX graphs with no trainable weights, encoding ARC-AGI grid transformations under a size constraint.

### result

400 ONNX artefacts in the repository. Kaggle bronze medal reported by the author.

### note

The presence of graphs does not establish validity or score. The medal has not been independently verified.

### role

Construction of pure-logic ONNX graphs for ARC-AGI grid transformations.

### paragraphs

Encode visual reasoning in compact ONNX graphs. Kaggle bronze medal.

Pure-logic ONNX graphs with no trainable weights, encoding ARC-AGI grid transformations under a size constraint.

400 ONNX artefacts in the repository. Kaggle bronze medal reported by the author.

### decision

Encode the rules directly without trainable weights while optimising solution size.

### stack

ONNX · ARC-AGI · Visual reasoning

### sources

- ONNX artefacts — https://github.com/Rudolf-Staline/neurogolf

---

## Fongbe · Tonal Speech Recognition [fongbe-asr]

### title

Fongbe · Tonal Speech Recognition

### context

Experimental study · local documentation

### summary

Preserving tonal distinctions in a resource-conscious speech recognition pipeline.

### method

CTC training with w2v-BERT, speaker-disjoint validation, tonal normalisation, syllabification and quantised export preparation.

### result

Documented experimental pipeline and preparation scripts; no official score claimed.

### note

An earlier experiment used data not permitted in the competition and remains outside its results. The new pipeline specifies authorised data, with no established final result. No audio or transcripts are redistributed.

### role

Exploratory work documented in the project files; scope described below.

### paragraphs

Preserving tonal distinctions in a resource-conscious speech recognition pipeline.

CTC training with w2v-BERT, speaker-disjoint validation, tonal normalisation, syllabification and quantised export preparation.

Documented experimental pipeline and preparation scripts; no official score claimed.

### decision

CTC training with w2v-BERT, speaker-disjoint validation, tonal normalisation, syllabification and quantised export preparation.

### stack

Python · PyTorch · CTC · ASR

### sources

- Fongbe · train_competition.py et rapport du premier essai

---

## Adaptive traffic lights [02]

### title

Adaptive traffic lights

### context

Learning by Doing at Centrale Casablanca

### period

2025 - 2026

### summary

Connect camera-based vehicle detection to traffic-light control on a miniature intersection.

### problem

Adapt traffic light phases to observed traffic while allowing only compatible lane movements.

### method

Estimate traffic from camera frames and choose compatible traffic phases before controlling the lights.

### result

YOLOv8 and K-Means traffic estimation, phase selection and Raspberry Pi control of a physical model.

### note

Academic scale model: no road-safety validation or measured benefit at a real junction. Detailed individual contributions within the team remain to be clarified.

### role

Participation in a Learning by Doing team project: the CV describes the vision, decision and control pipeline. Individual ownership of each module remains to be clarified.

### paragraphs

The project connects perception to a physical system: a camera estimates traffic on a miniature intersection.

YOLOv8 and K-Means feed a decision rule that respects compatible lanes. A Raspberry Pi applies the selected phase to the model’s lights.

### decision

Choose phases according to compatible lanes and the traffic observed on the model.

### stack

YOLOv8 · Computer Vision · K-Means · Raspberry Pi · Python

### sources

- CV · Rudolf Hounlete

---

## Soliton propagation [05]

### title

Soliton propagation

### context

Experimental physics at Centrale Casablanca

### period

2026

### summary

Study pulse propagation in an electrical line and compare measurements with simulation.

### problem

Compare oscilloscope measurements with a numerical model of nonlinear wave propagation.

### method

Nonlinear electrical line, oscilloscope measurements, LTspice simulation and Python analysis.

### result

Cell-by-cell oscilloscope acquisition, a 20-cell LTspice simulation and Python signal analysis.

### note

Academic work described in the CV. Experimental report and raw measurements still need to be attached; no numerical agreement is claimed.

### role

Oscilloscope acquisitions, LTspice simulation and Python signal analysis.

### paragraphs

The experiment follows an impulse along a nonlinear electrical line, using cell-by-cell oscilloscope acquisitions.

A 20-cell LTspice model and Python analysis are compared with the measured signals to inspect the evolution of the pulse.

### decision

Compare signals cell by cell to follow the evolving pulse.

### stack

Python · LTspice · Signal processing · Numerical simulation · Instrumentation

### sources

- CV · Rudolf Hounlete

---

## African Credit Scoring [credit]

### title

African Credit Scoring

### context

Zindi African Credit Scoring

### period

2026

### summary

Credit risk modelling for a Zindi competition.

### method

Credit risk prediction for the African Credit Scoring competition.

### result

2nd out of 77, reported by the author and recorded in his CV.

### note

Code, protocol and a named leaderboard record were not available in the verified sources.

### role

Competition participation and construction of a credit risk prediction solution.

### paragraphs

Credit risk modelling for a Zindi competition.

Credit risk prediction for the African Credit Scoring competition.

2nd out of 77, reported by the author and recorded in his CV.

### decision

The implementation is not public; this case reports the achieved rank without inventing methodological details.

### stack

Machine learning · Credit risk

### sources

- CV · Rudolf Hounlete

---

## Churn Dashboard [churn-dashboard]

### title

Churn Dashboard

### context

Personal prediction and explainability project

### period

Prototype

### summary

Connect training to an API and dashboard for inspecting churn risk and its associated factors.

### method

Compare logistic regression, Random Forest and Gradient Boosting; select using ROC-AUC, recall and F1.

### result

A training pipeline, FastAPI prediction API and React interface for individual and batch scoring.

### note

Supplied data are synthetic. Local factors are approximations, not SHAP values or causal explanations.

### role

Model comparison pipeline, FastAPI service and results interface.

### paragraphs

The pipeline prepares customer data, compares models and saves the artefacts required for inference.

FastAPI exposes individual and batch predictions. For each customer it returns churn probability, a risk level and five approximate local factors. React makes these outputs inspectable.

### decision

Expose individual and batch predictions with inspectable approximate local factors.

### stack

Python · scikit-learn · FastAPI · React · TypeScript

### sources

- GitHub — https://github.com/Rudolf-Staline/explainable-churn-ml-dashboard

---

## HOTOSM · Road Segmentation [hotosm]

### title

HOTOSM · Road Segmentation

### context

Experimental study · local documentation

### summary

Extracting a road network from aerial imagery.

### method

ResNet18-encoder U-Net, augmentation and AdamW, followed by the starter’s vectorisation.

### result

Documented pipeline and submission export; no confirmed official score.

### note

The random holdout does not guarantee geographic separation. Mask F1 is not a substitute for line and graph evaluation.

### role

Exploratory work documented in the project files; scope described below.

### paragraphs

Extracting a road network from aerial imagery.

ResNet18-encoder U-Net, augmentation and AdamW, followed by the starter’s vectorisation.

Documented pipeline and submission export; no confirmed official score.

### decision

ResNet18-encoder U-Net, augmentation and AdamW, followed by the starter’s vectorisation.

### stack

Python · PyTorch · U-Net · Shapely

### sources

- HOTOSM · README et train.py, dossier local

---

## Name That LLM [name-that-llm]

### title

Name That LLM

### context

Experimental study · local documentation

### summary

Identifying a language model from its generated text.

### method

Compare TF-IDF, stylometry and DeBERTa representations across five prompt-disjoint folds, with selection inside inner folds.

### result

Selected V4 procedure: OOF balanced accuracy 0.3756, versus 0.3115 for character logistic regression.

### note

Documented local scores on 2,699 passages; no public score reproduced. Bootstrap uncertainty measures prompt variation with fixed models.

### role

Exploratory work documented in the project files; scope described below.

### paragraphs

Identifying a language model from its generated text.

Compare TF-IDF, stylometry and DeBERTa representations across five prompt-disjoint folds, with selection inside inner folds.

Selected V4 procedure: OOF balanced accuracy 0.3756, versus 0.3115 for character logistic regression.

### decision

Compare TF-IDF, stylometry and DeBERTa representations across five prompt-disjoint folds, with selection inside inner folds.

### stack

Python · scikit-learn · DeBERTa · GroupKFold

### sources

- NameThatLLM_phase2 · phase2_resultats.md

---

## Obscura [obscura]

### title

Obscura

### context

Experimental study · local documentation

### summary

Predicting five atmospheric indicators from imagery and environmental features.

### method

Sentinel-2 imagery, weather and terrain variables; site-grouped validation with masked RMSE.

### result

Experiment files and saved metrics are present. No leaderboard position is claimed.

### note

Normalised targets have no accessible physical units; missing labels must be masked. Generalisation to unseen sites requires separate evaluation.

### role

Exploratory work documented in the project files; scope described below.

### paragraphs

Predicting five atmospheric indicators from imagery and environmental features.

Sentinel-2 imagery, weather and terrain variables; site-grouped validation with masked RMSE.

Experiment files and saved metrics are present. No leaderboard position is claimed.

### decision

Sentinel-2 imagery, weather and terrain variables; site-grouped validation with masked RMSE.

### stack

Python · Sentinel-2 · GroupKFold

### sources

- OBSCURA · README, outputs/metrics.json

---

## Climate Risk & Health [climate-risk-health]

### title

Climate Risk & Health

### context

Experimental study · local documentation

### summary

Studying climate sensitivity in a classification challenge.

### method

Fixed 0.5 threshold; evaluation combines 60% F1 and 40% AUC.

### result

Research log available for 3,146 training rows.

### note

This is separate from the ITU water storage challenge. No rank or validated clinical outcome is claimed.

### role

Exploratory work documented in the project files; scope described below.

### paragraphs

Studying climate sensitivity in a classification challenge.

Fixed 0.5 threshold; evaluation combines 60% F1 and 40% AUC.

Research log available for 3,146 training rows.

### decision

Fixed 0.5 threshold; evaluation combines 60% F1 and 40% AUC.

### stack

Python · Classification · Validation

### sources

- Climate · journal_recherche_climate.md

---

## Omed Trading [omed-trading]

### title

Omed Trading

### context

Personal project · public code

### summary

Exploring market indicators through an analysis interface.

### method

A deterministic score combines multi-timeframe trends, momentum, volume and price levels. A risk module derives levels from ATR and the entered risk budget, with a React interface over a Python backend.

### result

Implementation available in the source files.

### note

Scores are heuristic: no calibrated probability, profitability or out-of-sample validation is demonstrated. This is distinct from the separately evaluated Forex scanner.

### role

Development of the personal project documented in this repository. Any collaborators are not detailed in the reviewed sources.

### paragraphs

Exploring market indicators through an analysis interface.

A deterministic score combines multi-timeframe trends, momentum, volume and price levels. A risk module derives levels from ATR and the entered risk budget, with a React interface over a Python backend.

### decision

A deterministic score combines multi-timeframe trends, momentum, volume and price levels. A risk module derives levels from ATR and the entered risk budget, with a React interface over a Python backend.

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

Personal project · public code

### summary

Comparing regression models on the Kaggle House Prices dataset.

### method

Area, age and quality features, a log1p target, regularised models and boosting. The report records a local five-fold cross-validation log RMSE of 0.126678 for Lasso.

### result

Implementation available in the source files.

### note

No confirmed Kaggle score. Preprocessing runs before cross-validation and some imputations use concatenated train and test data: the score is not evidence of fully isolated evaluation.

### role

Development of the personal project documented in this repository. Any collaborators are not detailed in the reviewed sources.

### paragraphs

Comparing regression models on the Kaggle House Prices dataset.

Area, age and quality features, a log1p target, regularised models and boosting. The report records a local five-fold cross-validation log RMSE of 0.126678 for Lasso.

### decision

Area, age and quality features, a log1p target, regularised models and boosting. The report records a local five-fold cross-validation log RMSE of 0.126678 for Lasso.

### stack

Python · pandas · scikit-learn

### sources

- advanced_report.md — https://github.com/Rudolf-Staline/House-Prices-Advanced-Regression-Techniques/blob/9dced9e93911ca36f99ac0436440734c08ed5089/projects/kaggle-house-prices/reports/advanced_report.md
- advanced_model.py — https://github.com/Rudolf-Staline/House-Prices-Advanced-Regression-Techniques/blob/9dced9e93911ca36f99ac0436440734c08ed5089/projects/kaggle-house-prices/src/advanced_model.py

---

