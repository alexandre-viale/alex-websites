# Studio Racine — site portfolio paysagiste fictif

**Date** : 2026-05-08
**Statut** : Design en attente de relecture utilisateur
**Type** : Pièce de portfolio Anvil Studio (pas de vrai client)

## Contexte et objectif

Deuxième site du monorepo `websites-ei`, après `eureka-clim.fr`. Pièce **fictive** destinée au portfolio Anvil Studio, à présenter à de futurs prospects (paysagistes ou métiers proches). Le site doit démontrer une **direction artistique très différente** d'eureka-clim afin que les deux pièces ensemble illustrent une amplitude esthétique.

**Positionnement de la marque fictive** : *éco-paysagiste contemporain haut de gamme*. Pas l'artisan-permaculture-terreux ; pas non plus le luxe-figé classique. Le créneau visé est **paysagiste-designer** pour clientèle aisée et consciente (architectes, propriétaires de maisons d'architecte, projets résidentiels haut de gamme citadins/péri-urbains) qui veut un jardin écologique mais visuellement **dessiné** et sophistiqué.

## Décisions clés (toutes validées)

| # | Décision | Choix retenu |
|---|---|---|
| 1 | Marque fictive | **Studio Racine** |
| 2 | Domaine / dossier | `sites/studio-racine.fr/` |
| 3 | Stack | Astro 6 (même que eureka, cohérence monorepo) |
| 4 | Scope | **5 pages** : Accueil, Approche, Réalisations, Services, Contact |
| 5 | Photos | Unsplash / Pexels, sélection curée 12-15 photos cohérentes |
| 6 | Contenu rédactionnel | **Écrit en entier** (~800-1200 mots), pas de Lorem |
| 7 | Formulaire de contact | **Démo pure** : submit → toast "Merci, réponse sous 48h" + reset, aucun envoi réseau |
| 8 | Localisation | FR only |
| 9 | Persona fictif | **Camille Marquet**, 36 ans, ENSP Versailles, 8 ans en bureau parisien, fonde Studio Racine en 2022 à Lyon |
| 10 | Géographie fictive | Lyon (siège), interventions Auvergne-Rhône-Alpes |

## Identité visuelle

### Typographie

- **Titres** : *Cormorant Garamond* (variable, via `@fontsource-variable/cormorant-garamond`)
- **Corps & UI** : *Inter Variable* (déjà dans le monorepo via eureka)
- **Italiques décoratives** : Cormorant italic, usage parcimonieux (pull-quotes, transitions de section)

Hiérarchie indicative (desktop) : `h1` ~64-72px / `h2` ~40-48px / `h3` ~24-28px / corps 17px / line-height généreux (1.6 corps, 1.15 titres).

### Palette

| Rôle | Variable CSS | Hex |
|---|---|---|
| Primary (vert profond) | `--color-forest` | `#1F3A2A` |
| Background | `--color-cream` | `#F5F1EA` |
| Texte | `--color-charcoal` | `#1A2620` |
| Accent | `--color-terracotta` | `#B8623F` |
| Neutre subtil | `--color-moss-pale` | `#D5DDD0` |

Contraste vérifié : `#1A2620` sur `#F5F1EA` = ratio AAA. Terracotta réservé aux CTA et tags (≤5% de la surface).

### Principes de layout

- Grilles **asymétriques** : 5/12 + 7/12, 4/12 + 8/12 selon contexte. Pas de 12-col uniforme.
- **Photos pleine largeur** sur hero et transitions de section, certaines en *bleed* (sortant de la grille).
- **Air vertical généreux** entre sections (≥ 96px desktop, ≥ 64px mobile).
- **Animations sobres** : fade-in subtils au scroll (IntersectionObserver, pattern déjà utilisé sur eureka). Pas de parallax, pas de hover gimmicks.
- **Mobile-first**, breakpoints alignés avec eureka pour cohérence interne au monorepo.

### Différentiation par rapport à eureka-clim

Eureka : artisan-structuré, EB Garamond + Inter, accent or sur fond clair, codes BTP/certifications.
Studio Racine : éditorial-nature, Cormorant + Inter, vert forêt sur crème chaud, codes magazine/photographie.

## Architecture d'information

### Header global
Logo "Studio Racine" en texte stylisé (Cormorant, pas de pictogramme), nav `Accueil — Approche — Réalisations — Services — Contact`. Pas de sélecteur de langue.

### Footer global
Extrait du manifeste (1-2 lignes), liens rapides, Instagram + email, mentions légales fictives, ligne SIRET fictive.

### Page 1 — Accueil (`/`)

1. **Hero pleine largeur** : photo signature (jardin mature, lignes claires), `h1` court (ex. *« Concevoir des jardins qui s'inscrivent dans le vivant. »*), kicker discret. Pas de CTA agressif.
2. **Manifeste** (3-4 phrases en typographie large, Cormorant italic possible)
3. **Trois expertises en aperçu** (cards minimales pointant vers `/services`)
4. **Sélection 3-4 réalisations** (grid asymétrique, lien `/realisations`)
5. **Bloc "À propos" condensé** : photo de Camille + extrait → lien `/approche`
6. **Bandeau contact final** discret

### Page 2 — Approche (`/approche`)

1. **Hero secondaire** : photo plus intime (mains qui plantent, détail végétal)
2. **Présentation Camille Marquet** : portrait + bio (~150 mots fictifs)
3. **Quatre principes** (PrincipleCard) : *Biodiversité, Plantes natives, Gestion de l'eau, Design.* Chacun ~80 mots + icône Lucide ou détail photo.
4. **Méthode / processus** en 4 étapes : *Écoute, Lecture du lieu, Conception, Mise en œuvre.*
5. **Pull-quote** sur fond `--color-forest`, texte `--color-cream`, citation éditoriale (peut être de Gilles Clément ou apparenté)
6. CTA Contact en pied

### Page 3 — Réalisations (`/realisations`)

1. **Hero pleine largeur** (montage ou photo signature)
2. **Grid 8 réalisations fictives**, layout asymétrique alterné. Chaque carte : photo cover, nom, lieu, année, type de projet, caption 1-2 lignes. Pas de filtre (overkill pour 8).
3. **Bandeau de transition** : citation client fictive
4. CTA Contact

Sources des 8 réalisations (à imaginer) :
- Jardin de la Bastide (maison d'architecte, Caluire, 2024)
- Cour Rive Gauche (cour urbaine, Lyon 7e, 2023)
- Le Verger Rouvre (jardin nourricier, Vienne, 2024)
- Jardin du Belvédère (terrasse panoramique, Lyon 5e, 2023)
- Le Cloître (patio classé, Lyon Vieux-Lyon, 2024)
- Pré du Coteau (parc résidentiel, Caluire, 2022)
- Jardin Sec (xeropaysage, Mâcon, 2024)
- Toiture Vivante (toit-jardin, Lyon Confluence, 2024)

### Page 4 — Services (`/services`)

1. **Hero**
2. **Quatre blocs expertise** alternés gauche/droite (texte + photo), chacun ~80 mots + 3-4 livrables en bullets :
   - **Conception** — jardins privés, cours urbaines, petits parcs
   - **Aménagement** — réalisation et chantier
   - **Suivi & saisons** — accompagnement annuel
   - **Études & conseil** — audit biodiversité, plans de gestion
3. CTA Contact

### Page 5 — Contact (`/contact`)

1. **Hero court** (plus discret, photo végétale type texture)
2. **Coordonnées** : adresse fictive Lyon, téléphone fictif, email `contact@studio-racine.fr`, Instagram `@studio.racine` (fictif)
3. **Formulaire** : champs `nom`, `email`, `type de projet` (select : conception / aménagement / suivi / études / autre), `message`. Submit → toast `role="status"` "Merci, nous vous répondons sous 48h." + reset. Pas de réseau.
4. **Encart rassurant** : "réponse sous 48h"

## Architecture technique

### Structure du dossier

```
sites/studio-racine.fr/
├── package.json                # name: "studio-racine", deps: astro, sharp explicite, fontsource-variable/{inter,cormorant-garamond}, lucide-astro, @astrojs/sitemap
├── astro.config.mjs            # site URL, sitemap integration
├── tsconfig.json               # extends astro/tsconfigs/strict
├── public/
│   └── favicon.svg             # initiale "R" stylisée (Cormorant)
└── src/
    ├── pages/
    │   ├── index.astro
    │   ├── approche.astro
    │   ├── realisations.astro
    │   ├── services.astro
    │   └── contact.astro
    ├── layouts/
    │   └── BaseLayout.astro    # html lang=fr, meta, header, footer, slot
    ├── components/
    │   ├── Header.astro
    │   ├── Footer.astro
    │   ├── Hero.astro          # props: image, h1, kicker?, height (sm|md|lg)
    │   ├── RealisationCard.astro
    │   ├── ServiceBlock.astro  # props: title, body, bullets[], image, side ("left"|"right")
    │   ├── PullQuote.astro
    │   ├── ContactForm.astro   # form + script toast (vanilla)
    │   └── PrincipleCard.astro
    ├── content/
    │   ├── config.ts           # collection "realisations" avec schema Zod
    │   └── realisations/
    │       ├── jardin-de-la-bastide.md
    │       ├── cour-rive-gauche.md
    │       ├── verger-rouvre.md
    │       ├── jardin-belvedere.md
    │       ├── cloitre.md
    │       ├── pre-du-coteau.md
    │       ├── jardin-sec.md
    │       └── toiture-vivante.md
    ├── styles/
    │   ├── tokens.css          # variables CSS (palette, typo, spacing, radii, shadows)
    │   ├── base.css            # reset léger, body, typo defaults, focus styles
    │   └── components.css      # styles partagés
    └── assets/
        └── images/             # ~12-15 photos Unsplash curées
            ├── hero-accueil.jpg
            ├── hero-approche.jpg
            ├── hero-realisations.jpg
            ├── hero-services.jpg
            ├── hero-contact.jpg
            ├── camille-portrait.jpg
            ├── jardin-bastide.jpg
            ├── cour-rive-gauche.jpg
            └── ... (1 par réalisation)
```

### Choix techniques notables

1. **Content collections** pour les réalisations. Schéma typé Zod dans `content/config.ts`. Frontmatter par fichier : `name`, `slug`, `location`, `year`, `type`, `cover` (image), `excerpt`. Astro 6 utilise la `glob()` loader pour `realisations`.

2. **Images via `astro:assets`** (`<Image>`). Optim/responsive/lazy auto. Sharp doit être déclaré comme dep explicite dans `package.json` (cf. CLAUDE.md, gotcha pnpm + Astro déjà documenté).

3. **Form toast vanilla JS**. ~30 lignes dans `<script>` de `ContactForm.astro`. Validation minimale (regex email), `preventDefault()`, toast `role="status"` qui fade-in puis disparaît à 4s.

4. **Pas de packages partagés avec eureka**. Conforme CLAUDE.md ("pas de mutualisation prématurée"). Studio Racine duplique son `tokens.css` et son setup de fonts. Refactoring possible plus tard si un 3ème site partage des configs.

5. **SEO**. `@astrojs/sitemap` (comme eureka). Meta tags par page (title, description, OG image). `lang="fr"` sur `<html>`. Favicon `.svg`.

6. **Accessibilité**. Sémantique HTML stricte, `alt` rédigés (non vides), contrastes vérifiés AAA, focus states visibles, navigation clavier complète, ordre de tabulation cohérent, `prefers-reduced-motion` respecté pour les fade-in scroll.

7. **Pas de framework JS interactif**. Astro pure + `<script>` minimaliste pour le toast et le scroll-reveal (IntersectionObserver, pattern eureka).

8. **Responsive**. Mobile-first. Breakpoints : `sm: 640px`, `md: 768px`, `lg: 1024px`, `xl: 1280px` (alignés eureka).

### Liste des dépendances

```json
{
  "dependencies": {
    "@astrojs/sitemap": "^3.7.2",
    "@fontsource-variable/inter": "^5.2.8",
    "@fontsource-variable/cormorant-garamond": "^5.2.0",
    "astro": "^6.2.2",
    "lucide-astro": "^0.556.0",
    "sharp": "^0.34.0"
  }
}
```

### Déploiement

Hors scope de cette spec. Vercel à reconfigurer plus tard avec `Root Directory = sites/studio-racine.fr/`. Pas de domaine réel à acheter (pièce de portfolio).

## Critères de vérification

- [ ] `pnpm --filter studio-racine dev` lance le serveur et toutes les pages répondent 200.
- [ ] `pnpm --filter studio-racine build` produit `dist/` sans erreur, 5 pages générées + `sitemap-index.xml`.
- [ ] Lighthouse desktop : Performance ≥ 90, Accessibilité ≥ 95, SEO ≥ 95.
- [ ] Toutes les images passent par `<Image>` d'Astro, aucune `<img>` brute (sauf cas justifiés type SVG inline).
- [ ] Aucun message erreur ou warning console dans le navigateur.
- [ ] Submit du formulaire : toast affiché, form reset, aucun appel réseau dans l'onglet Network.
- [ ] Navigation clavier complète, focus states visibles partout.
- [ ] Tests visuels rapides sur mobile (375px), tablette (768px), desktop (1440px).
- [ ] Cohérence des typographies, couleurs et spacing avec les variables CSS définies dans `tokens.css`.

## Hors scope

- Vrai backend pour le formulaire (mailto, Formspree, API custom) — décision : démo pure.
- Internationalisation (anglais) — pas de besoin pour pièce portfolio FR.
- Animations complexes (parallax, GSAP, Lottie) — sobriété éditoriale assumée.
- Système de blog / actualités — non demandé.
- Pages individuelles par réalisation (case studies) — option C écartée. Réversible : on peut ajouter `pages/realisations/[slug].astro` plus tard sans refactoring.
- Mutualisation avec eureka via `packages/` — réévaluation à la 3ème site, pas avant.
- Domaine acheté + déploiement Vercel — TODO utilisateur si besoin.

## Risques et mitigations

| Risque | Mitigation |
|---|---|
| Sélection Unsplash trop "vue" | Curer manuellement, vérifier que les photos n'apparaissent pas dans les top trends, privilégier les photos peu likées mais haute qualité. |
| Contenu fictif détectable comme "pas vrai" par un visiteur attentif | Rédiger avec spécificité (vrais quartiers de Lyon, vraies écoles, vrai jargon paysagiste) plutôt que générique. |
| Différences de palette/typo trop rapprochées de templates Astro existants | Audit visuel rapide après skeleton avant de finaliser. Ajuster si on tombe dans un look déjà-vu. |
| Form toast accessible aux lecteurs d'écran | `role="status"` + `aria-live="polite"`, testé avec VoiceOver. |
| Images lourdes ralentissent le build | `astro:assets` avec format `webp`, max-width raisonnable (1920px hero, 800px cards). |
