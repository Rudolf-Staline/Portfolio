export type ProjectVisual = {
  src: string
  alt: string
  caption: string
  kind: 'capture' | 'generated'
  width: number
  height: number
}

const generated = (file: string, alt: string): ProjectVisual => ({
  src: `/projects/generated/${file}.webp`, alt,
  caption: 'Image générée pour évoquer le sujet du projet.',
  kind: 'generated', width: 1536, height: 1024,
})

const contextual = (file: string, alt: string): ProjectVisual => ({src: `/projects/context/${file}.jpg`, alt, caption: 'Illustration générée par IA ; scène fictive.', kind: 'generated', width: 1662, height: 928})

export const projectVisuals: Record<string, ProjectVisual> = {
  'waxal-modular': contextual('asr-diagram', 'Illustration de discussion autour d’un schéma logiciel.'),
  'fongbe-asr': contextual('asr-context', 'Illustration fictive de collecte audio.'),
  risksim: {
    src: '/projects/risksim-dashboard.webp',
    alt: 'Interface RiskSim : registre des risques, distribution simulée des coûts et indicateurs de réserve.',
    caption: 'Capture de RiskSim sur un scénario de démonstration.',
    kind: 'capture', width: 1440, height: 1100,
  },
  'dossier-jaune': {
    src: '/projects/dossier-jaune.jpg',
    alt: 'Prototype Dossier Jaune avec navigation des documents d’une commande textile.',
    caption: 'Capture du prototype initial, alors nommé Framatex.',
    kind: 'capture', width: 1336, height: 752,
  },
  '01': {
    src: '/projects/pediappend-interface-symptomes.jpg',
    alt: 'Formulaire de symptômes et paramètres du prototype académique PediAppend.',
    caption: 'Capture de l’interface du prototype académique PediAppend.',
    kind: 'capture', width: 1357, height: 932,
  },
  'neurogolf': generated('neurogolf', 'Cubes colorés composant un puzzle de raisonnement sur une grille sombre.'),
  'credit': generated('credit', 'Balance en laiton, pièces et dossiers de crédit sous une lumière chaude.'),
  'financial-stress': generated('financial-stress', 'Six colonnes de verre ambré évoquant une évolution financière.'),
  'geoai': contextual('geoai-team', 'Illustration d’un travail sur des données géospatiales.'),
  'waxal': contextual('asr-design', 'Illustration d’une discussion sur une architecture de reconnaissance vocale.'),
  'automl': contextual('automl-team', 'Illustration d’une équipe analysant des modèles et graphiques.'),
  'churn-dashboard': generated('churn-dashboard', 'Un personnage ambré se détache d’un groupe de silhouettes en verre.'),
  'biohub': generated('biohub', 'Cellules translucides aux noyaux orange, dont une en division.'),
  '02': generated('traffic', 'Maquette de carrefour avec véhicules, feux et caméra.'),
  '03': contextual('forex-team', 'Illustration d’une analyse de séries financières.'),
  '05': generated('solitons', 'Circuit à inductances et condensateurs devant un oscilloscope.'),
}

export const contextualGallery: Record<string, string[]> = {
  "risksim": [
    "risk-analysis"
  ],
  "dossier-jaune": [
    "framatex-team",
    "framatex-context"
  ],
  "01": [
    "pediappend-team"
  ],
  "geoai": [
    "geoai-context"
  ],
  "03": [
    "forex-context"
  ],
  "waxal": [
    "asr-field"
  ]
}
