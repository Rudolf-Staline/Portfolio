import { catalogue, getEntry } from "./data/catalogue";
import type { Locale } from "./data/architecture";
export const sections = {
  projects: ["projets", "projects"],
  research: ["recherche", "research"],
  journey: ["parcours", "background"],
  skills: ["competences", "skills"],
  awards: ["distinctions", "awards"],
  cv: ["cv", "cv"],
  contact: ["contact", "contact"],
} as const;
export type Section = keyof typeof sections;
const aliases: Record<string, string> = {
  "01": "pediappend",
  "02": "feux-intelligents",
  "03": "analyse-forex",
  "05": "solitons",
};
export const slug = (id: string) => aliases[id] || id;
export const homePath = (l: Locale) => (l === "en" ? "/en/" : "/");
export const sectionPath = (s: Section, l: Locale) =>
  `${homePath(l)}${sections[s][l === "fr" ? 0 : 1]}/`;
export const projectPath = (id: string, l: Locale) =>
  `${l === "en" ? "/en/projects/" : "/projets/"}${slug(id)}/`;
export const allRoutes = [
  "/",
  "/en/",
  ...Object.keys(sections).flatMap((s) =>
    (["fr", "en"] as const).map((l) => sectionPath(s as Section, l)),
  ),
  ...catalogue.flatMap((p) => [
    projectPath(p.id, "fr"),
    projectPath(p.id, "en"),
  ]),
];
export function routeFor(pathname: string) {
  const locale: Locale =
    pathname === "/en" || pathname.startsWith("/en/") ? "en" : "fr";
  const path = pathname.replace(/\/+$/, "") + "/";
  const project = catalogue.find((p) => projectPath(p.id, locale) === path);
  const section =
    (Object.keys(sections) as Section[]).find(
      (s) => sectionPath(s, locale) === path,
    ) || null;
  return {
    locale,
    id: project?.id || null,
    section,
    notFound: !project && !section && path !== homePath(locale),
  };
}
export function alternatePath(path: string, locale: Locale) {
  const r = routeFor(path);
  return r.id
    ? projectPath(r.id, locale)
    : r.section
      ? sectionPath(r.section, locale)
      : homePath(locale);
}
export const getWork = (l: Locale) => catalogue.map((p) => p[l]);
const names = {
  fr: {
    projects: "Projets",
    research: "Recherche & sciences",
    journey: "Parcours",
    skills: "Compétences",
    awards: "Distinctions",
    cv: "Curriculum vitæ",
    contact: "Contact",
  },
  en: {
    projects: "Projects",
    research: "Research & science",
    journey: "Background",
    skills: "Skills",
    awards: "Awards",
    cv: "Curriculum vitae",
    contact: "Contact",
  },
};
export function getMetadata(pathname: string) {
  const r = routeFor(pathname);
  const p = r.id ? getEntry(r.id)?.[r.locale] : null;
  const title = `${p?.title || (r.notFound ? "404" : r.section ? names[r.locale][r.section] : r.locale === "fr" ? "Ingénierie, modèles & expériences" : "Engineering, models & experiments")} | Rudolf Hounlete`;
  const description =
    p?.summary ||
    (r.locale === "fr"
      ? "Rudolf Hounlete, élève ingénieur généraliste à Centrale Casablanca. Modélisation, expérimentation et logiciels : projets, méthodes et résultats documentés."
      : "Rudolf Hounlete, generalist engineering student at Centrale Casablanca. Modelling, experiments and software: documented projects, methods and results.");
  return {
    ...r,
    title,
    description,
    image: "/share.png",
    path: r.notFound
      ? pathname
      : r.id
        ? projectPath(r.id, r.locale)
        : r.section
          ? sectionPath(r.section, r.locale)
          : homePath(r.locale),
  };
}
