import entries from "./entries.json";
import type { Work } from "./work";
import type { Locale } from "./architecture";
export type Domain = "data" | "software" | "science" | "finance";
export type Nature = "competition" | "personal" | "academic" | "professional";
export type Status = "prototype" | "research" | "ongoing" | "delivered";
export type Source = {
  label: string;
  href?: string;
  kind: "public" | "document" | "author";
};
export type Entry = {
  id: string;
  domain: Domain;
  nature: Nature;
  status: Status;
  sources: Source[];
  fr: Work;
  en: Work;
  role: Record<Locale, string>;
  decision: Record<Locale, string>;
};

export const labels = {
  fr: {
    domains: {
      data: "IA & données",
      software: "Logiciels & produits",
      science: "Sciences & ingénierie",
      finance: "Finance & risques",
    },
    natures: {
      competition: "Compétition",
      personal: "Projet personnel",
      academic: "Projet académique",
      professional: "Projet professionnel",
    },
    statuses: {
      prototype: "Prototype",
      research: "Expérimentation",
      ongoing: "En cours",
      delivered: "Livraison documentée",
    },
  },
  en: {
    domains: {
      data: "AI & data",
      software: "Software & products",
      science: "Science & engineering",
      finance: "Finance & risk",
    },
    natures: {
      competition: "Competition",
      personal: "Personal project",
      academic: "Academic project",
      professional: "Professional project",
    },
    statuses: {
      prototype: "Prototype",
      research: "Experimental",
      ongoing: "In progress",
      delivered: "Documented delivery",
    },
  },
};

const hiddenProjects = new Set([
  "horizon-planner", "ecc-laundry", "clarte", "expenses-tracker",
  "omed-scripture", "base", "abaqus-structures", "hyperglass",
  "omed-player", "anglais", "rudolfos", "lifeos", "aurora-player",
]);
export const catalogue = (entries as Entry[]).filter((entry) => !hiddenProjects.has(entry.id));
export const featured = ["automl", "risksim", "dossier-jaune", "waxal", "03", "geoai", "biohub", "01", "financial-stress", "neurogolf"];
export const majorProjects = featured.map(id => catalogue.find(e => e.id === id)).filter((e): e is Entry => Boolean(e));
export const getEntry = (id: string) => catalogue.find((p) => p.id === id);
const repo = (name: string, path = "") =>
  `https://github.com/Rudolf-Staline/${name}${path}`;
export type RecordedResult = {
  projectId: string;
  metric: string;
  value: number;
  scope:
    | "cross-validation"
    | "holdout"
    | "out-of-fold"
    | "historical-tests"
    | "out-of-sample";
  source: string;
  reproduced: false;
};
export const recordedResults: RecordedResult[] = [
  {
    projectId: "financial-stress",
    metric: "ROC AUC",
    value: 0.8851407782,
    scope: "cross-validation",
    source: repo(
      "financial-stress-prediction",
      "/blob/main/EXP005_metadata.json",
    ),
    reproduced: false,
  },
  {
    projectId: "financial-stress",
    metric: "ROC AUC",
    value: 0.8827088235,
    scope: "holdout",
    source: repo(
      "financial-stress-prediction",
      "/blob/main/EXP005_metadata.json",
    ),
    reproduced: false,
  },
  {
    projectId: "geoai",
    metric: "F1",
    value: 0.981493,
    scope: "out-of-fold",
    source: repo("GeoAi", "/blob/main/docs/FINAL_DELIVERY.md"),
    reproduced: false,
  },
  {
    projectId: "automl",
    metric: "Build Week tests",
    value: 393,
    scope: "historical-tests",
    source: repo("autonomous-automl", "/blob/main/IMPLEMENTATION_STATUS.md"),
    reproduced: false,
  },
  {
    projectId: "03",
    metric: "net expectancy R",
    value: -0.0371,
    scope: "out-of-sample",
    source: repo(
      "forex-supervised-scanner",
      "/blob/main/apps/forex-scanner/reports/real/edge_decomposition.json",
    ),
    reproduced: false,
  },
];
