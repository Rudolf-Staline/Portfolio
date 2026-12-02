import type { Locale } from "./architecture";
export type CVVersion = {
  id: string;
  language: Locale;
  title: Record<Locale, string>;
  status: "archive" | "current";
  files: { format: "PDF" | "HTML"; href: string }[];
};
// Only existing, reviewed documents. Adding a version requires no component changes.
export const cvVersions: CVVersion[] = [
  {
    id: "general-fr-current",
    language: "fr",
    title: {
      fr: "CV général · version actuelle",
      en: "General CV · current French version",
    },
    status: "current",
    files: [
      { format: "PDF", href: "/CV_Rudolf_HOUNLETE.pdf" },
      { format: "HTML", href: "/CV_Rudolf_HOUNLETE.html" },
    ],
  },
];
