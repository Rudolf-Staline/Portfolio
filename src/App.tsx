import { useEffect, useState } from "react";
import {
  catalogue,
  featured,
  getEntry,
  labels,
  type Entry,
} from "./data/catalogue";
import {
  projectPath,
  homePath,
  sectionPath,
  routeFor,
  alternatePath,
  type Section,
} from "./routes";
import type { Locale } from "./data/architecture";
import { contact } from "./data/profile";
import Architecture from "./components/Architecture";
import { cvVersions } from "./data/cvs";
import { portraitSet, portraitSizes, imageSet } from "./images";
const words = {
  fr: {
    projects: "Projets",
    research: "Recherche",
    journey: "Parcours",
    skills: "Compétences",
    awards: "Distinctions",
    cv: "CV",
    contact: "Contact",
  },
  en: {
    projects: "Projects",
    research: "Research",
    journey: "Background",
    skills: "Skills",
    awards: "Awards",
    cv: "CV",
    contact: "Contact",
  },
};
const t = (l: Locale, fr: string, en: string) => (l === "fr" ? fr : en);
const Arrow = () => <span aria-hidden="true">↗</span>;
function ProjectLink({
  id,
  locale,
  children,
  className = "",
}: {
  id: string;
  locale: Locale;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <a className={className} href={projectPath(id, locale)}>
      {children}
    </a>
  );
}
function Label({ children }: { children: React.ReactNode }) {
  return <p className="eyebrow">{children}</p>;
}
function PageHead({
  index,
  title,
  description,
}: {
  index: string;
  title: string;
  description: string;
}) {
  return (
    <header className="page-head">
      <Label>{index} / Rudolf Hounlete</Label>
      <h1>{title}</h1>
      <p className="lead">{description}</p>
    </header>
  );
}
const captures: Record<
  string,
  {
    src: string;
    caption: Record<Locale, string>;
    width: number;
    height: number;
  }
> = {
  risksim: {
    src: "/projects/risksim-dashboard.webp",
    width: 1440,
    height: 1100,
    caption: {
      fr: "RiskSim — capture sur un scénario de démonstration.",
      en: "RiskSim — screenshot of a demonstration scenario.",
    },
  },
  "01": {
    src: "/projects/pediappend-interface-symptomes.jpg",
    width: 1357,
    height: 932,
    caption: {
      fr: "PediAppend — interface du prototype académique.",
      en: "PediAppend — academic prototype interface.",
    },
  },
};
function EvidenceArt({ id, locale }: { id: string; locale: Locale }) {
  if (captures[id]) {
    const c = captures[id];
    return (
      <figure className="capture">
        <a
          href={c.src}
          aria-label={t(
            locale,
            "Ouvrir la capture en taille originale",
            "Open full-size screenshot",
          )}
        >
          <img
            src={c.src}
            srcSet={imageSet(id)}
            sizes="(max-width: 767px) 85vw, 65vw"
            alt={c.caption[locale]}
            width={c.width}
            height={c.height}
            loading="lazy"
          />
        </a>
        <figcaption>{c.caption[locale]}</figcaption>
      </figure>
    );
  }
  if (id === "financial-stress")
    return (
      <figure className="metric-figure">
        <Label>EXP005 / ROC AUC</Label>
        <div className="metric">
          <span>{t(locale, "Validation croisée", "Cross-validation")}</span>
          <strong>0.88514</strong>
          <div style={{ width: "88.514%" }} />
        </div>
        <div className="metric">
          <span>{t(locale, "Validation séparée", "Separate holdout")}</span>
          <strong>0.88271</strong>
          <div style={{ width: "88.271%" }} />
        </div>
        <p className="axis">
          0 <span>ROC AUC</span> 1
        </p>
        <figcaption>
          {t(
            locale,
            "Résultats locaux enregistrés · 257 variables · CV : σ = 0,00757. Échelle commune de 0 à 1.",
            "Recorded local results · 257 features · CV: σ = 0.00757. Shared scale from 0 to 1.",
          )}
        </figcaption>
      </figure>
    );
  if (id === "automl")
    return (
      <div className="method-art">
        <Label>
          {t(locale, "Architecture documentée", "Documented architecture")}
        </Label>
        <div className="pipeline">
          <span>CSV</span>
          <b>→</b>
          <span>{t(locale, "Contrôles", "Checks")}</span>
          <b>→</b>
          <span>{t(locale, "Plis", "Folds")}</span>
          <b>→</b>
          <span>{t(locale, "Rapport", "Report")}</span>
        </div>
        <p>scikit-learn / Optuna / SQLite</p>
        <small>
          {t(
            locale,
            "Prétraitement ajusté dans chaque pli.",
            "Preprocessing fitted inside each fold.",
          )}
        </small>
      </div>
    );
  return null;
}
function Row({
  entry,
  locale,
  number,
}: {
  entry: Entry;
  locale: Locale;
  number: number;
}) {
  const p = entry[locale];
  return (
    <article className="project-row">
      <span className="folio">{String(number).padStart(2, "0")}</span>
      <div>
        <span className="row-domain">
          {labels[locale].domains[entry.domain]}
        </span>
        <h2>
          <ProjectLink id={entry.id} locale={locale}>
            {p.title}
            <Arrow />
          </ProjectLink>
        </h2>
        <p>{p.summary}</p>
        <span className="row-tech">{p.stack.join(" · ")}</span>
      </div>
      <div className="row-meta">
        <span>{labels[locale].natures[entry.nature]}</span>
        <span>{labels[locale].statuses[entry.status]}</span>
      </div>
    </article>
  );
}
function Home({ locale: l }: { locale: Locale }) {
  return (
    <>
      <section className="hero">
        <div className="hero-top">
          <Label>{t(l, "Bénin → Casablanca", "Benin → Casablanca")}</Label>
          <span>
            {t(
              l,
              "Élève ingénieur · Promotion 2028",
              "Engineering student · Class of 2028",
            )}
          </span>
        </div>
        <div className="hero-layout">
          <div className="hero-copy">
            <h1>
              Rudolf
              <br />
              <em>
                Hounlete<span className="red">.</span>
              </em>
            </h1>
            <p className="hero-intro">
              {t(
                l,
                "Comprendre un problème. Construire un modèle. Le mettre à l’épreuve.",
                "Understand the problem. Build a model. Put it to the test.",
              )}
            </p>
            <p className="hero-description">
              {t(
                l,
                "À Centrale Casablanca, je relie mathématiques appliquées, expérimentation et développement logiciel. Des données au système qui les utilise, je m’intéresse autant à la méthode qu’au résultat.",
                "At Centrale Casablanca, I bring together applied mathematics, experimentation and software development. From data to the systems that use it, I care about how a result is obtained—and what it can actually support.",
              )}
            </p>
            <div className="actions">
              <a className="button" href={sectionPath("projects", l)}>
                {t(l, "Explorer mes travaux", "Explore my work")} <Arrow />
              </a>
              <a className="text-link" href={sectionPath("journey", l)}>
                {t(l, "Mon parcours", "My background")} →
              </a>
            </div>
          </div>
          <figure className="portrait">
            <div className="portrait-mat">
              <img
                src="/images/portrait.webp"
                srcSet={portraitSet}
                sizes={portraitSizes}
                width="1000"
                height="1000"
                alt="Rudolf Hounlete"
              />
            </div>
            <figcaption>
              <span>01 — {t(l, "En chemin", "A work in progress")}</span>
              <span>
                {t(l, "Ingénierie généraliste", "Generalist engineering")}
              </span>
            </figcaption>
          </figure>
        </div>
        <div className="hero-fields">
          <span>{t(l, "Mathématiques & données", "Mathematics & data")}</span>
          <span>{t(l, "Logiciels & produits", "Software & products")}</span>
          <span>{t(l, "Physique & simulation", "Physics & simulation")}</span>
        </div>
      </section>
      <aside
        className="competition-note"
        aria-label={t(l, "Repères de compétition", "Competition highlights")}
      >
        <span>{t(l, "Résultats déclarés", "Author-reported results")}</span>
        <p>
          <strong>2 / 77</strong> African Credit Scoring{" "}
          <span aria-hidden="true">·</span> <strong>4 / 262</strong> Financial
          Stress
        </p>
        <a className="text-link" href={sectionPath("awards", l)}>
          {t(l, "Distinctions & sources", "Awards & sources")} ↗
        </a>
      </aside>
      <section className="selection">
        <div className="section-heading">
          <div>
            <Label>01 / {t(l, "Sélection", "Selected work")}</Label>
            <h2>
              {t(l, "Des problèmes concrets,", "Real problems,")}
              <br />
              <em>
                {t(
                  l,
                  "plusieurs façons de penser.",
                  "different ways of thinking.",
                )}
              </em>
            </h2>
          </div>
          <a className="text-link" href={sectionPath("projects", l)}>
            {t(l, "Tous les projets", "All projects")} ({catalogue.length}) ↗
          </a>
        </div>
        <div className="feature-main">
          <div className="feature-visual">
            <EvidenceArt id="risksim" locale={l} />
          </div>
          <div className="feature-copy">
            <Label>
              01 / {t(l, "Simulation · Stage", "Simulation · Internship")}
            </Label>
            <h3>
              <ProjectLink id="risksim" locale={l}>
                RiskSim <Arrow />
              </ProjectLink>
            </h3>
            <p className="feature-deck">
              {t(
                l,
                "Donner une forme lisible à l’incertitude.",
                "Making uncertainty understandable.",
              )}
            </p>
            <p>
              {t(
                l,
                "Un registre de risques, des scénarios de coûts, une interface pour comparer les hypothèses. Un travail en binôme où j’ai pris en charge la restitution et l’outil autour du moteur.",
                "A risk register, cost scenarios and an interface for comparing assumptions. Built in a pair, with my contribution focused on the analysis interface and the application around the engine.",
              )}
            </p>
            <ProjectLink id="risksim" locale={l} className="text-link">
              {t(l, "Lire l’étude", "Read the case study")} →
            </ProjectLink>
          </div>
        </div>
        <div className="feature-pair">
          {["financial-stress", "automl"].map((id, i) => {
            const p = getEntry(id)![l];
            return (
              <article key={id}>
                <EvidenceArt id={id} locale={l} />
                <Label>
                  0{i + 2} /{" "}
                  {t(l, "Modélisation & validation", "Modelling & validation")}
                </Label>
                <h3>
                  <ProjectLink id={id} locale={l}>
                    {p.title}
                    <Arrow />
                  </ProjectLink>
                </h3>
                <p>{p.summary}</p>
              </article>
            );
          })}
        </div>
        <div className="selected-index">
          {featured
            .slice(4)
            .concat("dossier-jaune")
            .map((id, i) => (
              <Row key={id} entry={getEntry(id)!} locale={l} number={i + 4} />
            ))}
        </div>
      </section>
      <section className="manifesto">
        <Label>02 / {t(l, "Une démarche", "An approach")}</Label>
        <h2>
          {t(l, "Un résultat a de la valeur", "A result matters")}
          <br />
          <em>
            {t(
              l,
              "quand on connaît ses limites.",
              "when its limits are understood.",
            )}
          </em>
        </h2>
        <div>
          <p>
            {t(
              l,
              "Une stratégie Forex rejetée après évaluation, un protocole revu pour éviter une fuite de données, un modèle simple conservé après comparaison : ces décisions font aussi partie du travail d’ingénieur.",
              "Rejecting a Forex strategy after evaluation, revising a protocol to prevent leakage, keeping a simpler model after comparison: these decisions are part of engineering too.",
            )}
          </p>
          <a className="text-link" href={sectionPath("research", l)}>
            {t(
              l,
              "Notes, méthodes & expériences",
              "Notes, methods & experiments",
            )}{" "}
            ↗
          </a>
        </div>
      </section>
    </>
  );
}
function Catalogue({ locale: l }: { locale: Locale }) {
  const [query, setQuery] = useState(""),
    [domain, setDomain] = useState(""),
    [nature, setNature] = useState(""),
    [status, setStatus] = useState("");
  const normalize = (s: string) =>
    s
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase();
  const filtered = catalogue.filter(
    (e) =>
      (!domain || e.domain === domain) &&
      (!nature || e.nature === nature) &&
      (!status || e.status === status) &&
      normalize([e[l].title, e[l].summary, ...e[l].stack].join(" ")).includes(
        normalize(query),
      ),
  );
  const reset = () => {
    setQuery("");
    setDomain("");
    setNature("");
    setStatus("");
  };
  return (
    <>
      <PageHead
        index="01"
        title={t(l, "Index des travaux.", "An index of work.")}
        description={t(
          l,
          "Modèles, logiciels, expériences : un parcours à travers les problèmes que j’ai étudiés et les outils que j’ai construits.",
          "Models, software and experiments: explore the problems I have investigated and the tools I have built.",
        )}
      />
      <section className="catalogue">
        <noscript>
          <p className="note">
            {t(
              l,
              "Le catalogue complet reste disponible. Activez JavaScript pour utiliser la recherche et les filtres.",
              "The full catalogue is available. Enable JavaScript to use search and filters.",
            )}
          </p>
        </noscript>
        <div className="filters">
          <label className="search-label">
            {t(l, "Rechercher", "Search")}
            <input
              type="search"
              placeholder={t(
                l,
                "Un sujet, un projet, une technologie…",
                "A topic, project or technology…",
              )}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </label>
          {(
            [
              [
                "domain",
                labels[l].domains,
                domain,
                setDomain,
                t(l, "Domaine", "Domain"),
              ],
              [
                "nature",
                labels[l].natures,
                nature,
                setNature,
                t(l, "Nature", "Type"),
              ],
              [
                "status",
                labels[l].statuses,
                status,
                setStatus,
                t(l, "État", "Status"),
              ],
            ] as const
          ).map(([id, options, value, set, label]) => (
            <label key={id}>
              {label}
              <select
                aria-label={label}
                value={value}
                onChange={(e) => set(e.target.value)}
              >
                <option value="">{t(l, "Tous", "All")}</option>
                {Object.entries(options).map(([k, v]) => (
                  <option key={k} value={k}>
                    {v}
                  </option>
                ))}
              </select>
            </label>
          ))}
        </div>
        <div className="catalogue-meta">
          <p role="status" aria-live="polite">
            {filtered.length} {t(l, "projets", "projects")} / {catalogue.length}
          </p>
          <button className="link-button" onClick={reset}>
            {t(l, "Réinitialiser", "Reset filters")} ↺
          </button>
        </div>
        {filtered.length ? (
          filtered.map((e) => (
            <Row
              key={e.id}
              entry={e}
              locale={l}
              number={catalogue.indexOf(e) + 1}
            />
          ))
        ) : (
          <div className="empty">
            <h2>
              {t(
                l,
                "Aucun projet pour cette recherche.",
                "No projects match your search.",
              )}
            </h2>
            <p>
              {t(
                l,
                "Essayez un autre mot ou retirez un filtre.",
                "Try another term or remove a filter.",
              )}
            </p>
            <button className="button" onClick={reset}>
              {t(l, "Voir tous les projets", "Show all projects")}
            </button>
          </div>
        )}
      </section>
    </>
  );
}
function Study({ entry: e, locale: l }: { entry: Entry; locale: Locale }) {
  const p = e[l];
  const next = catalogue[(catalogue.indexOf(e) + 1) % catalogue.length];
  return (
    <article className="study">
      <a className="back-link" href={sectionPath("projects", l)}>
        ← {t(l, "Index des travaux", "Project index")}
      </a>
      <header className="study-head">
        <Label>
          {labels[l].domains[e.domain]} / {labels[l].natures[e.nature]}
        </Label>
        <h1>
          {p.title}
          <span className="red">.</span>
        </h1>
        <p className="lead">{p.summary}</p>
        <div className="study-meta">
          <span>{labels[l].statuses[e.status]}</span>
          {p.period && <span>{p.period}</span>}
          <span>{p.stack.join(" / ")}</span>
        </div>
      </header>
      <div className="study-layout">
        <aside className="study-nav">
          <Label>{t(l, "Dans cette étude", "In this study")}</Label>
          <a href="#context">01 — {t(l, "Contexte", "Context")}</a>
          <a href="#method">02 — {t(l, "Méthode", "Method")}</a>
          <a href="#results">
            03 — {t(l, "Résultats & limites", "Results & limits")}
          </a>
          <a href="#sources">04 — {t(l, "Sources", "Sources")}</a>
        </aside>
        <div className="study-body">
          <section id="context">
            <Label>01 / {t(l, "Le problème", "The problem")}</Label>
            <h2>
              {t(l, "Du contexte à la question.", "From context to question.")}
            </h2>
            <p className="large-copy">{p.problem || p.summary}</p>
            <h3>{t(l, "Contribution", "Contribution")}</h3>
            <p>{e.role[l]}</p>
          </section>
          <EvidenceArt id={e.id} locale={l} />
          <section id="method" className="study-prose">
            <Label>02 / {t(l, "Méthode & choix", "Method & decisions")}</Label>
            <h2>
              {t(
                l,
                "Comment le travail a été mené.",
                "How the work was approached.",
              )}
            </h2>
            {p.paragraphs
              .filter(
                (s) => ![p.summary, p.method, p.result, p.problem].includes(s),
              )
              .map((s, i) => (
                <p key={i}>{s}</p>
              ))}
            <div className="decision">
              <h3>{t(l, "Le choix technique", "The technical choice")}</h3>
              <p>{p.method}</p>
            </div>
          </section>
          <Architecture id={e.id} locale={l} />
          <section id="results" className="result-section">
            <Label>
              03 /{" "}
              {t(l, "Ce que l’on peut conclure", "What the evidence supports")}
            </Label>
            <h2>{t(l, "Résultats & limites.", "Results & limitations.")}</h2>
            <p className="large-copy">{p.result}</p>
            <div className="limit">
              <h3>
                {t(
                  l,
                  "Limites et suite du travail",
                  "Limitations and next steps",
                )}
              </h3>
              <p>
                {p.note ||
                  t(
                    l,
                    "Le fonctionnement décrit est documenté ; aucune mesure d’adoption ou de performance en production n’est établie.",
                    "The described implementation is documented; production performance or adoption has not been established.",
                  )}
              </p>
            </div>
          </section>
          <section id="sources" className="sources">
            <Label>
              04 / {t(l, "Pièces de référence", "Reference material")}
            </Label>
            <h2>{t(l, "Revenir aux sources.", "Back to the sources.")}</h2>
            <ul>
              {e.sources.map((s, i) => (
                <li key={i}>
                  {s.href ? (
                    <a href={s.href}>
                      {s.label} <Arrow />
                    </a>
                  ) : (
                    <span>{s.label}</span>
                  )}
                  <small>
                    {s.kind === "public"
                      ? t(
                          l,
                          "Source publique inspectée",
                          "Public source inspected",
                        )
                      : s.kind === "author"
                        ? t(l, "Déclaration de l’auteur", "Author-reported")
                        : t(
                            l,
                            "Document local consulté · non redistribué",
                            "Local document reviewed · not redistributed",
                          )}
                  </small>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
      <div className="next-study">
        <span>{t(l, "Poursuivre l’exploration", "Continue exploring")}</span>
        <ProjectLink id={next.id} locale={l}>
          {next[l].title} →
        </ProjectLink>
      </div>
    </article>
  );
}
function ScienceDemo({ locale: l }: { locale: Locale }) {
  const [speed, setSpeed] = useState(1),
    [position, setPosition] = useState(0);
  const points = Array.from({ length: 121 }, (_, i) => {
    const x = -12 + i / 5;
    const u =
      speed / 2 / Math.cosh((Math.sqrt(speed) / 2) * (x - position)) ** 2;
    return `${40 + i * 5},${225 - u * 85}`;
  }).join(" ");
  return (
    <section className="science-demo">
      <div>
        <Label>
          {t(l, "Démonstration pédagogique", "Educational demonstration")}
        </Label>
        <h2>
          {t(l, "Une onde qui garde sa forme.", "A wave that holds its shape.")}
        </h2>
        <p>
          {t(
            l,
            "Profil analytique d’un soliton de l’équation KdV normalisée. Les paramètres modifient amplitude, largeur et position. Ce tracé n’est ni une mesure du montage électrique ni une reproduction de LTspice.",
            "An analytical soliton of the normalised KdV equation. The controls change amplitude, width and position. This is neither a measurement from the electrical setup nor an LTspice result.",
          )}
        </p>
        <p
          className="formula"
          aria-label={t(
            l,
            "u de x t égale c sur deux fois sécante hyperbolique au carré de racine de c sur deux fois x moins c t",
            "u of x t equals c over two times hyperbolic secant squared of square root c over two times x minus c t",
          )}
        >
          u(x,t) = c/2 · sech²[√c/2 · (x − ct)]
        </p>
      </div>
      <div>
        <svg
          viewBox="0 0 680 270"
          role="img"
          aria-label={t(
            l,
            "Profil analytique illustratif d’un soliton",
            "Illustrative analytical soliton profile",
          )}
        >
          <path
            d="M40 20V225H650"
            fill="none"
            stroke="currentColor"
            opacity=".3"
          />
          <polyline
            points={points}
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
          />
          <text x="645" y="250">
            x
          </text>
          <text x="12" y="28">
            u
          </text>
          <text x="40" y="247">
            −12
          </text>
          <text x="337" y="247">
            0
          </text>
          <text x="620" y="247">
            12
          </text>
          <text x="6" y="185">
            0.5
          </text>
          <text x="6" y="100">
            1.5
          </text>
        </svg>
        <div className="demo-controls">
          <label>
            c = {speed.toFixed(1)}
            <input
              type="range"
              min="0.4"
              max="3"
              step="0.1"
              value={speed}
              onChange={(e) => setSpeed(+e.target.value)}
            />
          </label>
          <label>
            {t(l, "Position", "Position")} = {position}
            <input
              type="range"
              min="-7"
              max="7"
              step="1"
              value={position}
              onChange={(e) => setPosition(+e.target.value)}
            />
          </label>
        </div>
      </div>
    </section>
  );
}
function Research({ locale: l }: { locale: Locale }) {
  const ids = [
    "05",
    "abaqus-structures",
    "name-that-llm",
    "03",
    "geoai",
    "hotosm",
    "obscura",
    "climate-risk-health",
    "biohub",
  ];
  return (
    <>
      <PageHead
        index="02"
        title={t(l, "Le goût de vérifier.", "An instinct to verify.")}
        description={t(
          l,
          "Notes expérimentales, simulations et protocoles. Des travaux en cours d’apprentissage et de recherche, sans les présenter comme des publications évaluées par les pairs.",
          "Experimental notes, simulations and protocols. Work developed through study and investigation, not presented as peer-reviewed publications.",
        )}
      />
      <ScienceDemo locale={l} />
      <div className="research-heading">
        <h2>{t(l, "Cahiers d’expérimentation", "Experimental notebooks")}</h2>
        <p>
          {t(
            l,
            "Chaque étude distingue méthode, observations et limites.",
            "Each study separates method, observations and limitations.",
          )}
        </p>
      </div>
      {ids.map((id, i) => (
        <Row key={id} entry={getEntry(id)!} locale={l} number={i + 1} />
      ))}
    </>
  );
}
function Journey({ locale: l }: { locale: Locale }) {
  const entries =
    l === "fr"
      ? [
          [
            "2025 → 2028",
            "École Centrale Casablanca",
            "Cycle ingénieur généraliste",
            "J’approfondis la modélisation et la conception de systèmes, de l’expérimentation physique aux applications numériques.",
            "05",
          ],
          [
            "Juil. → août 2026",
            "CHOUBEL CONSULTING",
            "Stage · Développement logiciel",
            "RiskSim, réalisé en binôme avec Daniel Awaga : registre Excel, restitution des simulations, interface React et distribution Windows.",
            "risksim",
          ],
          [
            "2022 → 2025",
            "IMSP · Bénin",
            "Formation en TIC et mathématiques",
            "Une formation en technologies de l’information et de la communication, complétée par une formation en classes préparatoires scientifiques.",
            "",
          ],
        ]
      : [
          [
            "2025 → 2028",
            "École Centrale Casablanca",
            "Generalist engineering degree",
            "Developing modelling and system design skills, from physical experiments to software applications.",
            "05",
          ],
          [
            "July → August 2026",
            "CHOUBEL CONSULTING",
            "Software development internship",
            "RiskSim, built with Daniel Awaga: Excel register, simulation analysis, React interface and Windows packaging.",
            "risksim",
          ],
          [
            "2022 → 2025",
            "IMSP · Benin",
            "ICT and mathematics",
            "A background in information and communication technology, alongside scientific preparatory studies.",
            "",
          ],
        ];
  return (
    <>
      <PageHead
        index="03"
        title={t(l, "Du Bénin à Casablanca.", "From Benin to Casablanca.")}
        description={t(
          l,
          "Un parcours généraliste, avec les mathématiques comme point de départ et la construction d’outils comme terrain d’application.",
          "A generalist path, with mathematics as a starting point and building tools as a way to put ideas into practice.",
        )}
      />
      <div className="journey-intro">
        <img
          src="/images/portrait.webp"
          alt="Rudolf Hounlete"
          width="1000"
          height="1000"
          loading="lazy"
        />
        <p>
          {t(
            l,
            "Je ne sépare pas la compréhension d’un problème de la façon dont une solution sera utilisée. Mon parcours me fait passer du modèle au code, de la mesure à l’interface, en gardant une même exigence de vérification.",
            "I see understanding a problem and designing how its solution will be used as connected tasks. My work moves between models and code, measurements and interfaces, with the same attention to verification.",
          )}
        </p>
      </div>
      <div className="timeline">
        {entries.map(([date, name, sub, body, id]) => (
          <article key={name}>
            <span className="timeline-date">{date}</span>
            <div>
              <Label>{sub}</Label>
              <h2>{name}</h2>
              <p>{body}</p>
              {id && (
                <ProjectLink id={id} locale={l} className="text-link">
                  {t(l, "Voir le travail associé", "Explore related work")} ↗
                </ProjectLink>
              )}
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
const capacities = [
  {
    fr: [
      "Modéliser et comparer",
      "Transformer une question en hypothèses, choisir une représentation et mesurer ce qu’un changement apporte.",
    ],
    en: [
      "Model and compare",
      "Turn a question into hypotheses, choose a representation and measure what a change contributes.",
    ],
    ids: ["financial-stress", "geoai", "name-that-llm"],
    tech: "Python · LightGBM · PyTorch · scikit-learn",
  },
  {
    fr: [
      "Évaluer sans se tromper de question",
      "Définir les partitions, repérer les fuites et distinguer un score local d’un résultat de compétition.",
    ],
    en: [
      "Evaluate the right question",
      "Define partitions, identify leakage and distinguish local metrics from competition outcomes.",
    ],
    ids: ["automl", "03", "hotosm"],
    tech: "GroupKFold · Optuna · Pytest · Validation walk-forward",
  },
  {
    fr: [
      "Construire des logiciels utilisables",
      "Séparer logique métier, stockage et interface ; rendre les erreurs et les décisions compréhensibles.",
    ],
    en: [
      "Build usable software",
      "Separate domain logic, storage and interface; make errors and decisions understandable.",
    ],
    ids: ["risksim", "dossier-jaune", "horizon-planner", "base"],
    tech: "React · TypeScript · FastAPI · PostgreSQL",
  },
  {
    fr: [
      "Relier simulation et système physique",
      "Instrumenter, traiter un signal et confronter un modèle à ses conditions de mesure.",
    ],
    en: [
      "Connect simulation and physical systems",
      "Instrument, process signals and compare a model with its measurement conditions.",
    ],
    ids: ["05", "02"],
    tech: "LTspice · Python · Raspberry Pi · YOLOv8",
  },
];
function Skills({ locale: l }: { locale: Locale }) {
  return (
    <>
      <PageHead
        index="04"
        title={t(l, "Des capacités en pratique.", "Capabilities in practice.")}
        description={t(
          l,
          "Les technologies sont des moyens. Voici les problèmes sur lesquels je les ai utilisées, avec les projets qui permettent d’en juger.",
          "Technologies are tools. These are the problems I have used them on, with projects that show the work.",
        )}
      />
      <div className="capacities">
        {capacities.map((c, i) => (
          <section key={i}>
            <span className="big-number">0{i + 1}</span>
            <div>
              <h2>{c[l][0]}</h2>
              <p>{c[l][1]}</p>
              <p className="tech-line">{c.tech}</p>
              <ul>
                {c.ids.map((id) => (
                  <li key={id}>
                    <ProjectLink id={id} locale={l}>
                      {getEntry(id)![l].title} ↗
                    </ProjectLink>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ))}
      </div>
      <p className="note">
        {t(
          l,
          "Cette liste décrit des usages documentés, pas des niveaux de maîtrise certifiés. Les outils expérimentés ponctuellement sont indiqués dans leurs études de cas.",
          "This list describes documented use, not certified proficiency. Tools explored on individual projects are listed in their case studies.",
        )}
      </p>
    </>
  );
}
function Awards({ locale: l }: { locale: Locale }) {
  const rows = [
    [
      "credit",
      "2 / 77",
      "Zindi",
      t(l, "Classement déclaré", "Reported ranking"),
    ],
    [
      "financial-stress",
      "4 / 262",
      "Zindi",
      t(l, "Classement privé déclaré", "Reported private ranking"),
    ],
    [
      "neurogolf",
      "220 / 2 963",
      "Kaggle",
      t(l, "Bronze déclaré", "Reported bronze"),
    ],
    ["geoai", "Bronze", "Zindi", t(l, "Médaille déclarée", "Reported medal")],
    ["waxal", "Bronze", "Zindi", t(l, "Médaille déclarée", "Reported medal")],
  ];
  return (
    <>
      <PageHead
        index="05"
        title={t(l, "Résultats de compétition.", "Competition results.")}
        description={t(
          l,
          "Des défis de crédit, de raisonnement, d’observation satellitaire et de reconnaissance vocale.",
          "Challenges in credit risk, reasoning, satellite observation and speech recognition.",
        )}
      />
      <div className="verification-note">
        <strong>
          {t(l, "Provenance des classements", "Leaderboard provenance")}
        </strong>
        <p>
          {t(
            l,
            "Les résultats ci-dessous sont ceux déclarés par Rudolf Hounlete et documentés dans son CV. Leur rattachement à un profil nominatif Kaggle ou Zindi n’a pas pu être vérifié indépendamment. Les scores expérimentaux des dépôts sont présentés séparément dans les études.",
            "The results below are reported by Rudolf Hounlete and recorded in his CV. Their connection to a named Kaggle or Zindi profile could not be independently verified. Repository experiment metrics are presented separately in the case studies.",
          )}
        </p>
      </div>
      <div className="awards">
        {rows.map(([id, rank, platform, note]) => (
          <article key={id}>
            <span className="award-rank">{rank}</span>
            <div>
              <Label>
                {platform} / {note}
              </Label>
              <h2>
                <ProjectLink id={id} locale={l}>
                  {getEntry(id)![l].title} ↗
                </ProjectLink>
              </h2>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
function CV({ locale: l }: { locale: Locale }) {
  return (
    <>
      <PageHead
        index="06"
        title="Curriculum vitæ."
        description={t(
          l,
          "Une version française existante, disponible en PDF et en format modifiable.",
          "The existing French CV, available as a PDF and an editable document.",
        )}
      />
      <div className="cv-layout">
        <div className="cv-cover">
          <span>R / H</span>
          <h2>
            Rudolf
            <br />
            <em>Hounlete.</em>
          </h2>
          <p>
            {t(
              l,
              "Élève ingénieur généraliste",
              "Generalist engineering student",
            )}
            <br />
            Centrale Casablanca · 2028
          </p>
          <small>
            {t(
              l,
              "Aperçu typographique · le fichier original est conservé",
              "Typographic cover · original file preserved",
            )}
          </small>
        </div>
        <div>
          <h2>
            {t(l, "Le parcours, à emporter.", "The background, to take away.")}
          </h2>
          <p>
            {t(
              l,
              "Ce CV est une archive du document disponible au début de la refonte. Il décrit une sélection de 14 projets ; le catalogue du site est plus étendu et reflète les corrections de l’audit.",
              "This CV is the document available at the start of the redesign. It covers 14 selected projects; the website catalogue is broader and incorporates the audit corrections.",
            )}
          </p>
          <p className="note">
            {t(
              l,
              "Le document conserve un ancien lien de portfolio et le jalon historique de 393 tests AutoML. Les classements y sont déclaratifs. Aucune version anglaise ou spécialisée fictive n’est proposée.",
              "The document retains an earlier portfolio URL and the historical 393-test AutoML milestone. Rankings are author-reported. No invented English or specialised version is offered.",
            )}
          </p>
          {cvVersions.map((cv) => (
            <section
              className="download-list"
              key={cv.id}
              aria-label={cv.title[l]}
            >
              {cv.files.map((file) => (
                <div key={file.format}>
                  {file.format === "PDF" && (
                    <a href={file.href}>
                      {t(l, "Consulter le PDF français", "View the French PDF")}{" "}
                      <Arrow />
                    </a>
                  )}
                  <a href={file.href} download>
                    {t(l, "Télécharger", "Download")} {file.format} ↓
                  </a>
                </div>
              ))}
            </section>
          ))}
        </div>
      </div>
    </>
  );
}
function Contact({ locale: l }: { locale: Locale }) {
  const [message, setMessage] = useState("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(contact.email);
      setMessage(t(l, "Adresse copiée.", "Address copied."));
    } catch {
      setMessage(
        t(
          l,
          "Copie indisponible : sélectionnez l’adresse ci-dessous.",
          "Copy unavailable: select the address below.",
        ),
      );
    }
  }
  return (
    <>
      <PageHead
        index="07"
        title={t(l, "Entrons en conversation.", "Let’s start a conversation.")}
        description={t(
          l,
          "Un projet d’ingénierie, une question de recherche, un stage ou une collaboration : vous pouvez me joindre directement.",
          "An engineering project, a research question, an internship or a collaboration: get in touch directly.",
        )}
      />
      <section className="contact-panel">
        <Label>E-mail</Label>
        <a className="email" href={`mailto:${contact.email}`}>
          {contact.email}
          <Arrow />
        </a>
        <button className="link-button" onClick={copy}>
          {t(l, "Copier l’adresse", "Copy address")}
        </button>
        <p role="status" aria-live="polite">
          {message}
        </p>
        <div className="contact-links">
          <a href="https://github.com/Rudolf-Staline">
            GitHub / Rudolf-Staline <Arrow />
          </a>
          <a href={sectionPath("cv", l)}>
            {t(l, "Consulter le CV", "View CV")} <Arrow />
          </a>
        </div>
        <p>
          {t(
            l,
            "Casablanca, Maroc · Originaire du Bénin",
            "Casablanca, Morocco · Originally from Benin",
          )}
        </p>
      </section>
    </>
  );
}
export default function App({ pathname }: { pathname: string }) {
  const r = routeFor(pathname),
    l = r.locale;
  useEffect(() => {
    if (window.location.hash.startsWith("#projet/")) {
      const id = window.location.hash.slice(8);
      if (getEntry(id)) window.location.replace(projectPath(id, l));
    } else {
      const map: Record<string, Section> = {
        projets: "projects",
        competences: "skills",
        parcours: "journey",
        contact: "contact",
        distinctions: "awards",
      };
      const s = map[window.location.hash.slice(1)];
      if (s && pathname === homePath(l))
        window.location.replace(sectionPath(s, l));
    }
  }, [l, pathname]);
  let content: React.ReactNode;
  if (r.notFound)
    content = (
      <>
        <PageHead
          index="404"
          title={t(l, "Cette page manque à l’appel.", "This page is missing.")}
          description={t(
            l,
            "Le lien a peut-être changé. Retrouvez tous les travaux dans le catalogue.",
            "The link may have changed. Find all the work in the project catalogue.",
          )}
        />
        <a className="button" href={sectionPath("projects", l)}>
          {words[l].projects} →
        </a>
      </>
    );
  else if (r.id) content = <Study entry={getEntry(r.id)!} locale={l} />;
  else
    switch (r.section) {
      case "projects":
        content = <Catalogue locale={l} />;
        break;
      case "research":
        content = <Research locale={l} />;
        break;
      case "journey":
        content = <Journey locale={l} />;
        break;
      case "skills":
        content = <Skills locale={l} />;
        break;
      case "awards":
        content = <Awards locale={l} />;
        break;
      case "cv":
        content = <CV locale={l} />;
        break;
      case "contact":
        content = <Contact locale={l} />;
        break;
      default:
        content = <Home locale={l} />;
    }
  return (
    <>
      <a className="skip" href="#main">
        {t(l, "Aller au contenu", "Skip to content")}
      </a>
      <header className="site-header">
        <a
          className="brand"
          href={homePath(l)}
          aria-label={t(
            l,
            "r/h. — Rudolf Hounlete — accueil",
            "r/h. — Rudolf Hounlete — home",
          )}
        >
          r<span className="brand-slash">/</span>h<span className="red">.</span>
        </a>
        <nav
          className="desktop-nav"
          aria-label={t(l, "Navigation principale", "Main navigation")}
        >
          {(["projects", "research", "journey"] as Section[]).map((s) => (
            <a
              key={s}
              aria-current={r.section === s ? "page" : undefined}
              href={sectionPath(s, l)}
            >
              {words[l][s]}
            </a>
          ))}
        </nav>
        <div className="header-end">
          <a
            className="language"
            href={alternatePath(pathname, l === "fr" ? "en" : "fr")}
            hrefLang={l === "fr" ? "en" : "fr"}
            lang={l === "fr" ? "en" : "fr"}
            aria-label={l === "fr" ? "Read in English" : "Lire en français"}
          >
            {l === "fr" ? "EN" : "FR"}
          </a>
          <a className="header-contact" href={sectionPath("contact", l)}>
            Contact <Arrow />
          </a>
          <details className="menu">
            <summary aria-label={t(l, "Toutes les rubriques", "All sections")}>
              <span>{t(l, "Menu", "Menu")}</span>
              <span aria-hidden="true">＋</span>
            </summary>
            <nav aria-label={t(l, "Toutes les pages", "All pages")}>
              {(Object.keys(words[l]) as Section[]).map((s) => (
                <a key={s} href={sectionPath(s, l)}>
                  {words[l][s]} <Arrow />
                </a>
              ))}
            </nav>
          </details>
        </div>
      </header>
      <main id="main" className={r.id ? "wrap main-study" : "wrap"}>
        {content}
      </main>
      <footer className="site-footer">
        <div className="footer-title">
          <p>
            {t(l, "La suite se construit", "There is more to build")}
            <br />
            <em>{t(l, "à plusieurs.", "together.")}</em>
          </p>
          <a
            href={sectionPath("contact", l)}
            className="footer-arrow"
            aria-label={words[l].contact}
          >
            ↗
          </a>
        </div>
        <div className="footer-bottom">
          <a className="footer-name" href={homePath(l)}>
            Rudolf Hounlete<span className="red">.</span>
          </a>
          <nav
            aria-label={t(l, "Navigation de pied de page", "Footer navigation")}
          >
            {(["skills", "awards", "cv", "contact"] as Section[]).map((s) => (
              <a key={s} href={sectionPath(s, l)}>
                {words[l][s]}
              </a>
            ))}
            <a href="https://github.com/Rudolf-Staline">GitHub ↗</a>
          </nav>
          <span>© 2026</span>
        </div>
      </footer>
    </>
  );
}
