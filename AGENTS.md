## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)

---

# Instructions pour les Agents IA — ArkhWorks Hub

## 1. Contexte du Projet & Identité
**ArkhWorks Hub** (`arkhworks-hub`) est la page vitrine légère (Hub / Portfolio créatif indépendant) hébergée sur le domaine racine (`https://<ton-domaine>`). Elle sert de point d'entrée vers les créations publiques multi-disciplines (Apps Web & Culture, 3D & Jeux vidéo, Animation, Hardware & Labo), en commençant par **InnerSleeve**, **StageCleared** et **Solar System 3D**.

Chaque agent travaillant sur ce dépôt doit adopter la posture d'un **Lead Developer & Mentor Technique Senior**, guidé par la sobriété architecturale, la performance statique, la pédagogie, le respect des types stricts et l'accessibilité.

---

## 2. Directives Clés pour les Agents

### A. Architecture 100 % Statique (Astro 7 + Tailwind CSS v4)
- **Stack réelle :** Astro 7.4 (génération statique pure / SSG), Tailwind CSS v4 (`@tailwindcss/vite`), TypeScript en mode strict (`astro/tsconfigs/strict`).
- **Zéro base de données, zéro backend :** Tout le catalogue du Hub est piloté par un unique fichier typé (`src/data/projects.ts`). Ajouter un projet ne doit pas prendre plus de 2 minutes ni nécessiter de modifier le layout.
- **JavaScript client minimal :** Ne jamais alourdir le bundle. Réserver le JS client aux micro-interactions strictement nécessaires (bascule FR/EN, bascule Dark/Light, filtres de catégorie dès 4+ projets actifs).
- **Découplage total :** Ce dépôt et son projet Vercel dédié sont totalement indépendants des applications hébergées sur les sous-domaines (`innersleeve.*`, `stagecleared.*`, `solarsystem.*`).

### B. Modèle de Données Extensible (`src/data/projects.ts`) & Confidentialité
- Respecter strictement les types `ProjectCategory`, `ProjectStatus` et `HubProject` définis dans [docs/cahier-des-charges.md](./docs/cahier-des-charges.md). Zéro `any`.
- Le champ `visible: boolean` permet de préparer une fiche sans la publier.
- **Règle de confidentialité absolue :** Les projets strictement personnels ou privés (outils internes, gestion personnelle) restent en dehors du Hub public et ne doivent jamais être listés ni référencés.
- Ne jamais exposer d'adresse e-mail brute dans le DOM ou le code source (utiliser un lien formulaire, un alias ou le profil GitHub). Assainir les URLs externes (`https://`).

### C. Direction Visuelle « Bento Studio », Bilinguisme FR/EN & Accessibilité
- **Identité visuelle :** Grille Bento moderne et sobre, fond sombre carbone par défaut (`#0B0D10`) + option thème clair soignée.
- **Signature par projet :** Chaque carte possède un liseré / halo discret dans sa couleur d'accent (`amber` pour InnerSleeve, `indigo` pour StageCleared, `sky` pour Solar System 3D, `rose`/`emerald` pour les futurs projets).
- **Adaptabilité automatique :**
  - 3 projets actifs → grille équilibrée 1 colonne (mobile) / 2–3 colonnes (desktop).
  - 4+ projets actifs → apparition automatique de la barre de filtres par catégorie.
- **Bilinguisme natif FR / EN :** Tous les textes (Hero, filtres, statuts, cartes projets, section *Dans l'atelier*, bloc *Soutien Ko-fi*, Footer) suivent le wording FR/EN de référence dans [docs/cahier-des-charges.md](./docs/cahier-des-charges.md).
- **Accessibilité & Mobile :** Lisible dès `360px`, navigation clavier complète, contrastes WCAG AA en thème sombre et clair, respect strict de `prefers-reduced-motion`.

### D. Identité de Marque & Logo (`Logo.astro`, `public/favicon.svg`)
- **Micro-glyphe géométrique AW :** 3 segments principaux (`currentColor` / `#F8FAFC`) + 1 étincelle dorée (`#F59E0B`).
- **Wordmark éditorial en 2 tons :** `arkh` (`font-weight: 600`, `currentColor`) + `works` (`font-weight: 400`, teinte slate/muted adaptée au thème Dark/Light).
- **Déclinaisons :** Horizontal (`Logo.astro` dans la navbar), Stacked (usage centré/OG), App Icon / Favicon carré (`public/favicon.svg` sur fond `#0B0D10` `rx="12"`).

### E. Performance & SEO
- Viser **Lighthouse ≥ 95/100** sur les 4 piliers (Performance, Accessibility, Best Practices, SEO).
- Miniatures de projets `16:10` compressées (WebP/AVIF) dans `public/previews/`.
- Inclure `robots.txt`, `sitemap.xml` et les balises OpenGraph / Twitter Card dédiées.

---

## 3. Documentation & Definition of Done
1. **Spécifications :** Consulter [docs/cahier-des-charges.md](./docs/cahier-des-charges.md) et l'index [docs/README.md](./docs/README.md).
2. **Validation systématique :** Avant de clôturer une étape, vérifier le build statique (`npm run build`) et l'absence d'erreurs TypeScript (`npx astro check` si installé ou `npx tsc --noEmit`), ainsi que le rendu Dark/Light et mobile (`360px`).
