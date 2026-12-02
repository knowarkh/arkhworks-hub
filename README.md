# ArkhWorks Hub

> **Apps web, 3D temps réel et projets perso.**  
> De la musique au jeu vidéo en passant par le cinéma : quelques outils et expériences construits sur mon temps libre — sans pub, zéro traceur intrusif, fait main (avec un peu d'IA).

[![Astro 7](https://img.shields.io/badge/Astro-7.4%20(SSG)-ff5d01?style=flat-square&logo=astro)](https://astro.build/)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind-CSS%20v4-38bdf8?style=flat-square&logo=tailwindcss)](https://tailwindcss.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178c6?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![Vercel](https://img.shields.io/badge/Hosting-Vercel%20Hobby-black?style=flat-square&logo=vercel)](https://vercel.com/)
![Licence: Tous droits réservés](https://img.shields.io/badge/Licence-Tous%20droits%20r%C3%A9serv%C3%A9s-zinc?style=flat-square)

---

## ✨ Présentation

**ArkhWorks Hub** est la page vitrine légère hébergée sur [`https://arkhworks.com`](https://arkhworks.com). Elle sert de point d'entrée unifié vers les projets publics de l'atelier, conçu dès le départ pour accueillir de nouvelles créations sans refonte de design :

### Projets actifs
- **InnerSleeve** (`innersleeve.arkhworks.com` · `Bêta`) — *Sous-pochettes numériques & guides d'écoute audiophiles.*
- **StageCleared** (`stagecleared.arkhworks.com` · `Bêta`) — *Votre carnet ludique 100 % Local-First.*
- **Solar System 3D** (`solarsystem.arkhworks.com` · `Alpha`) — *Exploration interactive du système solaire en temps réel (WebGL / Three.js).*

### Dans l'atelier (pistes futures)
- **Archive Cinéma & Séries** — L'esprit InnerSleeve appliqué au 7e art.
- **Court-métrage d'animation** — Narration temps réel sous Unreal Engine.

> **Règle de confidentialité :** Les outils strictement personnels ou privés restent en dehors de ce Hub public et ne sont jamais listés ni référencés ici.

---

## 📁 Structure du Projet

```text
arkhworks-hub/
├── docs/                       # Documentation & cahier des charges
│   ├── README.md
│   └── cahier-des-charges.md
├── public/
│   ├── favicon.svg             # Icône carrée AW (déclinaison 03)
│   ├── og-image.png            # Carte OpenGraph 1200×630
│   ├── robots.txt              # Directives d'indexation
│   └── sitemap.xml             # Plan du site statique
├── src/
│   ├── components/
│   │   ├── Logo.astro          # Logo hybride SVG + HTML (horizontal / stacked)
│   │   ├── ProjectCard.astro   # Carte Bento avec halo d'accent et statut sémantique
│   │   └── LabSection.astro    # Section compacte « Dans l'atelier »
│   ├── data/
│   │   ├── site.ts             # Configuration globale (domaine, GitHub, Ko-fi optionnel)
│   │   ├── projects.ts         # Unique source de vérité du catalogue
│   │   └── i18n.ts             # Dictionnaire bilingue FR / EN
│   ├── pages/
│   │   └── index.astro         # Page unique (bascule FR/EN & Dark/Light sans FOUC)
│   └── styles/
│       └── global.css          # Tailwind CSS v4, tokens Dark/Light & transitions
├── astro.config.mjs
└── package.json
```

---

## 🚀 Stack Technique

| Composant | Technologie | Rôle |
|---|---|---|
| **Framework** | Astro 7.4 | Génération statique pure (SSG), 0 Ko de JS framework, build < 1 s |
| **Styles** | Tailwind CSS v4 (`@tailwindcss/vite`) | Direction visuelle « Bento Studio », thèmes Dark carbone & Light |
| **Typographie** | `@fontsource-variable/inter` | Police Inter variable auto-hébergée (zéro requête Google Fonts) |
| **Langage** | TypeScript Strict | Contrat `HubProject` dans `src/data/projects.ts` |
| **Catalogue** | Fichiers statiques `src/data/` | Zéro base de données, ajout d'un projet en 2 minutes |
| **Hébergement** | Vercel (Plan Hobby) | Projet Git & Vercel dédié, découplé des sous-domaines |

---

## 🛠️ Démarrage Local

### 1. Cloner et installer
```bash
git clone https://github.com/knowarkh/arkhworks-hub.git
cd arkhworks-hub
npm install
```

### 2. Commandes disponibles

| Commande | Action |
|---|---|
| `npm run dev` | Démarre le serveur local sur `http://localhost:4321` |
| `npm run build` | Génère le site statique de production dans `./dist/` |
| `npm run preview` | Prévisualise le build de production en local |
| `npm run astro -- ...` | Exécute la CLI Astro |

---

## 📚 Documentation

- [`docs/README.md`](./docs/README.md) — Index de la documentation
- [`docs/cahier-des-charges.md`](./docs/cahier-des-charges.md) — Spécifications complètes, architecture domaine/sous-domaines, modèle `projects.ts`, direction UI/UX *Bento Studio* et wording FR/EN

---

## 🗺️ Feuille de Route

- [x] Initialisation Astro 7.4 + Tailwind CSS v4 + documentation projet
- [x] Intégration de l'identité visuelle (`public/favicon.svg`, `src/components/Logo.astro`, thèmes Dark/Light)
- [x] Modèle de données `src/data/projects.ts`, config `src/data/site.ts` + dictionnaire i18n FR/EN
- [x] Composants Bento (`ProjectCard.astro`, `LabSection.astro`) et page unique `src/pages/index.astro`
- [x] SEO (`robots.txt`, `sitemap.xml`, `og-image.png`) et police Inter auto-hébergée

---

## 📄 Licence

**Pas de licence libre (Tous droits réservés)** — © 2026 ArkhWorks.

Le code source, l'identité visuelle et les contenus de ce dépôt sont propriétaires et réservés ; aucune réutilisation, redistribution ou modification n'est autorisée sans accord préalable.
