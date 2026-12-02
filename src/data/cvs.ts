import type { Locale } from "./architecture";
export type CVVersion = {
  id: string;
  language: Locale;
  title: Record<Locale, string>;
  status: "current" | "current";
  files: { format: "PDF" | "DOCX"; href: string }[];
};
// Only existing, reviewed documents. Adding a version requires no component changes.
export const cvVersions: CVVersion[] = [
  {
    id: "general-fr-existing",
    language: "fr",
    title: {
      fr: "CV général · version actualisée",
      en: "General CV · updated French version",
    },
    status: "archive",
    files: [
      { format: "PDF", href: "/CV_Rudolf_HOUNLETE.pdf" },
      { format: "DOCX", href: "/CV_Rudolf_HOUNLETE.docx" },
    ],
  },
];
