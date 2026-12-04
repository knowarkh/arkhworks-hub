import type { ProjectCategory, ProjectStatus } from "./projects";

export type Locale = "fr" | "en";

export interface Dictionary {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    switchLang: string;
    toggleTheme: string;
    kofi: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
    pillars: readonly [string, string, string];
  };
  filters: Record<"all" | ProjectCategory, string>;
  status: Record<ProjectStatus, string>;
  projects: {
    sectionLabel: string;
    defaultCta: string;
    sourceCode: string;
    comingSoon: string;
  };
  lab: {
    title: string;
    subtitle: string;
    toggleExpand: string;
  };
  support: {
    title: string;
    text: string;
    button: string;
  };
  footer: {
    tagline: string;
    status: string;
    github: string;
    kofi: string;
  };
}

export const I18N: Record<Locale, Dictionary> = {
  fr: {
    meta: {
      title: "ArkhWorks — Apps web, 3D temps réel et projets perso",
      description:
        "De la musique au jeu vidéo en passant par le cinéma : InnerSleeve, StageCleared, Solar System 3D et quelques projets construits sur mon temps libre.",
    },
    nav: {
      switchLang: "Passer en anglais",
      toggleTheme: "Basculer le thème clair / sombre",
      kofi: "Ko-fi",
    },
    hero: {
      eyebrow: "ARKHWORKS",
      title: "Apps web, 3D temps réel et projets perso.",
      subtitle:
        "De la musique au jeu vidéo en passant par le cinéma : quelques outils et expériences construits sur mon temps libre.",
      pillars: [
        "Sans pub",
        "Zéro traceur intrusif",
        "Fait main (avec un peu d'IA !)",
      ],
    },
    filters: {
      all: "Tout voir",
      "web-app": "Apps Web",
      "3d-game": "3D & Jeux",
      animation: "Animation",
      "hardware-lab": "Labo & Hardware",
    },
    status: {
      live: "En ligne",
      beta: "Bêta",
      alpha: "Alpha",
      "in-progress": "En atelier",
      concept: "Exploration",
    },
    projects: {
      sectionLabel: "Projets actifs",
      defaultCta: "Ouvrir le projet",
      sourceCode: "Code source",
      comingSoon: "Bientôt disponible",
    },
    lab: {
      title: "Dans l'atelier",
      subtitle:
        "Quelques idées et prototypes en cours de maturation — sans promesse de date, juste le plaisir d'explorer.",
      toggleExpand: "Afficher / masquer l'atelier",
    },
    support: {
      title: "Soutenir l'atelier",
      text: "Tous ces projets sont développés sur mon temps libre, sans publicité. Un café sur Ko-fi aide à couvrir les noms de domaine, l'hébergement et les prochaines expérimentations.",
      button: "Offrir un café sur Ko-fi",
    },
    footer: {
      tagline: "Conçu avec soin • Sans pub ni traceurs",
      status: "Statut",
      github: "GitHub",
      kofi: "Ko-fi",
    },
  },
  en: {
    meta: {
      title: "ArkhWorks — Web apps, real-time 3D, and side projects",
      description:
        "From music to gaming and cinema: InnerSleeve, StageCleared, Solar System 3D, and a few tools built in my spare time.",
    },
    nav: {
      switchLang: "Switch to French",
      toggleTheme: "Toggle light / dark theme",
      kofi: "Ko-fi",
    },
    hero: {
      eyebrow: "ARKHWORKS",
      title: "Web apps, real-time 3D, and side projects.",
      subtitle:
        "From music to gaming and cinema — a few tools and experiments built in my spare time.",
      pillars: [
        "Ad-free",
        "Privacy-first",
        "Handcrafted (with a bit of AI!)",
      ],
    },
    filters: {
      all: "All",
      "web-app": "Web Apps",
      "3d-game": "3D & Games",
      animation: "Animation",
      "hardware-lab": "Lab & Hardware",
    },
    status: {
      live: "Live",
      beta: "Beta",
      alpha: "Alpha",
      "in-progress": "In the works",
      concept: "Exploring",
    },
    projects: {
      sectionLabel: "Active projects",
      defaultCta: "Open project",
      sourceCode: "Source code",
      comingSoon: "Coming soon",
    },
    lab: {
      title: "In the Lab",
      subtitle:
        "A few ideas and prototypes currently taking shape — no fixed dates, just the joy of exploring.",
      toggleExpand: "Toggle lab section",
    },
    support: {
      title: "Support the workshop",
      text: "Every project here is built independently in my spare time, completely ad-free. A coffee on Ko-fi helps cover domains, hosting, and future experiments.",
      button: "Buy a coffee on Ko-fi",
    },
    footer: {
      tagline: "Crafted with care • Ad-free & privacy-first",
      status: "Status",
      github: "GitHub",
      kofi: "Ko-fi",
    },
  },
};
