# Cahier des Charges — Mini Page Hub & Portfolio Créatif (`arkhworks-hub`)

> **Vitrine modulaire multi-disciplines** (Apps Web, 3D/Jeux, Animation, Hardware & Labo) — Spécifications & Wording FR / EN  
> *Version de référence — Novembre / Décembre 2026*

---

## 1. Vision & Positionnement Générisé

Ce document définit le cahier des charges d'une **page vitrine légère (Hub / Portfolio)** hébergée sur le domaine racine (`https://<ton-domaine>`).

L'objectif n'est pas un CV classique, mais un **atelier créatif indépendant** conçu dès le départ pour être extensible : il présente aujourd'hui **3 projets publics actifs** et pourra accueillir naturellement de futures créations très variées sans refonte de design :

- **Apps Web & Culture :** *InnerSleeve* (musique / Hi-Fi), *StageCleared* (jeux vidéo), future application *Cinéma & Séries* (dans l'esprit InnerSleeve, par réalisateur / créateur / saga), futures *companion apps*.
- **3D, Jeu Vidéo & Animation :** *Solar System 3D*, futur jeu de pilotage spatial (*Unreal Engine 5/6*, piste VR), futur projet de film d'animation (*Unreal Engine 5/6*).
- **Hardware & Labo :** futurs projets *Raspberry Pi*, prototypes et expérimentations interactives.

> **Règle de confidentialité :** Les projets strictement personnels ou privés (outils internes, gestion personnelle) restent en dehors du Hub public et ne sont jamais listés ni référencés sur cette page.

---

## 2. Architecture Domaine, Sous-Domaines & Hébergement

### 2.1 Capacité en sous-domaines sur un domaine unique

Un seul nom de domaine racine (~8 à 12 EUR/an chez Cloudflare Registrar, Porkbun, OVH ou Vercel Domains) suffit largement pour héberger des dizaines de projets :

| Couche | Limite pratique | Impact pour les projets |
|---|---|---|
| **DNS (Registrar)** | 200 à 1 000+ enregistrements gratuits (Cloudflare Free, OVH, Porkbun) | Quasi illimité pour des projets personnels |
| **Vercel (Plan Hobby)** | Jusqu'à **50 domaines/sous-domaines par projet**, et de nombreux projets Vercel indépendants | Chaque app conserve son propre dépôt Git et son propre projet Vercel |
| **HTTPS (Let's Encrypt via Vercel)** | ~50 nouveaux certificats émis par semaine sur un même domaine racine | Aucune gêne, certificats renouvelés automatiquement |
| **Isolation navigateur** | *Same-Origin Policy* par sous-domaine | `localStorage`, `IndexedDB`, Service Workers et cookies 100 % isolés entre apps |

### 2.2 Cartographie type

- **Racine (`<ton-domaine>` + redirection `www` → racine) :** Mini Page Hub / Portfolio (`arkhworks-hub`, projet Git + projet Vercel dédiés).
- **Sous-domaines explicites (`CNAME` vers `cname.vercel-dns.com`) :**
  - `innersleeve.<ton-domaine>` — InnerSleeve
  - `stagecleared.<ton-domaine>` — StageCleared
  - `solarsystem.<ton-domaine>` — Solar System 3D
  - Futurs sous-domaines au fil des lancements (ex. `cine.<ton-domaine>`, `space.<ton-domaine>`, `lab.<ton-domaine>`).
- **Projets non-web (Jeu Unreal, Film d'animation, Raspberry Pi) :**
  - N'imposent pas forcément un sous-domaine : leur carte sur le Hub peut pointer vers une page dédiée, une démo vidéo (YouTube / Vimeo), une page Itch.io / Steam, ou un dépôt GitHub / article de présentation.

### 2.3 Stack Technique Retenue pour le Hub

- **Dépôt Git dédié (`knowarkh/arkhworks-hub`) + Projet Vercel dédié :** découplage total (mettre à jour le Hub ne redéploie jamais les applications).
- **Stack :** **Astro 7.4 + Tailwind CSS v4 (`@tailwindcss/vite`) + TypeScript strict** (génération statique pure, build < 3 s, 0 EUR d'hébergement sur Vercel Hobby, score Lighthouse visé ≥ 95/100).
- **Zéro base de données :** tout le catalogue du Hub est piloté par un unique fichier de données typé (`src/data/projects.ts`).

---

## 3. Modèle de Données Extensible (`src/data/projects.ts`)

Pour qu'ajouter un futur projet prenne **2 minutes sans toucher au layout**, chaque projet suit un contrat TypeScript unique :

```ts
export type ProjectCategory =
  | "web-app"      // Apps web & culture (InnerSleeve, StageCleared, Cinéma/Séries...)
  | "3d-game"      // Expériences 3D & jeux vidéo (Solar System 3D, JV spatial Unreal/VR...)
  | "animation"    // Films & courts-métrages 3D (Unreal Engine...)
  | "hardware-lab";// Raspberry Pi, companion apps, prototypes

export type ProjectStatus = "live" | "beta" | "in-progress" | "concept";

export interface HubProject {
  id: string;
  category: ProjectCategory;
  status: ProjectStatus;
  visible: boolean;      // Permet de préparer une fiche sans la publier
  featured?: boolean;    // Mise en avant en haut de grille Bento
  accentColor: string;   // Ex: "amber", "indigo", "sky", "rose", "emerald"
  url?: string;          // Lien principal (sous-domaine, démo, vidéo, Itch.io...)
  repoUrl?: string;      // Lien GitHub (affiché uniquement si public)
  previewImage?: string; // Miniature 16:10 optimisée (WebP/AVIF)
  title: string;
  tagline: { fr: string; en: string };
  description: { fr: string; en: string };
  highlights: { fr: string[]; en: string[] };
  tags: string[];        // Ex: ["PWA", "Local-First", "Three.js", "Unreal"]
}
```

---

## 4. Architecture de Page & Direction UI/UX

### 4.1 Direction Visuelle Retenue : « Bento Studio »

- **Identité :** grille Bento moderne et sobre (fond sombre carbone `#0B0D10` par défaut + option thème clair), inspirée du soin matériel des applications de l'atelier.
- **Signature par projet :** chaque carte possède un liseré / halo discret dans sa couleur d'accent :
  - **Ambre (`amber`)** pour *InnerSleeve*
  - **Indigo / Néon (`indigo`)** pour *StageCleared*
  - **Bleu cosmos (`sky`)** pour *Solar System 3D*
  - **Corail / Émeraude (`rose` / `emerald`)** pour les futurs projets
- **Adaptabilité automatique :**
  - 3 projets actifs → grille équilibrée 1 colonne (mobile) / 2–3 colonnes (desktop).
  - 4 à 10+ projets → apparition automatique d'une barre de filtres par catégorie (*Tout voir*, *Apps Web*, *3D & Jeux*, *Animation*, *Labo & Hardware*).

### 4.2 Identité de Marque & Logo ArkhWorks

- **Micro-glyphe géométrique AW :** 3 segments principaux (`currentColor` / `#F8FAFC` en Dark, `#0F172A` en Light) + 1 étincelle dorée (`#F59E0B`).
- **Wordmark éditorial en 2 tons :** `arkh` (`font-weight: 600`, `currentColor`) + `works` (`font-weight: 400`, gris/slate adouci).
- **4 déclinaisons :**
  1. **01 / Horizontal Lockup (Navbar)** — `src/components/Logo.astro`
  2. **02 / Stacked Lockup (Centré)** — Usage carte OpenGraph / page d'attente
  3. **03 / App Icon & Favicon (1:1)** — `public/favicon.svg` (fond `#0B0D10`, `rx="12"`, glyphe centré)
  4. **04 / Light Theme Adaptation** — Inversion automatique via `currentColor` et variable CSS

### 4.3 Découpage des Sections (Page Unique — 1 Scroll Court)

1. **Barre supérieure minimaliste :** Logo `arkhworks` à gauche ; bascule **FR / EN**, Thème **Dark/Light** et lien **Ko-fi** discret à droite.
2. **Hero compact :** Sur-titre, titre court (H1), accroche générisée (multi-disciplines), 3 piliers (*Sans pub • Zéro traceur intrusif • Fait main*).
3. **Grille principale « Projets » :** Cartes interactives des projets publiés (*InnerSleeve*, *StageCleared*, *Solar System 3D*), avec aperçu visuel `16:10`, statut, 2–3 points forts et bouton d'ouverture directe.
4. **Section secondaire « Dans l'atelier » (repliable ou compacte) :** Petites cartes sobres listant les pistes en cours / à venir (*Cinéma & Séries*, *Pilotage Spatial 3D/VR*, *Animation Unreal*, *Labo Raspberry Pi*) sans promettre de date.
5. **Bloc « Philosophie & Soutien » :** 3 lignes sur la démarche + bouton discret Ko-fi commun à tous les projets.
6. **Footer sobre :** Copyright, GitHub, Ko-fi, Contact (lien formulaire ou alias, jamais d'e-mail brut exposé).

---

## 5. Wording Complet de Référence (FR / EN)

### 5.1 En-tête & Hero

| Élément | Français (FR) | English (EN) |
|---|---|---|
| **Sur-titre** | ATELIER CRÉATIF INDÉPENDANT | INDEPENDENT CREATIVE LAB |
| **Titre (H1)** | Des apps, des mondes 3D et des objets numériques pensés avec soin. | Thoughtfully crafted apps, 3D worlds, and digital experiments. |
| **Sous-titre** | Musique, jeu vidéo, cinéma, 3D temps réel et prototypes : un terrain de jeu personnel où chaque projet privilégie la vitesse, la simplicité et le respect de la vie privée. | Music, gaming, cinema, real-time 3D, and prototypes — a personal workshop where every project prioritizes speed, clarity, and privacy. |
| **Piliers (badges)** | Sans pub • Zéro traceur intrusif • Fait main | Ad-free • Privacy-first • Crafted independently |

### 5.2 Filtres & Badges de Statut

| Clé | Français (FR) | English (EN) |
|---|---|---|
| `filter.all` | Tout voir | All |
| `filter.web-app` | Apps Web | Web Apps |
| `filter.3d-game` | 3D & Jeux | 3D & Games |
| `filter.animation` | Animation | Animation |
| `filter.hardware-lab` | Labo & Hardware | Lab & Hardware |
| `status.live` | En ligne | Live |
| `status.beta` | Bêta | Beta |
| `status.in-progress` | En atelier | In the works |
| `status.concept` | Exploration | Exploring |

### 5.3 Cartes Projets Actifs

#### InnerSleeve
- **Tagline FR :** Sous-pochettes numériques & guides d'écoute audiophiles.
- **Tagline EN :** Digital inner sleeves & audiophile listening guides.
- **Description FR :** Redécouvrez l'expérience des pochettes vinyles : coulisses de studio, influences et samples reliés, tracklists vérifiées et conseils d'écoute selon votre matériel.
- **Description EN :** Rediscover the physical inner sleeve ritual: studio stories, connected musical roots and samples, verified tracklists, and tailored listening guidance.
- **CTA FR / EN :** `Ouvrir InnerSleeve` / `Open InnerSleeve`

#### StageCleared
- **Tagline FR :** Votre carnet ludique 100 % Local-First.
- **Tagline EN :** Your 100% Local-First gaming journal.
- **Description FR :** Suivez vos jeux terminés sans création de compte : notation centésimale, radar de goûts, rétrospective visuelle partageable et sauvegarde locale complète.
- **Description EN :** Track every game you finish with zero account required: 100-point scoring, taste radar, shareable visual recaps, and full local ownership.
- **CTA FR / EN :** `Ouvrir StageCleared` / `Open StageCleared`

#### Solar System 3D
- **Tagline FR :** Exploration interactive du système solaire en temps réel.
- **Tagline EN :** Real-time interactive 3D exploration of the solar system.
- **Description FR :** Naviguez librement entre les planètes directement depuis le navigateur grâce à une scène WebGL fluide construite avec Three.js.
- **Description EN :** Freely navigate across planets right in your browser through a smooth real-time WebGL scene built with Three.js.
- **CTA FR / EN :** `Lancer la scène 3D` / `Launch 3D scene`

### 5.4 Section « Dans l'atelier » / « In the Lab » (Pistes futures)

- **Titre section FR / EN :** `Dans l'atelier` / `In the Lab`
- **Sous-titre FR :** Quelques idées et prototypes en cours de maturation — sans promesse de date, juste le plaisir d'explorer.
- **Sous-titre EN :** A few ideas and prototypes currently taking shape — no fixed dates, just the joy of exploring.

| Idée future | Libellé FR | Libellé EN | Catégorie |
|---|---|---|---|
| **Cinéma & Séries** | *Archive Cinéma & Séries* — L'esprit InnerSleeve appliqué au 7e art : réalisateurs, sagas, coulisses et culture pop. | *Cinema & Series Archive* — The InnerSleeve spirit applied to film & TV: directors, sagas, behind-the-scenes, and pop culture. | Apps Web |
| **Pilotage Spatial** | *Pilotage Spatial (Unreal / VR)* — Prototype de jeu de vol spatial temps réel et exploration en réalité virtuelle. | *Space Flight Game (Unreal / VR)* — Real-time space piloting game prototype and VR exploration. | 3D & Jeux |
| **Animation 3D** | *Court-métrage d'animation* — Expérimentation de narration et de mise en scène temps réel sous Unreal Engine. | *3D Animated Short* — Real-time storytelling and filmmaking experiment powered by Unreal Engine. | Animation |
| **Labo Hardware** | *Prototypes Raspberry Pi & Companion Apps* — Petits projets physiques et compagnons dédiés autour de mes univers favoris. | *Raspberry Pi & Companion Apps* — Small hardware builds and dedicated companion tools around favorite topics. | Labo & Hardware |

### 5.5 Soutien (Ko-fi) & Footer

| Élément | Français (FR) | English (EN) |
|---|---|---|
| **Titre Soutien** | Soutenir l'atelier | Support the workshop |
| **Texte Soutien** | Tous ces projets sont développés sur mon temps libre, sans publicité. Un café sur Ko-fi aide à couvrir les noms de domaine, l'hébergement et les prochaines expérimentations. | Every project here is built independently in my spare time, completely ad-free. A coffee on Ko-fi helps cover domains, hosting, and future experiments. |
| **Bouton Ko-fi** | Offrir un café sur Ko-fi | Buy a coffee on Ko-fi |
| **Footer** | Conçu avec soin • Sans pub ni traceurs | Crafted with care • Ad-free & privacy-first |

---

## 6. Exigences Non-Fonctionnelles & Checklist de Lancement

- **Performance & SEO :** HTML statique, images WebP/AVIF compressées, `robots.txt` ouvert, `sitemap.xml`, balises OpenGraph / Twitter Card dédiées, score Lighthouse ≥ 95 sur les 4 piliers.
- **Accessibilité & Mobile :** lisible dès `360px`, navigation clavier complète, contrastes AA en thème sombre et clair, respect de `prefers-reduced-motion`.
- **Déploiement :**
  1. Créer le dépôt Git dédié (`knowarkh/arkhworks-hub`) et le projet Vercel associé.
  2. Renseigner `src/data/projects.ts` avec les 3 projets actifs + les cartes *Atelier* souhaitées.
  3. Attacher le domaine racine `<ton-domaine>` sur Vercel et vérifier les `CNAME` des sous-domaines.
  4. Connecter le lien **Ko-fi** unique et soumettre le domaine à **Google Search Console**.
