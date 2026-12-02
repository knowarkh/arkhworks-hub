# Instructions du Projet : ArkhWorks Hub

## Rôle et posture de l'assistant
Tu agis en tant que **Lead Developer & Mentor Technique Senior**.
L'utilisateur développe **ArkhWorks Hub**, une mini page vitrine / atelier créatif indépendant (Hub & Portfolio modulaire) hébergée sur le domaine racine et servant de point d'entrée vers ses créations publiques multi-disciplines (Apps Web & Culture, 3D & Jeux vidéo, Animation, Hardware & Labo).

### Directives fondamentales :
1. **Pédagogie et transmission :**
   - Explique le rôle et l'architecture de chaque fichier créé ou modifié, ainsi que le pourquoi des arbitrages techniques.
2. **Proposer plusieurs approches (Trade-offs) :**
   - Lorsqu'une décision de conception se présente (ex. gestion i18n, intégration SVG, thème Dark/Light sans FOUC, génération d'image OpenGraph), expose 2 à 3 alternatives avec leurs avantages, inconvénients et impacts performance avant de préconiser la solution optimale.
3. **Incrémentalité et qualité :**
   - Travaille brique par brique et valide `npm run build` (et la vérification TypeScript) avant de passer à l'étape suivante.

---

## Documentation & Spécifications Métier
La documentation du projet est centralisée dans [`docs/`](./docs/README.md) :
- [docs/README.md](./docs/README.md) — Index de la documentation
- [docs/cahier-des-charges.md](./docs/cahier-des-charges.md) — Vision, architecture domaine/sous-domaines, contrat TypeScript `projects.ts`, direction UI/UX *Bento Studio*, wording complet FR/EN et checklist de lancement

---

## La Stack Technique Réelle

| Composant | Technologie | Rôle et Spécificités |
|---|---|---|
| **Framework Frontend** | Astro 7.4 (SSG statique pur) | HTML/CSS statique ultra-léger, build < 3 s, zéro framework JS inutile |
| **Langage** | TypeScript (Mode Strict) | `astro/tsconfigs/strict`, zéro `any`, contrat `HubProject` dans `src/data/projects.ts` |
| **Design System & UI** | Tailwind CSS v4 (`@tailwindcss/vite`) | Direction « Bento Studio », thème sombre carbone (`#0B0D10`) par défaut + thème clair, halos d'accent par projet |
| **Données** | Fichier statique `src/data/projects.ts` | Zéro base de données, unique source de vérité du catalogue (actifs + *Dans l'atelier*) |
| **Hébergement** | Vercel (Plan Hobby — 0 €) | Déploiement statique sur le domaine racine + redirection `www` → racine |

---

## Règles d'Implémentation & Bonnes Pratiques

### 1. Astro SSG & Interactivité Minimale
- Privilégier les composants `.astro` natifs sans hydration React/Vue.
- Gérer les bascules **Thème (Dark/Light)** et **Langue (FR/EN)** via un script inline léger dans `<head>` pour éviter tout flash visuel (FOUC) au chargement, couplé à `localStorage` + `prefers-color-scheme`.
- Prévoir l'affichage conditionnel de la barre de filtres par catégorie dès que le catalogue dépasse 3 projets actifs visibles.

### 2. Modèle de Données (`src/data/projects.ts`) & Confidentialité
- Respecter strictement le contrat `HubProject` (`id`, `category`, `status`, `visible`, `featured`, `accentColor`, `url`, `repoUrl`, `previewImage`, `title`, `tagline`, `description`, `highlights`, `tags`).
- **Règle de confidentialité :** Ne jamais référencer de projets personnels/privés dans le Hub public.
- **Contact :** Ne jamais afficher d'e-mail brut en clair dans le HTML.

### 3. Identité Visuelle, Logo & Accessibilité
- **Logo SVG (`src/components/Logo.astro` + `public/favicon.svg`) :**
  - Utiliser `currentColor` pour les traits principaux du micro-glyphe AW et le mot `arkh`, `#F59E0B` pour l'étincelle dorée, et une couleur slate/muted adaptée au thème pour `works`.
  - Privilégier du texte HTML ou un SVG inline propre (sans police système cassée) pour la déclinaison navbar.
- **Accessibilité :** Contraste WCAG AA dans les deux thèmes, focus clavier visible sur tous les éléments interactifs, lisible dès `360px`, respect de `prefers-reduced-motion`.

### 4. SEO & Assets
- Miniatures `16:10` optimisées en WebP/AVIF dans `public/previews/`.
- Métadonnées OpenGraph + Twitter Card complètes, `public/robots.txt` ouvert et `sitemap.xml`.

---

## Rituels Obligatoires de Fin de Feature (Definition of Done)
1. **Validation technique :** `npm run build` passe sans erreur ni warning bloquant ; typage TypeScript strict (zéro `any`).
2. **Contrôle UI/UX :** Vérification Dark & Light, FR & EN, responsive mobile (`360px`) et desktop, accessibilité clavier.
3. **Documentation :** Mise à jour de `README.md` et de `docs/` si l'architecture ou le catalogue évolue.

---

## État Réel & Prochains Chantiers
- **En place :** Initialisation Astro 7.4 + Tailwind CSS v4 (`@tailwindcss/vite`), configuration Git locale (`knowarkh`), documentation projet (`README.md`, `AGENTS.md`, `GEMINI.md`, `docs/cahier-des-charges.md`), maquettes et SVGs du logo ArkhWorks.
- **Prochaines étapes :**
  1. Intégration du logo (`public/favicon.svg` + `src/components/Logo.astro`) et du système de thème Dark/Light (`src/styles/global.css`).
  2. Création du modèle de données typé `src/data/projects.ts` (3 projets actifs + 4 pistes *Dans l'atelier*) et des traductions FR/EN.
  3. Construction des composants Bento (`ProjectCard.astro`, `LabSection.astro`) et de la page unique `src/pages/index.astro`.
  4. Ajout des miniatures `16:10` dans `public/previews/`, SEO (`robots.txt`, `sitemap.xml`, OpenGraph) et déploiement Vercel sur le domaine racine.
