# ArkhWorks Hub

> **Atelier créatif indépendant & vitrine modulaire multi-disciplines.**  
> Des apps web, des mondes 3D et des objets numériques pensés avec soin — sans pub, zéro traceur intrusif, fait main.

[![Astro 7](https://img.shields.io/badge/Astro-7.4%20(SSG)-ff5d01?style=flat-square&logo=astro)](https://astro.build/)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind-CSS%20v4-38bdf8?style=flat-square&logo=tailwindcss)](https://tailwindcss.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178c6?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![Vercel](https://img.shields.io/badge/Hosting-Vercel%20Hobby-black?style=flat-square&logo=vercel)](https://vercel.com/)
![Licence: Tous droits réservés](https://img.shields.io/badge/Licence-Tous%20droits%20r%C3%A9serv%C3%A9s-zinc?style=flat-square)

---

## ✨ Présentation

**ArkhWorks Hub** est la page vitrine légère hébergée sur le domaine racine (`https://<ton-domaine>`). Elle sert de point d'entrée unifié vers les projets publics de l'atelier, conçu dès le départ pour accueillir de nouvelles créations sans refonte de design :

### Projets actifs
- **InnerSleeve** (`innersleeve.<domaine>`) — *Sous-pochettes numériques & guides d'écoute audiophiles.*
- **StageCleared** (`stagecleared.<domaine>`) — *Votre carnet ludique 100 % Local-First.*
- **Solar System 3D** (`solarsystem.<domaine>`) — *Exploration interactive du système solaire en temps réel (WebGL / Three.js).*

### Dans l'atelier (pistes futures)
- **Archive Cinéma & Séries** — L'esprit InnerSleeve appliqué au 7e art.
- **Pilotage Spatial (Unreal / VR)** — Prototype de vol spatial temps réel et exploration VR.
- **Court-métrage d'animation 3D** — Narration temps réel sous Unreal Engine.
- **Labo Hardware** — Prototypes Raspberry Pi & companion apps.

> **Règle de confidentialité :** Les outils strictement personnels ou privés restent en dehors de ce Hub public et ne sont jamais listés ni référencés ici.

---

## 📁 Structure Cible du Projet

```text
arkhworks-hub/
├── docs/                       # Documentation & cahier des charges
│   ├── README.md
│   └── cahier-des-charges.md
├── public/
│   ├── favicon.svg             # Icône carrée AW (déclinaison 03)
│   └── previews/               # Miniatures 16:10 en WebP/AVIF des apps
├── src/
│   ├── components/
│   │   ├── Logo.astro          # SVG horizontal (déclinaison 01)
│   │   ├── ProjectCard.astro   # Carte Bento avec halo d'accent et statut
│   │   └── LabSection.astro    # Section compacte "Dans l'atelier"
│   ├── data/
│   │   └── projects.ts         # Unique source de vérité du catalogue
│   ├── pages/
│   │   └── index.astro         # Page unique (1 scroll court)
│   └── styles/
│       └── global.css          # Tailwind CSS v4 & variables Dark/Light
├── astro.config.mjs
└── package.json
```

---

## 🚀 Stack Technique

| Composant | Technologie | Rôle |
|---|---|---|
| **Framework** | Astro 7.4 | Génération statique pure (SSG), build < 3 s, Lighthouse ≥ 95 |
| **Styles** | Tailwind CSS v4 (`@tailwindcss/vite`) | Direction visuelle « Bento Studio », thèmes Dark carbone & Light |
| **Langage** | TypeScript Strict | Modèle `HubProject` typé dans `src/data/projects.ts` |
| **Catalogue** | Fichier statique `projects.ts` | Zéro base de données, ajout d'un projet en 2 minutes |
| **Déploiement** | Vercel (Plan Hobby) | Projet Git & Vercel dédié, découplé des sous-domaines |

---

## 🛠️ Démarrage Local

### 1. Cloner et installer
```bash
git clone git@github-perso:knowarkh/arkhworks-hub.git
cd arkhworks-hub
npm install
```

### 2. Commandes disponibles

| Commande | Action |
|---|---|
| `npm run dev` | Démarre le serveur local sur `http://localhost:4321` |
| `npm run build` | Génère le site statique de production dans `./dist/` |
| `npm run preview` | Prévisualise le build de production en local |
| `npm run astro -- ...` | Exécute la CLI Astro (ex. `npm run astro -- check`) |

---

## 📚 Documentation

- [`docs/README.md`](./docs/README.md) — Index de la documentation
- [`docs/cahier-des-charges.md`](./docs/cahier-des-charges.md) — Spécifications complètes, architecture domaine/sous-domaines, modèle `projects.ts`, direction UI/UX *Bento Studio*, wording FR/EN et checklist de lancement

---

## 🗺️ Feuille de Route

- [x] Initialisation Astro 7.4 + Tailwind CSS v4 + documentation projet
- [ ] Intégration de l'identité visuelle (`public/favicon.svg`, `src/components/Logo.astro`, thèmes Dark/Light)
- [ ] Modèle de données `src/data/projects.ts` + dictionnaire i18n FR/EN
- [ ] Composants Bento (`ProjectCard.astro`, `LabSection.astro`) et page unique `src/pages/index.astro`
- [ ] Miniatures `16:10` WebP/AVIF (`public/previews/`) + SEO (`robots.txt`, `sitemap.xml`, OpenGraph)
- [ ] Déploiement Vercel sur le domaine racine + branchement des sous-domaines CNAME et du lien Ko-fi

---

## 📄 Licence

**Pas de licence libre (Tous droits réservés)** — © 2026 ArkhWorks.

Le code source, l'identité visuelle et les contenus de ce dépôt sont propriétaires et réservés ; aucune réutilisation, redistribution ou modification n'est autorisée sans accord préalable.
