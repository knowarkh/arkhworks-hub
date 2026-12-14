import type { ProjectCategory, ProjectStatus } from "./projects";

export type Locale = "fr" | "en";

export interface PrivacySection {
  readonly title: string;
  readonly body: string;
}

export interface Dictionary {
  meta: {
    title: string;
    description: string;
    ogImageAlt: string;
  };
  nav: {
    homeAria: string;
    languageAria: string;
    toggleTheme: string;
    kofi: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
    principlesAria: string;
    pillars: readonly [string, string, string];
  };
  filters: Record<"all" | ProjectCategory, string>;
  status: Record<ProjectStatus, string>;
  projects: {
    sectionLabel: string;
    filtersAria: string;
    defaultCta: string;
    sourceCode: string;
    comingSoon: string;
  };
  lab: {
    title: string;
    subtitle: string;
  };
  support: {
    title: string;
    text: string;
    button: string;
  };
  footer: {
    tagline: string;
    linksAria: string;
    privacy: string;
    status: string;
    github: string;
    kofi: string;
  };
  privacy: {
    metaTitle: string;
    metaDescription: string;
    backToHub: string;
    eyebrow: string;
    title: string;
    intro: string;
    updatedLabel: string;
    sections: readonly PrivacySection[];
  };
}

export const I18N: Record<Locale, Dictionary> = {
  fr: {
    meta: {
      title: "ArkhWorks — Apps web, 3D temps réel et projets perso",
      description:
        "De la musique au jeu vidéo en passant par le cinéma : InnerSleeve, StageCleared, Solar System 3D et quelques projets construits sur mon temps libre.",
      ogImageAlt: "ArkhWorks — Apps web, 3D temps réel et projets perso",
    },
    nav: {
      homeAria: "ArkhWorks — Accueil",
      languageAria: "Choix de la langue",
      toggleTheme: "Basculer le thème clair / sombre",
      kofi: "Ko-fi",
    },
    hero: {
      eyebrow: "ARKHWORKS",
      title: "Apps web, 3D temps réel et projets perso.",
      subtitle:
        "De la musique au jeu vidéo en passant par le cinéma : quelques outils et expériences construits sur mon temps libre.",
      principlesAria: "Principes",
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
      filtersAria: "Filtres par catégorie",
      defaultCta: "Ouvrir le projet",
      sourceCode: "Code source",
      comingSoon: "Bientôt disponible",
    },
    lab: {
      title: "Dans l'atelier",
      subtitle:
        "Quelques idées et prototypes en cours de maturation — sans promesse de date, juste le plaisir d'explorer.",
    },
    support: {
      title: "Soutenir l'atelier",
      text: "Tous ces projets sont développés sur mon temps libre, sans publicité. Un café sur Ko-fi aide à couvrir les noms de domaine, l'hébergement et les prochaines expérimentations.",
      button: "Offrir un café sur Ko-fi",
    },
    footer: {
      tagline: "Conçu avec soin • Sans pub ni traceurs",
      linksAria: "Liens utiles",
      privacy: "Confidentialité",
      status: "Statut",
      github: "GitHub",
      kofi: "Ko-fi",
    },
    privacy: {
      metaTitle: "Confidentialité — ArkhWorks",
      metaDescription:
        "Politique de confidentialité ArkhWorks : approche Local-First par défaut, zéro cookie publicitaire et mesure d'audience anonyme.",
      backToHub: "Retour à ArkhWorks",
      eyebrow: "CONFIDENTIALITÉ",
      title: "Sobriété des données & zéro publicité.",
      intro:
        "Les projets publiés sous arkhworks.com suivent un principe simple : collecter le strict minimum, privilégier le stockage local par défaut et refuser tout pistage commercial.",
      updatedLabel: "Dernière mise à jour : décembre 2026",
      sections: [
        {
          title: "1. Approche Local-First par défaut",
          body: "Lorsque cela suffit, les applications ArkhWorks stockent vos préférences et données directement dans votre navigateur (localStorage / IndexedDB) : c'est le cas du thème sur ce Hub, de votre ludothèque StageCleared ou de vos favoris InnerSleeve. Si un projet propose un compte utilisateur ou une synchronisation en ligne, les données associées restent strictement limitées au fonctionnement du service.",
        },
        {
          title: "2. Zéro cookie publicitaire et zéro revente",
          body: "Aucun cookie publicitaire, aucun pixel de suivi tiers (Meta, Google Ads, etc.) et aucune revente de données. Les seuls cookies éventuellement utilisés sur un sous-domaine sont strictement techniques (par exemple une session d'authentification si une application le requiert).",
        },
        {
          title: "3. Mesure d'audience respectueuse",
          body: "ArkhWorks utilise Vercel Web Analytics (sans cookies) afin de consulter des statistiques agrégées et anonymes (pages vues, pays, type d'appareil) uniquement pour vérifier le bon fonctionnement et la fréquentation globale des projets.",
        },
        {
          title: "4. Infrastructure technique",
          body: "Les sites sont hébergés sur Vercel (HTTPS / HSTS). Certains projets s'appuient sur des services techniques dédiés (ex. Supabase pour la base de données publique d'InnerSleeve, Better Stack pour la page de statut status.arkhworks.com, ou Web3Forms lorsqu'un formulaire de contact est utilisé).",
        },
      ],
    },
  },
  en: {
    meta: {
      title: "ArkhWorks — Web apps, real-time 3D, and side projects",
      description:
        "From music to gaming and cinema: InnerSleeve, StageCleared, Solar System 3D, and a few tools built in my spare time.",
      ogImageAlt: "ArkhWorks — Web apps, real-time 3D, and side projects",
    },
    nav: {
      homeAria: "ArkhWorks — Home",
      languageAria: "Language switcher",
      toggleTheme: "Toggle light / dark theme",
      kofi: "Ko-fi",
    },
    hero: {
      eyebrow: "ARKHWORKS",
      title: "Web apps, real-time 3D, and side projects.",
      subtitle:
        "From music to gaming and cinema — a few tools and experiments built in my spare time.",
      principlesAria: "Principles",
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
      filtersAria: "Category filters",
      defaultCta: "Open project",
      sourceCode: "Source code",
      comingSoon: "Coming soon",
    },
    lab: {
      title: "In the Lab",
      subtitle:
        "A few ideas and prototypes currently taking shape — no fixed dates, just the joy of exploring.",
    },
    support: {
      title: "Support the workshop",
      text: "Every project here is built independently in my spare time, completely ad-free. A coffee on Ko-fi helps cover domains, hosting, and future experiments.",
      button: "Buy a coffee on Ko-fi",
    },
    footer: {
      tagline: "Crafted with care • Ad-free & privacy-first",
      linksAria: "Useful links",
      privacy: "Privacy",
      status: "Status",
      github: "GitHub",
      kofi: "Ko-fi",
    },
    privacy: {
      metaTitle: "Privacy — ArkhWorks",
      metaDescription:
        "ArkhWorks privacy policy: Local-First by default, zero advertising cookies, and privacy-friendly analytics.",
      backToHub: "Back to ArkhWorks",
      eyebrow: "PRIVACY",
      title: "Data minimalism & zero advertising.",
      intro:
        "Projects published under arkhworks.com follow a simple rule: collect only what is strictly necessary, favor local storage by default, and refuse commercial tracking.",
      updatedLabel: "Last updated: December 2026",
      sections: [
        {
          title: "1. Local-First by default",
          body: "Whenever possible, ArkhWorks apps store your preferences and data directly in your browser (localStorage / IndexedDB) — such as your theme on this Hub, your StageCleared library, or your InnerSleeve favorites. If a project offers user accounts or cloud sync, associated data is strictly limited to running the service.",
        },
        {
          title: "2. Zero advertising cookies, zero data resale",
          body: "No ad trackers, no third-party marketing pixels (Meta, Google Ads, etc.), and no data monetization. Any cookies used on a subdomain are strictly functional (such as an authentication session when an app requires one).",
        },
        {
          title: "3. Privacy-friendly analytics",
          body: "ArkhWorks uses cookieless Vercel Web Analytics to view anonymous, aggregated metrics (page views, country, device type) strictly to monitor overall traffic and site health.",
        },
        {
          title: "4. Technical infrastructure",
          body: "Sites are hosted on Vercel (HTTPS / HSTS). Some projects rely on dedicated technical services (e.g. Supabase for InnerSleeve's public music catalog, Better Stack for status.arkhworks.com, or Web3Forms when a contact form is used).",
        },
      ],
    },
  },
};
