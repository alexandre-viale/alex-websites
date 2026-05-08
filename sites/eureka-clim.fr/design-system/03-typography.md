# 03 — Typographie

> Système typographique pour **Eureka — Maîtrise du Climat**.
> Ton de marque : artisanat haut de gamme, confiance, élégance sobre.
> Public : particuliers + collectivités cherchant un installateur certifié.

---

## 1. Choix de polices

### 1.1 Police principale — EB Garamond (serif)

**EB Garamond Regular** est imposée par le client. C'est un Garamond moderne (digitalisation par Georg Duffner du Egenolff-Berner specimen de 1592), généreux dans ses formes, avec un italique remarquable. Self-hosté via `@fontsource/eb-garamond` (poids dispo : 400, 500, 600, 700, 800 + italiques pour chacun).

**Usage retenu :**

| Surface                                  | EB Garamond ? |
| ---------------------------------------- | :-----------: |
| Display / Hero                           |       Oui     |
| Titres (h1 → h4)                         |       Oui     |
| Sous-titres éditoriaux, taglines         |       Oui (italique) |
| Paragraphes longs (descriptifs services) |       Oui     |
| Citations clients                        |       Oui (italique) |
| Boutons, labels formulaires, badges      |       Non — sans-serif |
| Légendes de photos, micro-copies UI      |       Non — sans-serif |
| Données techniques en tableau            |       Non — sans-serif |
| Numéros (devis, téléphone, prix)         |       Non — sans-serif (chiffres tabulaires) |

**Pourquoi mixer ?** Garamond est sublime pour de la prose et des titres élégants, mais ses chiffres anciens (oldstyle figures), son italique très calligraphique et sa hauteur d'x faible le rendent moins lisible à très petite taille (≤ 14 px) ou dans des contextes purement fonctionnels (CTA, formulaire, badge de certification, numéro de téléphone). Un sans-serif neutre sécurise la couche UI sans diluer l'élégance éditoriale.

### 1.2 Police secondaire — Sans-serif UI

#### Options évaluées

| Police       | Pour                                                                                                | Contre                                                                                       |
| ------------ | --------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| **Inter**    | Référence UI, x-height haute, chiffres tabulaires, support FR impeccable, neutre, très répandu      | Un peu « tech / SaaS » — peut paraître trop standard à côté d'un Garamond très caractérisé   |
| **Manrope**  | Géométrique douce, terminaisons arrondies → chaleur artisanale, bien équilibré avec un serif classique | Moins riche en features OpenType, moins « pro » sur des tableaux denses                    |
| **Geist**    | Très contemporaine (Vercel), élégante, moderne                                                      | Identité forte « tech / startup » qui jure avec le positionnement artisan, peu adaptée FR éditorial |

#### Choix retenu : **Inter** (variable)

**Justification du pairing EB Garamond + Inter :**

1. **Contraste classique éprouvé** — un humaniste-renaissance (Garamond) avec un grotesque néo-humaniste (Inter) est l'un des pairings les plus utilisés dans l'édition haut de gamme contemporaine (FT, NYT, magazines premium). Aucune dissonance.
2. **Lisibilité technique** — Inter a été conçu pour les écrans, ses chiffres tabulaires (`font-feature-settings: "tnum"`) sont parfaits pour des fiches techniques de PAC ou des numéros de devis.
3. **Neutralité** — Inter ne se met pas en avant : elle laisse Garamond porter l'identité et la chaleur. Elle se contente d'être impeccable.
4. **Self-host facile** — `@fontsource-variable/inter` (à ajouter), un seul fichier woff2 variable couvre tous les poids → léger.
5. **Couverture FR** — accents, ligatures, guillemets « », apostrophes typographiques ’ : tout est pris en charge nativement.

**À installer :**

```bash
npm i @fontsource-variable/inter
```

**Fallback stack :**

```css
--font-serif: "EB Garamond", "Iowan Old Style", "Apple Garamond", Garamond, Georgia, "Times New Roman", serif;
--font-sans:  "Inter Variable", "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
--font-mono:  ui-monospace, "SF Mono", "JetBrains Mono", Menlo, Consolas, monospace;
```

---

## 2. Type scale

**Ratio retenu : 1.250 (Major Third)** — ratio doux, adapté à de la lecture longue, qui évite les écarts trop dramatiques entre niveaux. Base : `1rem = 16px`.

| Token              | rem        | px (desktop) | px (mobile, via clamp) | Usage                                                |
| ------------------ | ---------- | -----------: | ---------------------: | ---------------------------------------------------- |
| `--fs-display`     | 4.768rem   |       76 px  |                  44 px | Hero titre de page d'accueil uniquement              |
| `--fs-h1`          | 3.815rem   |       61 px  |                  36 px | Titre de page (rare, 1 par page max)                 |
| `--fs-h2`          | 3.052rem   |       49 px  |                  30 px | Titres de section majeurs (« Nos pôles »)            |
| `--fs-h3`          | 2.441rem   |       39 px  |                  26 px | Sous-titres de section, titres de carte service      |
| `--fs-h4`          | 1.953rem   |       31 px  |                  22 px | Titres de bloc, intertitres éditoriaux               |
| `--fs-body-lg`     | 1.25rem    |       20 px  |                  18 px | Chapeau d'article, intro de section                  |
| `--fs-body`        | 1.125rem   |       18 px  |                  17 px | Corps de texte principal                             |
| `--fs-body-sm`     | 1rem       |       16 px  |                  15 px | Texte secondaire, descriptifs courts                 |
| `--fs-caption`     | 0.875rem   |       14 px  |                  13 px | Légendes, micro-copy, mentions légales, badges       |
| `--fs-overline`    | 0.75rem    |       12 px  |                  12 px | Étiquettes ALL CAPS (« Pôle 1 », « Certifié »)       |

> **Note** : le corps de texte démarre à **18 px** (et non 16 px). Garamond a une hauteur d'x basse, il faut compenser pour rester confortable. Sur sans-serif (UI), 16 px restent la base.

---

## 3. Hiérarchie complète

| Rôle           | Famille     | Weight | Line-height | Letter-spacing | Style    | Notes                                              |
| -------------- | ----------- | -----: | ----------: | -------------: | -------- | -------------------------------------------------- |
| Display        | serif       | 500    | 1.05        | -0.02em        | Roman    | Très serré, pour impact visuel                     |
| H1             | serif       | 600    | 1.1         | -0.015em       | Roman    | —                                                  |
| H2             | serif       | 500    | 1.15        | -0.01em        | Roman    | —                                                  |
| H3             | serif       | 500    | 1.2         | -0.005em       | Roman    | —                                                  |
| H4             | serif       | 600    | 1.3         | 0              | Roman    | Peut aussi être en italique 500 pour respiration   |
| Body Lg (lead) | serif       | 400    | 1.55        | 0              | Italic   | Chapeau introductif — italique pour démarquer      |
| Body           | serif       | 400    | 1.65        | 0              | Roman    | Lecture longue, généreux                           |
| Body Sm        | serif       | 400    | 1.6         | 0              | Roman    | Cards, descriptifs courts                          |
| **UI Label**   | **sans**    | 500    | 1.3         | 0.01em         | Roman    | Boutons, labels formulaire                         |
| **UI Button**  | **sans**    | 600    | 1.2         | 0.02em         | Roman    | CTA — légère expansion                             |
| **UI Badge**   | **sans**    | 600    | 1.2         | 0.06em         | UPPERCASE| Certifications (QualiPV 36, QualiPAC)              |
| **Caption**    | **sans**    | 400    | 1.5         | 0.005em        | Roman    | Légendes photos, mentions                          |
| **Overline**   | **sans**    | 600    | 1.3         | 0.12em         | UPPERCASE| Eyebrow titres, kicker (« Pôle 1 — Pompe à chaleur »)|
| **Numéro tabulaire** | **sans** | 500  | 1.3         | 0              | Roman    | `font-variant-numeric: tabular-nums`               |

### Responsive avec `clamp()`

Toutes les tailles ≥ H4 utilisent un `clamp(min, fluid, max)` pour s'adapter en douceur entre 320 px (mobile) et 1440 px (desktop).

**Formule générique** : `clamp(<min-mobile>rem, <base>rem + <delta>vw, <max-desktop>rem)`

Exemple H1 : `clamp(2.25rem, 1.5rem + 3.75vw, 3.815rem)`

Le code complet est fourni dans la section CSS plus bas.

---

## 4. Usage de l'italique EB Garamond

L'italique d'EB Garamond est l'un de ses atouts majeurs : très calligraphique, légèrement penché, avec des caractères distincts (le `f`, le `g`, le `e` notamment). À utiliser **délibérément** — jamais par défaut, toujours pour porter du sens.

### Quand utiliser l'italique

| Contexte                                       | Exemple                                                                 |
| ---------------------------------------------- | ----------------------------------------------------------------------- |
| **Tagline de marque**                          | *« L'art de maîtriser le climat. »*                                     |
| **Chapeau / lead** d'article ou de section     | *« 7 ans d'expérience auprès de Saunier Duval et Vaillant… »*           |
| **Citations clients** (témoignages)            | *« Travail propre, pas une goulotte qui dépasse. »* — M. Dupont         |
| **Mises en valeur subtiles** (vs `<strong>`)   | « notre approche : *une expertise, un devis, une installation* »        |
| **Termes étrangers ou techniques**             | *split*, *monobloc*, *ambassadeur*                                      |
| **Sous-titres éditoriaux** (sous un H2 serif)  | *Pompe à chaleur, climatisation, photovoltaïque*                        |
| **Légendes de photos** (en serif italique 14px)| *Installation PAC Saunier Duval, Cannes — mars 2026*                    |

### Quand NE PAS utiliser l'italique

- Boutons, labels, badges UI → toujours sans-serif Roman.
- Données techniques (puissance, COP, dimensions) → toujours Roman pour précision.
- Plus de 2-3 lignes consécutives → fatigue oculaire.
- Ne **jamais** combiner italique + UPPERCASE (illisible).

---

## 5. Règles éditoriales

### 5.1 Longueur de ligne (measure)

| Contexte             | `max-width`        | Justification                                              |
| -------------------- | ------------------ | ---------------------------------------------------------- |
| Corps d'article long | **65ch** (~640 px) | Optimum Bringhurst, lecture confortable                    |
| Paragraphe d'intro   | **55ch**           | Lead plus court → invite à entrer dans le texte            |
| Carte / bloc service | **45ch**           | Lecture en scan, pas linéaire                              |
| Titre H1 / Display   | **18ch**           | Force le retour ligne pour effet typographique             |

Implémentation : utilitaire `.measure-{lg|md|sm|tight}` ou `max-inline-size` directement.

### 5.2 Espacement entre paragraphes

- Paragraphes serif (body) : `margin-block: 0 1em` (= 1 ligne).
- Paragraphes UI (sans) : `margin-block: 0 0.75em`.
- **Pas d'indentation de première ligne** (style web, pas livre).
- Entre deux sections : `margin-block-start: 4rem` (desktop) / `2.5rem` (mobile).

### 5.3 Français — accents, diacritiques, ponctuation

**EB Garamond gère parfaitement le français** : tous les accents (é, è, ê, ë, à, â, ä, î, ï, ô, ö, ù, û, ü, ÿ, ç, æ, œ) sont dessinés avec soin, y compris en majuscules accentuées (À, É, Ç). Le sous-set `latin-ext` (chargé automatiquement par fontsource) est nécessaire pour œ, æ, et certains caractères techniques.

**Règles à respecter :**

- **Espaces insécables** avant `: ; ! ?` et `»`, après `«` → utiliser `&nbsp;` ou ` ` (U+202F, espace fine insécable, idéal en HTML).
- **Apostrophes typographiques** : ’ (U+2019), jamais `'` droit. Configurer ESLint/Prettier ou utiliser `text-rendering: optimizeLegibility`.
- **Guillemets français** : « … » avec espaces fines insécables internes.
- **Tiret demi-cadratin** – pour les incises (pas de tiret court `-`).
- **Points de suspension** … (U+2026), pas trois points.
- **Majuscules accentuées** : *toujours* accentuées (« À NOTER », « ÉLECTRICITÉ »).

**Activer les features OpenType utiles :**

```css
font-feature-settings:
  "kern",        /* crénage */
  "liga",        /* ligatures standards (fi, fl) */
  "calt",        /* contextual alternates */
  "onum" off,    /* chiffres oldstyle OFF en UI (on en éditorial) */
  "lnum";        /* lining figures par défaut */
text-rendering: optimizeLegibility;
-webkit-font-smoothing: antialiased;
-moz-osx-font-smoothing: grayscale;
```

---

## 6. Variables CSS — tokens

À placer dans `src/styles/tokens.css` (ou équivalent), importé en premier.

```css
/* ============================================================
   TYPOGRAPHIE — Eureka Design System
   ============================================================ */

@import "@fontsource/eb-garamond/400.css";
@import "@fontsource/eb-garamond/400-italic.css";
@import "@fontsource/eb-garamond/500.css";
@import "@fontsource/eb-garamond/500-italic.css";
@import "@fontsource/eb-garamond/600.css";
@import "@fontsource/eb-garamond/700.css";
@import "@fontsource-variable/inter";

:root {
  /* — Familles — */
  --font-serif: "EB Garamond", "Iowan Old Style", "Apple Garamond", Garamond, Georgia, "Times New Roman", serif;
  --font-sans:  "Inter Variable", "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
  --font-mono:  ui-monospace, "SF Mono", "JetBrains Mono", Menlo, Consolas, monospace;

  /* — Tailles (clamp fluide mobile → desktop) — */
  --fs-display:  clamp(2.75rem, 1.75rem + 5vw,    4.768rem); /* 44 → 76 */
  --fs-h1:       clamp(2.25rem, 1.5rem  + 3.75vw, 3.815rem); /* 36 → 61 */
  --fs-h2:       clamp(1.875rem, 1.3rem + 2.875vw, 3.052rem); /* 30 → 49 */
  --fs-h3:       clamp(1.625rem, 1.25rem + 1.875vw, 2.441rem); /* 26 → 39 */
  --fs-h4:       clamp(1.375rem, 1.15rem + 1.125vw, 1.953rem); /* 22 → 31 */
  --fs-body-lg:  clamp(1.125rem, 1.05rem + 0.375vw, 1.25rem);  /* 18 → 20 */
  --fs-body:     clamp(1.0625rem, 1.025rem + 0.1875vw, 1.125rem); /* 17 → 18 */
  --fs-body-sm:  clamp(0.9375rem, 0.92rem + 0.125vw, 1rem);    /* 15 → 16 */
  --fs-caption:  clamp(0.8125rem, 0.8rem + 0.0625vw, 0.875rem); /* 13 → 14 */
  --fs-overline: 0.75rem; /* 12 — fixe */

  /* — Poids — */
  --fw-regular:  400;
  --fw-medium:   500;
  --fw-semibold: 600;
  --fw-bold:     700;

  /* — Line-heights — */
  --lh-tight:    1.05;
  --lh-snug:     1.15;
  --lh-heading:  1.2;
  --lh-normal:   1.5;
  --lh-relaxed:  1.65;
  --lh-loose:    1.75;

  /* — Letter-spacing — */
  --ls-tighter:  -0.02em;
  --ls-tight:    -0.01em;
  --ls-normal:   0;
  --ls-wide:     0.02em;
  --ls-wider:    0.06em;
  --ls-widest:   0.12em;

  /* — Measures (longueur de ligne) — */
  --measure-tight: 18ch;
  --measure-sm:    45ch;
  --measure-md:    55ch;
  --measure-lg:    65ch;
}

/* — Reset + base — */
html {
  font-family: var(--font-serif);
  font-size: 100%;            /* 16 px → respect des préférences user */
  line-height: var(--lh-relaxed);
  text-rendering: optimizeLegibility;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  font-feature-settings: "kern", "liga", "calt";
}

body {
  font-family: var(--font-serif);
  font-size: var(--fs-body);
  font-weight: var(--fw-regular);
  color: #191D46; /* navy — token couleur défini ailleurs */
}
```

---

## 7. Classes utilitaires

À placer dans `src/styles/typography.css` (importé après `tokens.css`).

```css
/* ============================================================
   CLASSES UTILITAIRES TYPO
   ============================================================ */

/* — Display & headings (serif) — */
.text-display {
  font-family: var(--font-serif);
  font-size: var(--fs-display);
  font-weight: var(--fw-medium);
  line-height: var(--lh-tight);
  letter-spacing: var(--ls-tighter);
  text-wrap: balance;
}

.text-h1 {
  font-family: var(--font-serif);
  font-size: var(--fs-h1);
  font-weight: var(--fw-semibold);
  line-height: var(--lh-snug);
  letter-spacing: -0.015em;
  text-wrap: balance;
}

.text-h2 {
  font-family: var(--font-serif);
  font-size: var(--fs-h2);
  font-weight: var(--fw-medium);
  line-height: var(--lh-snug);
  letter-spacing: var(--ls-tight);
  text-wrap: balance;
}

.text-h3 {
  font-family: var(--font-serif);
  font-size: var(--fs-h3);
  font-weight: var(--fw-medium);
  line-height: var(--lh-heading);
  letter-spacing: -0.005em;
  text-wrap: balance;
}

.text-h4 {
  font-family: var(--font-serif);
  font-size: var(--fs-h4);
  font-weight: var(--fw-semibold);
  line-height: var(--lh-heading);
  letter-spacing: var(--ls-normal);
}

/* — Body (serif) — */
.text-body-lg {
  font-family: var(--font-serif);
  font-size: var(--fs-body-lg);
  font-weight: var(--fw-regular);
  font-style: italic;            /* lead en italique */
  line-height: var(--lh-normal);
  max-inline-size: var(--measure-md);
}

.text-body {
  font-family: var(--font-serif);
  font-size: var(--fs-body);
  font-weight: var(--fw-regular);
  line-height: var(--lh-relaxed);
  max-inline-size: var(--measure-lg);
}

.text-body-sm {
  font-family: var(--font-serif);
  font-size: var(--fs-body-sm);
  font-weight: var(--fw-regular);
  line-height: 1.6;
  max-inline-size: var(--measure-md);
}

/* — Mises en valeur éditoriales — */
.text-quote {
  font-family: var(--font-serif);
  font-size: var(--fs-body-lg);
  font-style: italic;
  font-weight: var(--fw-regular);
  line-height: var(--lh-normal);
  border-inline-start: 2px solid #EDC93A;
  padding-inline-start: 1.25rem;
  max-inline-size: var(--measure-md);
}

.text-tagline {
  font-family: var(--font-serif);
  font-style: italic;
  font-weight: var(--fw-regular);
  letter-spacing: 0.005em;
}

/* — UI (sans-serif) — */
.text-label {
  font-family: var(--font-sans);
  font-size: var(--fs-body-sm);
  font-weight: var(--fw-medium);
  line-height: 1.3;
  letter-spacing: 0.01em;
}

.text-button {
  font-family: var(--font-sans);
  font-size: var(--fs-body-sm);
  font-weight: var(--fw-semibold);
  line-height: 1.2;
  letter-spacing: var(--ls-wide);
}

.text-badge {
  font-family: var(--font-sans);
  font-size: var(--fs-overline);
  font-weight: var(--fw-semibold);
  line-height: 1.2;
  letter-spacing: var(--ls-wider);
  text-transform: uppercase;
}

.text-overline {
  font-family: var(--font-sans);
  font-size: var(--fs-overline);
  font-weight: var(--fw-semibold);
  line-height: 1.3;
  letter-spacing: var(--ls-widest);
  text-transform: uppercase;
  color: #9C9C9C; /* gris — eyebrow discret */
}

.text-caption {
  font-family: var(--font-sans);
  font-size: var(--fs-caption);
  font-weight: var(--fw-regular);
  line-height: 1.5;
  letter-spacing: 0.005em;
  color: #9C9C9C;
}

.text-numeric {
  font-family: var(--font-sans);
  font-weight: var(--fw-medium);
  font-variant-numeric: tabular-nums lining-nums;
  letter-spacing: 0;
}

/* — Modificateurs — */
.text-italic   { font-style: italic; }
.text-balance  { text-wrap: balance; }
.text-pretty   { text-wrap: pretty; }
.text-nowrap   { white-space: nowrap; }
.text-truncate {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

/* — Measures (longueur de ligne) — */
.measure-tight { max-inline-size: var(--measure-tight); }
.measure-sm    { max-inline-size: var(--measure-sm); }
.measure-md    { max-inline-size: var(--measure-md); }
.measure-lg    { max-inline-size: var(--measure-lg); }

/* — Sélecteurs sémantiques par défaut — */
h1 { @extend .text-h1; }   /* si pas de préprocesseur, dupliquer les déclarations */
h2 { @extend .text-h2; }
h3 { @extend .text-h3; }
h4 { @extend .text-h4; }
p  { @extend .text-body; }

/* (en CSS pur, sans @extend, on duplique :) */
h1 { font-family: var(--font-serif); font-size: var(--fs-h1); font-weight: var(--fw-semibold); line-height: var(--lh-snug); letter-spacing: -0.015em; text-wrap: balance; margin-block: 0 0.5em; }
h2 { font-family: var(--font-serif); font-size: var(--fs-h2); font-weight: var(--fw-medium); line-height: var(--lh-snug); letter-spacing: var(--ls-tight); text-wrap: balance; margin-block: 2.5em 0.5em; }
h3 { font-family: var(--font-serif); font-size: var(--fs-h3); font-weight: var(--fw-medium); line-height: var(--lh-heading); letter-spacing: -0.005em; text-wrap: balance; margin-block: 2em 0.5em; }
h4 { font-family: var(--font-serif); font-size: var(--fs-h4); font-weight: var(--fw-semibold); line-height: var(--lh-heading); margin-block: 1.5em 0.5em; }
p  { font-family: var(--font-serif); font-size: var(--fs-body); line-height: var(--lh-relaxed); margin-block: 0 1em; max-inline-size: var(--measure-lg); }

button, .btn, input, select, textarea, label {
  font-family: var(--font-sans);
}

/* Accessibilité : respect des préférences utilisateur */
@media (prefers-reduced-motion: no-preference) {
  html { scroll-behavior: smooth; }
}
```

---

## 8. Exemples d'usage (HTML/JSX)

```html
<!-- Hero d'accueil -->
<section class="hero">
  <p class="text-overline">Eureka — Maîtrise du Climat</p>
  <h1 class="text-display measure-tight">
    L'art de maîtriser <em>le climat</em>.
  </h1>
  <p class="text-body-lg">
    Pompe à chaleur, climatisation, photovoltaïque —
    <em>une expertise, un devis, une installation.</em>
  </p>
  <a class="btn text-button" href="/contact">Demander un devis</a>
</section>

<!-- Carte service -->
<article class="card">
  <p class="text-overline">Pôle 1</p>
  <h3 class="text-h3">Pompe à chaleur</h3>
  <p class="text-body-sm">
    7 ans d'expérience auprès de Saunier Duval et Vaillant.
    Installation, entretien, dépannage.
  </p>
  <span class="text-badge">QualiPAC en cours</span>
</article>

<!-- Témoignage -->
<blockquote class="text-quote">
  Travail propre, pas une goulotte qui dépasse. On voit le métier.
  <footer class="text-caption">— M. Dupont, Cannes</footer>
</blockquote>
```

---

## 9. Checklist d'intégration

- [ ] `npm i @fontsource-variable/inter` (en plus d'`@fontsource/eb-garamond` déjà présent).
- [ ] Créer `src/styles/tokens.css` avec les variables ci-dessus.
- [ ] Créer `src/styles/typography.css` avec les classes utilitaires.
- [ ] Importer dans `src/main.tsx` : `import "./styles/tokens.css"; import "./styles/typography.css";`
- [ ] Configurer `lang="fr"` sur `<html>` (déjà OK dans `index.html` à vérifier).
- [ ] Activer les espaces fines insécables dans le contenu (composant `<Nbsp />` ou helper).
- [ ] Tester sur Chrome / Safari / Firefox la cohérence des poids 500/600 (Garamond rendu serveur peut varier).
- [ ] Vérifier le contraste navy (`#191D46`) sur fond blanc à 18 px : ratio ≈ 13.6:1, AAA OK.

---

**Document v1.0 — 2026-05-06**
Maintainer typo : contact@anvil-studio.fr
