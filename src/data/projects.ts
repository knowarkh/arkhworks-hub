import { SITE_CONFIG } from "./site";

export type ProjectCategory =
  | "web-app"      // Apps web & culture (InnerSleeve, StageCleared, Cinéma/Séries...)
  | "3d-game"      // Expériences 3D & jeux vidéo (Solar System 3D, JV spatial Unreal/VR...)
  | "animation"    // Films & courts-métrages 3D (Unreal Engine...)
  | "hardware-lab";// Raspberry Pi, companion apps, prototypes

export type ProjectStatus = "live" | "beta" | "alpha" | "in-progress" | "concept";

export type AccentColor = "amber" | "indigo" | "sky" | "rose" | "emerald";

export interface LocalizedText {
  fr: string;
  en: string;
}

export interface LocalizedList {
  fr: string[];
  en: string[];
}

export interface HubProject {
  id: string;
  category: ProjectCategory;
  status: ProjectStatus;
  version?: string;      // Libellé de version optionnel affiché dans le badge (ex. "v1.0.0")
  visible: boolean;      // Permet de préparer une fiche sans la publier
  featured?: boolean;    // Mise en avant en haut de grille Bento
  comingSoon?: boolean;  // Affiche le sous-domaine cible mais désactive le CTA (« Bientôt disponible »)
  accentColor: AccentColor;
  url?: string;          // Lien principal (sous-domaine, démo, vidéo, Itch.io...)
  repoUrl?: string;      // Lien GitHub (affiché uniquement si public)
  logo?: string;         // Logo vectoriel SVG (dans /logos/)
  previewImage?: string; // Miniature 16:10 optimisée (WebP/AVIF dans /previews/)
  title: string;
  tagline: LocalizedText;
  description: LocalizedText;
  highlights?: LocalizedList;
  ctaLabel?: LocalizedText;
  tags: LocalizedList;
}

/**
 * Unique source de vérité du catalogue ArkhWorks Hub.
 * - Statuts "live" | "beta" | "alpha" -> affichés dans la grille Bento principale.
 * - Statuts "in-progress" | "concept" -> affichés dans la section « Dans l'atelier ».
 * - Règle de confidentialité : aucun outil strictement personnel/privé ne doit être listé ici.
 */
export const PROJECTS: readonly HubProject[] = [
  // ── Projets actifs (Grille principale Bento) ──────────────────────────────
  {
    id: "stagecleared",
    category: "web-app",
    status: "live",
    version: "v1.0.0",
    visible: true,
    featured: true,
    comingSoon: false,
    accentColor: "indigo",
    url: `https://stagecleared.${SITE_CONFIG.domain}`,
    logo: "/logos/stagecleared.svg",
    title: "StageCleared",
    tagline: {
      fr: "Votre carnet ludique 100 % Local-First.",
      en: "Your 100% Local-First gaming journal.",
    },
    description: {
      fr: "Suivez vos jeux terminés sans création de compte : notation centésimale, radar de goûts, rétrospective visuelle partageable et sauvegarde locale complète.",
      en: "Track every game you finish with zero account required: 100-point scoring, taste radar, shareable visual recaps, and full local ownership.",
    },
    ctaLabel: {
      fr: "Ouvrir StageCleared",
      en: "Open StageCleared",
    },
    tags: {
      fr: ["Jeux vidéo", "Local-First", "PWA"],
      en: ["Gaming", "Local-First", "PWA"],
    },
  },
  {
    id: "innersleeve",
    category: "web-app",
    status: "live",
    version: "v1.0.0",
    visible: true,
    featured: true,
    comingSoon: false,
    accentColor: "amber",
    url: `https://innersleeve.${SITE_CONFIG.domain}`,
    logo: "/logos/innersleeve.svg",
    title: "InnerSleeve",
    tagline: {
      fr: "Sous-pochettes numériques & guides d'écoute audiophiles.",
      en: "Digital inner sleeves & audiophile listening guides.",
    },
    description: {
      fr: "Redécouvrez l'expérience des pochettes vinyles : coulisses de studio, influences et samples reliés, tracklists vérifiées et conseils d'écoute selon votre matériel.",
      en: "Rediscover the physical inner sleeve ritual: studio stories, connected musical roots and samples, verified tracklists, and tailored listening guidance.",
    },
    ctaLabel: {
      fr: "Ouvrir InnerSleeve",
      en: "Open InnerSleeve",
    },
    tags: {
      fr: ["Musique", "Hi-Fi", "PWA"],
      en: ["Music", "Hi-Fi", "PWA"],
    },
  },
  {
    id: "solar-system-3d",
    category: "3d-game",
    status: "beta",
    visible: true,
    featured: true,
    comingSoon: false,
    accentColor: "sky",
    url: `https://solarsystem.${SITE_CONFIG.domain}`,
    logo: "/logos/solarsystem.svg",
    title: "Solar System 3D",
    tagline: {
      fr: "Exploration interactive du système solaire en temps réel.",
      en: "Real-time interactive 3D exploration of the solar system.",
    },
    description: {
      fr: "Naviguez librement entre les planètes directement depuis le navigateur grâce à une scène WebGL fluide construite avec Three.js.",
      en: "Freely navigate across planets right in your browser through a smooth real-time WebGL scene built with Three.js.",
    },
    ctaLabel: {
      fr: "Ouvrir SolarSystem3D",
      en: "Open SolarSystem3D",
    },
    tags: {
      fr: ["WebGL", "Three.js", "3D"],
      en: ["WebGL", "Three.js", "3D"],
    },
  },

  // ── Dans l'atelier / In the Lab (Pistes futures) ──────────────────────────
  {
    id: "cinema-series-archive",
    category: "web-app",
    status: "concept",
    visible: true,
    accentColor: "rose",
    title: "Archive Cinéma & Séries",
    tagline: {
      fr: "Archive Cinéma & Séries",
      en: "Cinema & Series Archive",
    },
    description: {
      fr: "L'esprit InnerSleeve appliqué au 7e art : réalisateurs, sagas, coulisses et culture pop.",
      en: "The InnerSleeve spirit applied to film & TV: directors, sagas, behind-the-scenes, and pop culture.",
    },
    tags: {
      fr: ["Cinéma", "Séries", "Culture"],
      en: ["Cinema", "TV Series", "Culture"],
    },
  },
  {
    id: "vergence",
    category: "web-app",
    status: "concept",
    visible: true,
    accentColor: "emerald",
    title: "Vergence",
    tagline: {
      fr: "Vergence — Suite optique Web & Atelier",
      en: "Vergence — Optical Web & Workshop Suite",
    },
    description: {
      fr: "Compagnon hors-ligne pour opticiens : calculs d'atelier, simulateur d'épaisseur de verres 2D/3D et agent local Rust pour palpeurs.",
      en: "Offline companion for opticians: workshop optometry tools, 2D/3D lens thickness simulator, and a local Rust tracer agent.",
    },
    tags: {
      fr: ["Optique", "PWA / 3D", "Rust"],
      en: ["Optics", "PWA / 3D", "Rust"],
    },
  },
  {
    id: "animated-short-3d",
    category: "animation",
    status: "concept",
    visible: true,
    accentColor: "amber",
    title: "Court-métrage d'animation",
    tagline: {
      fr: "Court-métrage d'animation",
      en: "3D Animated Short",
    },
    description: {
      fr: "Expérimentation de narration et de mise en scène temps réel sous Unreal Engine.",
      en: "Real-time storytelling and filmmaking experiment powered by Unreal Engine.",
    },
    tags: {
      fr: ["Unreal Engine", "Animation", "3D"],
      en: ["Unreal Engine", "Animation", "3D"],
    },
  },
];

const ACTIVE_STATUSES: ReadonlySet<ProjectStatus> = new Set([
  "live",
  "beta",
  "alpha",
]);
const LAB_STATUSES: ReadonlySet<ProjectStatus> = new Set(["in-progress", "concept"]);

/** Projets actifs publiés dans la grille principale Bento. */
export function getActiveProjects(): HubProject[] {
  return PROJECTS.filter((p) => p.visible && ACTIVE_STATUSES.has(p.status));
}

/** Pistes futures affichées dans la section « Dans l'atelier ». */
export function getLabProjects(): HubProject[] {
  return PROJECTS.filter((p) => p.visible && LAB_STATUSES.has(p.status));
}

/** La barre de filtres apparaît automatiquement dès 4+ projets actifs visibles. */
export function shouldShowCategoryFilters(): boolean {
  return getActiveProjects().length >= 4;
}
