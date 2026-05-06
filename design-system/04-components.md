# Eureka — Design System (Tokens & Composants)

> **Référence d'implémentation** pour un site vitrine artisan : Eureka — pompe à chaleur, climatisation, photovoltaïque, plomberie.
> Stack cible : **Vite + React + TS + CSS pur** (custom properties + classes BEM-like, pas de Tailwind, pas de lib UI).
> Identité : **artisanat haut de gamme**, **chaleureux**, **confiance**. Sobre, généreux en espace, typographie soignée (EB Garamond).

---

## 0. Préambule — palette & typographie de référence

Tokens couleur déjà posés (rappel pour cohérence des composants ci-dessous).

```css
:root {
  /* Brand */
  --color-gold:       #EDC93A;   /* accent or */
  --color-gold-600:   #D4B22E;   /* hover de l'or */
  --color-gold-100:   #FCF4D2;   /* surface gold doux */
  --color-navy:       #191D46;   /* texte fort, fond contrasté */
  --color-navy-700:   #2A2F5E;   /* hover navy */
  --color-navy-100:   #E5E6EE;   /* surface navy doux */
  --color-sky:        #4A7BB8;   /* bleu ciel — secondaire technique */
  --color-sky-600:    #3D6699;
  --color-grey:       #9C9C9C;
  --color-grey-200:   #E8E8E8;   /* hairlines */
  --color-grey-100:   #F2F2F1;   /* surface alt */
  --color-ivory:      #FAF7F0;   /* fond chaud subtil */
  --color-white:      #FFFFFF;
  --color-ink:        #1A1A1A;   /* corps de texte */

  /* Sémantique */
  --color-bg:           var(--color-ivory);
  --color-surface:      var(--color-white);
  --color-surface-alt:  var(--color-grey-100);
  --color-text:         var(--color-ink);
  --color-text-muted:   var(--color-grey);
  --color-text-on-dark: var(--color-white);
  --color-border:       var(--color-grey-200);
  --color-focus-ring:   var(--color-sky);

  /* Typo */
  --font-serif: 'EB Garamond', 'Iowan Old Style', Georgia, 'Times New Roman', serif;
  --font-sans:  -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, system-ui, sans-serif;

  --fs-12: 0.75rem;     /* 12 — micro / badges */
  --fs-14: 0.875rem;    /* 14 — captions */
  --fs-16: 1rem;        /* 16 — body */
  --fs-18: 1.125rem;    /* 18 — body large / lead */
  --fs-20: 1.25rem;     /* 20 — sous-titres */
  --fs-24: 1.5rem;      /* 24 — h4 */
  --fs-30: 1.875rem;    /* 30 — h3 */
  --fs-38: 2.375rem;    /* 38 — h2 */
  --fs-48: 3rem;        /* 48 — h1 desktop */
  --fs-64: 4rem;        /* 64 — display hero */

  --lh-tight:   1.15;
  --lh-snug:    1.3;
  --lh-normal:  1.55;
  --lh-loose:   1.7;

  --tracking-tight:  -0.01em;
  --tracking-normal: 0;
  --tracking-wide:   0.04em;   /* small caps / labels */
  --tracking-xwide:  0.12em;   /* eyebrows / badges */
}
```

> EB Garamond est servi via `@fontsource/eb-garamond` (poids 400 + 500 + 600, italique 400 si besoin pour citations). On garde une `--font-sans` système uniquement pour les *form controls* natifs et les fallbacks chiffres (badges).

---

## 1. Tokens de base

### 1.1 Spacing scale

Échelle **base 4px** (multiples de 4, sauf `--space-1` = 2 pour micro-ajustements). Choix : se décline bien sur typographie serif (les espaces blancs « respirent » sans paraître mécaniques) et reste lisible côté dev.

```css
:root {
  --space-0:   0;
  --space-1:   2px;     /* hairline */
  --space-2:   4px;     /* tight */
  --space-3:   8px;
  --space-4:   12px;
  --space-5:   16px;    /* base */
  --space-6:   24px;
  --space-7:   32px;
  --space-8:   48px;
  --space-9:   64px;
  --space-10:  96px;    /* section padding mobile */
  --space-11:  128px;   /* section padding desktop */
  --space-12:  160px;   /* hero / grand vide */
}
```

**Règles d'usage :**

| Usage | Token |
|---|---|
| Padding interne contrôle (button, input) | `--space-3` à `--space-5` |
| Gap entre items d'une carte | `--space-4` à `--space-6` |
| Gap entre cards / colonnes | `--space-6` à `--space-7` |
| Padding section verticale (mobile) | `--space-9` à `--space-10` |
| Padding section verticale (desktop) | `--space-10` à `--space-11` |
| Marge bloc Hero | `--space-11` à `--space-12` |

### 1.2 Radius

Univers serif/élégant → on évite les radius trop ronds (effet « SaaS friendly »). Ici radius **discrets** : juste assez pour adoucir, jamais bombés.

```css
:root {
  --radius-none: 0;
  --radius-sm:   2px;    /* inputs, badges */
  --radius-md:   4px;    /* boutons, petits éléments */
  --radius-lg:   8px;    /* cards, modales */
  --radius-full: 9999px; /* pills (réservé aux tags optionnels) */
}
```

Par défaut : **boutons `--radius-md`**, **cards `--radius-lg`**, **inputs `--radius-sm`**, **badges `--radius-sm`** (rectangulaires, plus « plaque gravée » que « bonbon »). Le `--radius-full` reste exceptionnel.

### 1.3 Shadows

Esthétique « atelier haut de gamme » : ombres **douces, basses, jamais bleutées**. Pas de profondeur cartoonesque. On utilise une teinte navy diluée (cohérence avec l'identité) plutôt que du noir pur.

```css
:root {
  --shadow-none: none;
  --shadow-xs:   0 1px 2px rgba(25, 29, 70, 0.04);
  --shadow-sm:   0 1px 3px rgba(25, 29, 70, 0.06), 0 1px 2px rgba(25, 29, 70, 0.04);
  --shadow-md:   0 4px 12px rgba(25, 29, 70, 0.06), 0 2px 4px rgba(25, 29, 70, 0.04);
  --shadow-lg:   0 12px 28px rgba(25, 29, 70, 0.08), 0 4px 10px rgba(25, 29, 70, 0.04);
  --shadow-xl:   0 24px 48px rgba(25, 29, 70, 0.10), 0 8px 16px rgba(25, 29, 70, 0.05);
}
```

Usage :
- `--shadow-xs` : hairline subtil pour la nav fixée au scroll
- `--shadow-sm` : card au repos
- `--shadow-md` : card au hover
- `--shadow-lg` : dropdown / mobile menu ouvert
- `--shadow-xl` : réservé modale / overlay (rare sur ce site)

### 1.4 Breakpoints (mobile-first)

```css
:root {
  --bp-sm:  480px;   /* large mobile */
  --bp-md:  768px;   /* tablette portrait */
  --bp-lg:  1024px;  /* tablette paysage / petit laptop */
  --bp-xl:  1280px;  /* desktop standard */
  --bp-2xl: 1536px;  /* large desktop */
}
```

> Convention CSS : `@media (min-width: 768px)`, etc. (mobile-first).
> Les composants exposés ci-dessous ne *passent en variant desktop* qu'à partir de **`md` (768px)** ou **`lg` (1024px)** selon le cas (nav par exemple bascule à `lg`).

### 1.5 Z-index scale

```css
:root {
  --z-base:      0;
  --z-raised:    10;    /* card hover, sticky local */
  --z-dropdown:  100;
  --z-sticky:    200;   /* header sticky */
  --z-overlay:   900;   /* overlay mobile menu */
  --z-modal:     1000;
  --z-toast:     1100;
}
```

### 1.6 Transitions / easing

Mouvements **courts et organiques** — pas de bounce, pas de spring exagéré. On veut une UI qui « pose » plutôt qu'elle « rebondit ».

```css
:root {
  /* Durées */
  --dur-instant: 80ms;
  --dur-fast:    150ms;
  --dur-base:    220ms;
  --dur-slow:    320ms;
  --dur-deliberate: 480ms;  /* fade hero, reveal */

  /* Easing */
  --ease-standard: cubic-bezier(0.2, 0.0, 0.2, 1);   /* défaut */
  --ease-out:      cubic-bezier(0.16, 1, 0.3, 1);    /* entrées (hover, reveal) */
  --ease-in:       cubic-bezier(0.4, 0, 1, 1);       /* sorties */
  --ease-inout:    cubic-bezier(0.65, 0, 0.35, 1);   /* déplacements continus */
}
```

**Règle pratique :** par défaut `transition: <prop> var(--dur-fast) var(--ease-standard)`. Pour les hover de couleur/fond on peut grimper à `--dur-base`. Tout ce qui dépasse `--dur-slow` doit être justifié.

---

## 2. Composants clés

> Convention de nommage : **BEM-like**, préfixé `e-` (Eureka).
> `.e-btn`, `.e-btn--primary`, `.e-btn__icon`. Lisible, pas de collision avec les libs si on en ajoute plus tard.

### 2.1 Button

**Variantes :** `primary` (or, action principale), `secondary` (navy outline, action secondaire), `ghost` (texte seul, dans une nav par ex.), `link` (mimique d'un lien inline mais ciblable comme button).

**États :** default, hover, focus-visible, active, disabled, loading (option).

**Tailles :** `sm` (32px de hauteur), `md` (default, 44px), `lg` (52px — réservé Hero CTA).

**Specs visuelles :**

| Token | Primary | Secondary | Ghost | Link |
|---|---|---|---|---|
| Background | `--color-gold` | transparent | transparent | transparent |
| Border | none | 1px `--color-navy` | none | none |
| Text | `--color-navy` | `--color-navy` | `--color-navy` | `--color-navy` |
| Hover bg | `--color-gold-600` | `--color-navy` | `--color-navy-100` | — |
| Hover text | `--color-navy` | `--color-white` | `--color-navy` | `--color-gold-600` |
| Padding (md) | `12px 24px` | `12px 24px` | `12px 16px` | `4px 0` |

```css
.e-btn {
  --_btn-bg: transparent;
  --_btn-fg: var(--color-navy);
  --_btn-border: transparent;
  --_btn-bg-hover: transparent;
  --_btn-fg-hover: var(--color-navy);

  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-3);
  padding: var(--space-4) var(--space-6);
  min-height: 44px;
  font-family: var(--font-serif);
  font-size: var(--fs-16);
  font-weight: 500;
  line-height: 1;
  letter-spacing: var(--tracking-normal);
  color: var(--_btn-fg);
  background-color: var(--_btn-bg);
  border: 1px solid var(--_btn-border);
  border-radius: var(--radius-md);
  cursor: pointer;
  text-decoration: none;
  transition:
    background-color var(--dur-base) var(--ease-standard),
    color var(--dur-base) var(--ease-standard),
    border-color var(--dur-base) var(--ease-standard),
    transform var(--dur-fast) var(--ease-standard),
    box-shadow var(--dur-fast) var(--ease-standard);
}

.e-btn:hover { background-color: var(--_btn-bg-hover); color: var(--_btn-fg-hover); border-color: var(--_btn-bg-hover); }
.e-btn:active { transform: translateY(1px); }
.e-btn:focus-visible { outline: 2px solid var(--color-focus-ring); outline-offset: 3px; }
.e-btn[disabled],
.e-btn[aria-disabled="true"] { opacity: 0.5; cursor: not-allowed; pointer-events: none; }

/* Variantes */
.e-btn--primary {
  --_btn-bg: var(--color-gold);
  --_btn-fg: var(--color-navy);
  --_btn-bg-hover: var(--color-gold-600);
  --_btn-fg-hover: var(--color-navy);
}
.e-btn--secondary {
  --_btn-bg: transparent;
  --_btn-fg: var(--color-navy);
  --_btn-border: var(--color-navy);
  --_btn-bg-hover: var(--color-navy);
  --_btn-fg-hover: var(--color-white);
}
.e-btn--ghost {
  --_btn-bg: transparent;
  --_btn-fg: var(--color-navy);
  --_btn-bg-hover: var(--color-navy-100);
  --_btn-fg-hover: var(--color-navy);
}
.e-btn--link {
  padding: 0;
  min-height: 0;
  border: none;
  background: none;
  color: var(--color-navy);
  text-decoration: underline;
  text-underline-offset: 4px;
  text-decoration-thickness: 1px;
}
.e-btn--link:hover { color: var(--color-gold-600); background: none; }

/* Tailles */
.e-btn--sm { min-height: 32px; padding: var(--space-3) var(--space-5); font-size: var(--fs-14); }
.e-btn--lg { min-height: 52px; padding: var(--space-5) var(--space-7); font-size: var(--fs-18); }

/* Avec icône */
.e-btn__icon { width: 1.1em; height: 1.1em; flex-shrink: 0; }
.e-btn__icon--leading  { margin-right: 0; }
.e-btn__icon--trailing { margin-left: 0; }
.e-btn--icon-only { padding: var(--space-4); aspect-ratio: 1; }
```

### 2.2 Link

**Variantes :** `inline` (dans un paragraphe, souligné par défaut), `standalone` (autonome, avec icône optionnelle, souligné au hover seulement).

```css
.e-link {
  color: var(--color-navy);
  text-decoration: underline;
  text-decoration-thickness: 1px;
  text-underline-offset: 3px;
  text-decoration-color: var(--color-gold);
  transition: color var(--dur-fast) var(--ease-standard),
              text-decoration-color var(--dur-fast) var(--ease-standard);
}
.e-link:hover {
  color: var(--color-gold-600);
  text-decoration-color: currentColor;
}
.e-link:focus-visible {
  outline: 2px solid var(--color-focus-ring);
  outline-offset: 3px;
  border-radius: var(--radius-sm);
}

.e-link--standalone {
  display: inline-flex;
  align-items: center;
  gap: var(--space-3);
  font-weight: 500;
  text-decoration: none;
}
.e-link--standalone::after {
  content: "";
  width: 1.5em;
  height: 1px;
  background-color: currentColor;
  transition: width var(--dur-base) var(--ease-out);
}
.e-link--standalone:hover::after { width: 2.25em; }
```

> Détail signature : le link standalone se prolonge d'un trait fin au hover — clin d'œil à l'esthétique « plaque gravée » et cohérent avec la `Section header` (voir 2.6).

### 2.3 Card

**Cas d'usage principal :** **carte pilier** (PAC / Clim / PV) sur la home. Aussi utilisable pour réalisations, certifications.

**Variantes :** `default` (surface claire, ombre douce), `bordered` (border navy fine, sans ombre — pour contextes plus sobres comme grilles dense), `feature` (avec accent or sur le bord supérieur — réservé aux 3 piliers principaux).

**États :** repos, hover (élévation + translation -2px), focus (sur la card si elle est cliquable en entier).

```css
.e-card {
  display: flex;
  flex-direction: column;
  gap: var(--space-5);
  padding: var(--space-7);
  background-color: var(--color-surface);
  border: 1px solid transparent;
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-sm);
  transition:
    transform var(--dur-base) var(--ease-out),
    box-shadow var(--dur-base) var(--ease-out),
    border-color var(--dur-base) var(--ease-standard);
}

.e-card--bordered {
  border-color: var(--color-border);
  box-shadow: none;
}

.e-card--feature {
  position: relative;
  padding-top: var(--space-8);
}
.e-card--feature::before {
  content: "";
  position: absolute;
  inset: 0 var(--space-7) auto var(--space-7);
  height: 2px;
  background-color: var(--color-gold);
}

/* Card cliquable */
.e-card--linked { cursor: pointer; text-decoration: none; color: inherit; }
.e-card--linked:hover { transform: translateY(-2px); box-shadow: var(--shadow-md); border-color: var(--color-gold); }
.e-card--linked:focus-visible { outline: 2px solid var(--color-focus-ring); outline-offset: 4px; }

/* Sous-éléments */
.e-card__icon { width: 32px; height: 32px; color: var(--color-navy); }
.e-card__title { font-family: var(--font-serif); font-size: var(--fs-24); line-height: var(--lh-snug); color: var(--color-navy); margin: 0; }
.e-card__text  { font-size: var(--fs-16); line-height: var(--lh-normal); color: var(--color-text); margin: 0; }
.e-card__footer { margin-top: auto; padding-top: var(--space-4); }
```

### 2.4 Input + Textarea + Label

Formulaire contact = pièce centrale. On vise lisibilité et confiance, pas du flat ultra-minimal.

**Variantes :** `default`, `error`, `success` (rare, sans doute juste après envoi).
**États :** default, hover (border foncé léger), focus (border navy + ring), disabled, error.

```css
.e-field {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}
.e-label {
  font-family: var(--font-serif);
  font-size: var(--fs-14);
  font-weight: 500;
  letter-spacing: var(--tracking-wide);
  color: var(--color-navy);
}
.e-label__required { color: var(--color-gold-600); margin-left: 2px; }

.e-input,
.e-textarea {
  width: 100%;
  padding: var(--space-4) var(--space-5);
  font-family: var(--font-serif);
  font-size: var(--fs-16);
  line-height: var(--lh-normal);
  color: var(--color-text);
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  transition:
    border-color var(--dur-fast) var(--ease-standard),
    box-shadow var(--dur-fast) var(--ease-standard),
    background-color var(--dur-fast) var(--ease-standard);
}
.e-input::placeholder,
.e-textarea::placeholder { color: var(--color-text-muted); font-style: italic; }

.e-input:hover,
.e-textarea:hover { border-color: var(--color-grey); }

.e-input:focus,
.e-textarea:focus {
  outline: none;
  border-color: var(--color-navy);
  box-shadow: 0 0 0 3px rgba(74, 123, 184, 0.18); /* halo bleu ciel */
}

.e-input[disabled],
.e-textarea[disabled] {
  background-color: var(--color-surface-alt);
  color: var(--color-text-muted);
  cursor: not-allowed;
}

.e-textarea {
  min-height: 140px;
  resize: vertical;
}

/* Erreur */
.e-field--error .e-input,
.e-field--error .e-textarea { border-color: #B23A3A; }
.e-field--error .e-input:focus,
.e-field--error .e-textarea:focus { box-shadow: 0 0 0 3px rgba(178, 58, 58, 0.18); }

.e-field__hint  { font-size: var(--fs-14); color: var(--color-text-muted); }
.e-field__error { font-size: var(--fs-14); color: #B23A3A; }
```

### 2.5 Badge / Tag

Pour **certifications** (QualiPV, QualiPAC), **marques partenaires** (Saunier Duval, Vaillant…), **statuts** (« en cours d'obtention »).

**Variantes :** `solid` (fond or, rare, focus fort), `soft` (fond gold-100, le plus fréquent), `outline` (border seule, pour partenaires/marques), `muted` (gris doux, pour statuts neutres).

Forme **rectangulaire** (radius-sm). Petites majuscules tracking large pour le côté « plaque ».

```css
.e-badge {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  padding: var(--space-2) var(--space-4);
  font-family: var(--font-serif);
  font-size: var(--fs-12);
  font-weight: 500;
  letter-spacing: var(--tracking-xwide);
  text-transform: uppercase;
  color: var(--color-navy);
  background-color: transparent;
  border: 1px solid transparent;
  border-radius: var(--radius-sm);
  white-space: nowrap;
  line-height: 1;
}
.e-badge__icon { width: 14px; height: 14px; }

.e-badge--solid   { background-color: var(--color-gold); }
.e-badge--soft    { background-color: var(--color-gold-100); }
.e-badge--outline { border-color: var(--color-navy); }
.e-badge--muted   { background-color: var(--color-grey-100); color: var(--color-text-muted); }

/* Modificateur "en cours" : muted + petit point pulsé */
.e-badge--pending::before {
  content: "";
  width: 6px;
  height: 6px;
  border-radius: var(--radius-full);
  background-color: var(--color-gold-600);
}
```

### 2.6 Section header

Titre + sous-titre + **ligne décorative or** (clin d'œil à la couleur signature, équivalent visuel d'une « ligne de devis »).

**Variantes :** `default` (gauche), `centered` (centré, pour grandes sections marketing).

```css
.e-section-header {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
  max-width: 640px;
  margin-bottom: var(--space-8);
}
.e-section-header--centered { align-items: center; text-align: center; margin-inline: auto; }

.e-section-header__eyebrow {
  font-family: var(--font-serif);
  font-size: var(--fs-12);
  font-weight: 500;
  letter-spacing: var(--tracking-xwide);
  text-transform: uppercase;
  color: var(--color-gold-600);
}

.e-section-header__title {
  font-family: var(--font-serif);
  font-size: var(--fs-30);
  line-height: var(--lh-tight);
  letter-spacing: var(--tracking-tight);
  color: var(--color-navy);
  margin: 0;
}
@media (min-width: 768px) {
  .e-section-header__title { font-size: var(--fs-38); }
}

.e-section-header__subtitle {
  font-size: var(--fs-18);
  line-height: var(--lh-normal);
  color: var(--color-text);
  margin: 0;
}

.e-section-header__rule {
  width: 48px;
  height: 2px;
  background-color: var(--color-gold);
  margin-top: var(--space-3);
  border: none;
}
```

### 2.7 Footer

**Structure recommandée :** 4 colonnes desktop, empilées mobile.

1. Identité (logo + baseline + adresse)
2. Pôles (liens vers PAC, Clim, PV, Plomberie)
3. Entreprise (À propos, Réalisations, Contact, Mentions légales)
4. Contact direct (téléphone, email, fiche Google, horaires)

Bandeau bas : copyright + crédits + certifications miniatures.

```css
.e-footer {
  background-color: var(--color-navy);
  color: var(--color-text-on-dark);
  padding: var(--space-10) 0 var(--space-7);
}
.e-footer a { color: var(--color-text-on-dark); text-decoration: none; }
.e-footer a:hover { color: var(--color-gold); }

.e-footer__grid {
  display: grid;
  gap: var(--space-8);
  grid-template-columns: 1fr;
}
@media (min-width: 768px) {
  .e-footer__grid { grid-template-columns: 1.4fr 1fr 1fr 1fr; gap: var(--space-7); }
}

.e-footer__col-title {
  font-family: var(--font-serif);
  font-size: var(--fs-14);
  letter-spacing: var(--tracking-xwide);
  text-transform: uppercase;
  color: var(--color-gold);
  margin: 0 0 var(--space-5);
}
.e-footer__list { list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: var(--space-3); }

.e-footer__bottom {
  margin-top: var(--space-8);
  padding-top: var(--space-6);
  border-top: 1px solid rgba(255,255,255,0.12);
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
  font-size: var(--fs-14);
  color: rgba(255,255,255,0.7);
}
@media (min-width: 768px) {
  .e-footer__bottom { flex-direction: row; justify-content: space-between; align-items: center; }
}
```

### 2.8 Navigation header

**Desktop (≥1024px) :** logo à gauche, liens centrés ou à droite, CTA « Devis » or à l'extrême droite.
**Mobile :** logo + bouton burger ; menu plein écran (overlay), pas de drawer latéral (plus simple, plus généreux).

Structure HTML suggérée :

```html
<header class="e-nav" data-state="closed">
  <div class="e-container e-nav__inner">
    <a class="e-nav__logo" href="/" aria-label="Eureka — accueil">
      <img src="/logo.svg" alt="" width="120" height="36" />
    </a>
    <nav class="e-nav__menu" aria-label="Navigation principale">
      <ul class="e-nav__list">
        <li><a class="e-nav__link" href="/pac">Pompe à chaleur</a></li>
        <li><a class="e-nav__link" href="/climatisation">Climatisation</a></li>
        <li><a class="e-nav__link" href="/photovoltaique">Photovoltaïque</a></li>
        <li><a class="e-nav__link" href="/plomberie">Plomberie</a></li>
        <li><a class="e-nav__link" href="/a-propos">À propos</a></li>
      </ul>
    </nav>
    <a class="e-btn e-btn--primary e-btn--sm e-nav__cta" href="/contact">Demander un devis</a>
    <button class="e-nav__burger" aria-label="Ouvrir le menu" aria-expanded="false" aria-controls="mobile-menu">
      <span></span><span></span><span></span>
    </button>
  </div>
  <div class="e-nav__mobile" id="mobile-menu" hidden> … </div>
</header>
```

```css
.e-nav {
  position: sticky;
  top: 0;
  z-index: var(--z-sticky);
  background-color: var(--color-bg);
  border-bottom: 1px solid transparent;
  transition: box-shadow var(--dur-base), border-color var(--dur-base);
}
.e-nav[data-scrolled="true"] {
  box-shadow: var(--shadow-xs);
  border-bottom-color: var(--color-border);
}
.e-nav__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-6);
  min-height: 72px;
}
.e-nav__logo img { display: block; height: 36px; width: auto; }

.e-nav__menu, .e-nav__cta { display: none; }
.e-nav__list { display: flex; gap: var(--space-6); list-style: none; padding: 0; margin: 0; }

.e-nav__link {
  font-family: var(--font-serif);
  font-size: var(--fs-16);
  color: var(--color-navy);
  text-decoration: none;
  padding: var(--space-3) 0;
  position: relative;
  transition: color var(--dur-fast) var(--ease-standard);
}
.e-nav__link::after {
  content: "";
  position: absolute;
  left: 0; right: 0; bottom: 0;
  height: 2px;
  background-color: var(--color-gold);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform var(--dur-base) var(--ease-out);
}
.e-nav__link:hover::after,
.e-nav__link[aria-current="page"]::after { transform: scaleX(1); }

@media (min-width: 1024px) {
  .e-nav__menu, .e-nav__cta { display: flex; }
  .e-nav__burger { display: none; }
}

/* Burger */
.e-nav__burger {
  display: inline-flex;
  flex-direction: column;
  gap: 5px;
  width: 44px;
  height: 44px;
  align-items: center;
  justify-content: center;
  background: none;
  border: none;
  cursor: pointer;
}
.e-nav__burger span {
  display: block;
  width: 22px;
  height: 1.5px;
  background-color: var(--color-navy);
  transition: transform var(--dur-base) var(--ease-out), opacity var(--dur-fast);
}
[aria-expanded="true"].e-nav__burger span:nth-child(1) { transform: translateY(6.5px) rotate(45deg); }
[aria-expanded="true"].e-nav__burger span:nth-child(2) { opacity: 0; }
[aria-expanded="true"].e-nav__burger span:nth-child(3) { transform: translateY(-6.5px) rotate(-45deg); }

/* Mobile menu — full screen */
.e-nav__mobile {
  position: fixed;
  inset: 72px 0 0;
  background-color: var(--color-bg);
  padding: var(--space-7) var(--space-6);
  display: flex;
  flex-direction: column;
  gap: var(--space-6);
  z-index: var(--z-overlay);
  overflow-y: auto;
}
.e-nav__mobile[hidden] { display: none; }
.e-nav__mobile a {
  font-family: var(--font-serif);
  font-size: var(--fs-24);
  color: var(--color-navy);
  text-decoration: none;
  padding: var(--space-4) 0;
  border-bottom: 1px solid var(--color-border);
}
```

> Côté JS React : on pilote `aria-expanded` sur le burger + `hidden` sur `.e-nav__mobile`, et on bloque le scroll body quand le menu mobile est ouvert (`document.body.style.overflow = 'hidden'`).

---

## 3. Layouts / patterns

### 3.1 Container

**Max-width recommandé : `1200px`** (compatible desktops standards, laisse respirer la grille de cards), gouttières mobiles `var(--space-5)` puis `var(--space-7)` desktop.

```css
.e-container {
  width: 100%;
  max-width: 1200px;
  margin-inline: auto;
  padding-inline: var(--space-5);
}
@media (min-width: 768px)  { .e-container { padding-inline: var(--space-7); } }
@media (min-width: 1280px) { .e-container { padding-inline: var(--space-8); } }

/* Variants */
.e-container--narrow { max-width: 760px; }   /* contenus longs (À propos, mentions) */
.e-container--wide   { max-width: 1440px; }  /* hero immersif, galeries */
```

### 3.2 Grille

**Recommandation : grille `auto-fit minmax()`** (pas de 12-col explicite).

Pourquoi : un site vitrine vend du contenu modulaire (3 piliers, 2-4 certifications, n réalisations). Le 12 col impose une rigidité (« calcule tes col-spans »), alors qu'`auto-fit` rend chaque section quasi-autonome côté dev et plus tolérante côté contenu (4 ou 5 partenaires logos s'auto-rangent sans casser).

On garde une **classe utilitaire 12-col** uniquement pour les rares cas où on doit ancrer précisément (ex : Hero asymétrique).

```css
.e-grid { display: grid; gap: var(--space-6); }
.e-grid--cols-2 { grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); }
.e-grid--cols-3 { grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); }
.e-grid--cols-4 { grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); }

/* 12 col explicite (réservé) */
.e-grid--12 {
  grid-template-columns: repeat(12, 1fr);
  gap: var(--space-6);
}
```

### 3.3 Pattern « Hero »

Layout type **2 colonnes desktop / empilé mobile**. À gauche : eyebrow + h1 + lead + 2 CTA (primary + secondary). À droite : visuel (photo installation soignée — clin d'œil au différenciant).

```html
<section class="e-hero">
  <div class="e-container e-hero__inner">
    <div class="e-hero__content">
      <span class="e-section-header__eyebrow">Artisan certifié — Maîtrise du climat</span>
      <h1 class="e-hero__title">Pompe à chaleur, climatisation, photovoltaïque.<br/>Une expertise, un devis, une installation.</h1>
      <p class="e-hero__lead">Eureka conçoit et installe vos équipements thermiques avec un soin tout particulier porté à l'esthétique : goulottes minimales, finitions soignées, conseil personnalisé.</p>
      <div class="e-hero__actions">
        <a class="e-btn e-btn--primary e-btn--lg" href="/contact">Demander un devis</a>
        <a class="e-btn e-btn--secondary e-btn--lg" href="/realisations">Voir nos installations</a>
      </div>
    </div>
    <figure class="e-hero__visual">
      <img src="/hero-installation.jpg" alt="Installation soignée d'une climatisation murale" />
    </figure>
  </div>
</section>
```

```css
.e-hero { padding: var(--space-10) 0; background-color: var(--color-bg); }
@media (min-width: 1024px) { .e-hero { padding: var(--space-11) 0; } }

.e-hero__inner {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-8);
  align-items: center;
}
@media (min-width: 1024px) {
  .e-hero__inner { grid-template-columns: 1.1fr 1fr; gap: var(--space-9); }
}

.e-hero__title {
  font-family: var(--font-serif);
  font-size: var(--fs-38);
  line-height: var(--lh-tight);
  letter-spacing: var(--tracking-tight);
  color: var(--color-navy);
  margin: var(--space-5) 0 var(--space-5);
}
@media (min-width: 768px)  { .e-hero__title { font-size: var(--fs-48); } }
@media (min-width: 1280px) { .e-hero__title { font-size: var(--fs-64); } }

.e-hero__lead {
  font-size: var(--fs-18);
  line-height: var(--lh-normal);
  max-width: 56ch;
  color: var(--color-text);
  margin: 0 0 var(--space-7);
}

.e-hero__actions { display: flex; flex-wrap: wrap; gap: var(--space-4); }

.e-hero__visual { margin: 0; border-radius: var(--radius-lg); overflow: hidden; box-shadow: var(--shadow-md); }
.e-hero__visual img { display: block; width: 100%; height: auto; aspect-ratio: 4/5; object-fit: cover; }
@media (min-width: 1024px) { .e-hero__visual img { aspect-ratio: 5/6; } }
```

### 3.4 Pattern « Section piliers »

3 cards `--feature` alignées, présentant PAC / Clim / PV. Idéalement chaque card a : icône, titre, description courte, lien standalone « Découvrir ce pôle ».

```html
<section class="e-section">
  <div class="e-container">
    <header class="e-section-header e-section-header--centered">
      <span class="e-section-header__eyebrow">Nos pôles</span>
      <h2 class="e-section-header__title">Trois expertises au service de votre confort</h2>
      <p class="e-section-header__subtitle">Pompe à chaleur, climatisation, photovoltaïque — chaque pôle est mené avec le même soin du détail.</p>
      <hr class="e-section-header__rule" />
    </header>

    <div class="e-grid e-grid--cols-3">
      <article class="e-card e-card--feature e-card--linked">
        <svg class="e-card__icon" aria-hidden="true">…</svg>
        <h3 class="e-card__title">Pompe à chaleur</h3>
        <p class="e-card__text">Installation, entretien et dépannage Saunier Duval &amp; Vaillant. 7 ans d'expérience, ambassadeur de la marque.</p>
        <div class="e-card__footer"><a class="e-link e-link--standalone" href="/pac">Découvrir le pôle PAC</a></div>
      </article>
      <!-- 2 autres cards -->
    </div>
  </div>
</section>

<style>
.e-section { padding: var(--space-10) 0; }
@media (min-width: 1024px) { .e-section { padding: var(--space-11) 0; } }
.e-section--alt { background-color: var(--color-surface-alt); }
</style>
```

### 3.5 Pattern « Section certifications »

Bandeau sobre. Badges `--soft` pour les obtenues, `--pending` pour celles en cours. Logos partenaires (Saunier Duval, Vaillant, FSI, Daikin…) en niveau de gris/monochrome avec hover en couleur.

```html
<section class="e-section e-section--alt">
  <div class="e-container">
    <header class="e-section-header e-section-header--centered">
      <span class="e-section-header__eyebrow">Garanties</span>
      <h2 class="e-section-header__title">Certifications &amp; partenaires</h2>
    </header>

    <div class="e-certif">
      <div class="e-certif__badges">
        <span class="e-badge e-badge--soft">QualiPV 36</span>
        <span class="e-badge e-badge--soft">CAP Chauffagiste</span>
        <span class="e-badge e-badge--soft">BP Froid</span>
        <span class="e-badge e-badge--muted e-badge--pending">QualiPAC — en cours</span>
      </div>
      <ul class="e-certif__partners">
        <li><img src="/partners/saunier-duval.svg" alt="Saunier Duval" /></li>
        <li><img src="/partners/vaillant.svg"      alt="Vaillant" /></li>
        <li><img src="/partners/daikin.svg"        alt="Daikin" /></li>
        <li><img src="/partners/mitsubishi.svg"    alt="Mitsubishi" /></li>
        <li><img src="/partners/fsi.svg"           alt="French Solar Industrie" /></li>
      </ul>
    </div>
  </div>
</section>
```

```css
.e-certif { display: flex; flex-direction: column; gap: var(--space-8); align-items: center; }
.e-certif__badges { display: flex; flex-wrap: wrap; gap: var(--space-3); justify-content: center; }
.e-certif__partners {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
  gap: var(--space-7);
  align-items: center;
  list-style: none;
  padding: 0;
  margin: 0;
  width: 100%;
  max-width: 960px;
}
.e-certif__partners img {
  display: block;
  max-height: 36px;
  width: auto;
  margin: 0 auto;
  filter: grayscale(1) opacity(0.65);
  transition: filter var(--dur-base) var(--ease-standard);
}
.e-certif__partners img:hover { filter: grayscale(0) opacity(1); }
```

### 3.6 Pattern « CTA contact » (fin de page)

Bandeau navy, centré, contraste élevé, message court + bouton primary or.

```html
<section class="e-cta-band">
  <div class="e-container e-cta-band__inner">
    <h2 class="e-cta-band__title">Un projet de rénovation énergétique ?</h2>
    <p class="e-cta-band__text">Étudions ensemble votre installation. Réponse sous 48h.</p>
    <div class="e-cta-band__actions">
      <a class="e-btn e-btn--primary e-btn--lg" href="/contact">Demander un devis</a>
      <a class="e-btn e-btn--ghost e-btn--lg" href="tel:+33...">Nous appeler</a>
    </div>
  </div>
</section>
```

```css
.e-cta-band {
  background-color: var(--color-navy);
  color: var(--color-text-on-dark);
  padding: var(--space-10) 0;
  position: relative;
  overflow: hidden;
}
.e-cta-band::before {
  /* Filet or décoratif en haut */
  content: "";
  position: absolute;
  top: 0; left: 50%;
  transform: translateX(-50%);
  width: 64px;
  height: 2px;
  background-color: var(--color-gold);
}
.e-cta-band__inner { display: flex; flex-direction: column; align-items: center; gap: var(--space-5); text-align: center; }
.e-cta-band__title { font-family: var(--font-serif); font-size: var(--fs-30); line-height: var(--lh-tight); margin: 0; }
@media (min-width: 768px) { .e-cta-band__title { font-size: var(--fs-38); } }
.e-cta-band__text { font-size: var(--fs-18); color: rgba(255,255,255,0.85); margin: 0; }

.e-cta-band__actions { display: flex; flex-wrap: wrap; gap: var(--space-4); justify-content: center; }
/* Le ghost dans un fond sombre : on adapte */
.e-cta-band .e-btn--ghost { color: var(--color-white); }
.e-cta-band .e-btn--ghost:hover { background-color: rgba(255,255,255,0.1); color: var(--color-white); }
```

---

## 4. Iconographie

### Recommandation : **Lucide** (`lucide-react`)

**Pourquoi Lucide plutôt qu'autre :**

| Critère | Lucide | Tabler | Phosphor |
|---|---|---|---|
| Style | Linéaire 2px, **arrondis doux** | Linéaire 2px, plus géométrique | Linéaire variable, plus illustré |
| Cohérence avec serif | **Excellente** : les terminaisons arrondies de Lucide font écho aux empattements doux de Garamond | Bonne mais plus « tech » | Bonne mais plus expressive |
| Couverture | 1400+ icônes, dont matériel chauffage/climat | Très large | Très large mais plus « rich » |
| Poids bundle (React tree-shakable) | Léger | Léger | Plus lourd (variantes) |
| Maintenance | Très active | Très active | Active |

Pour un site artisan où l'icône doit **soutenir le mot, pas crier** — Lucide gagne. On évite les icônes pleines (Phosphor `fill`, Heroicons `solid`) qui contredisent l'élégance du serif.

### Specs

- **Stroke par défaut** : `1.5px` (légèrement plus fin que le défaut Lucide à 2px → plus raffiné, cohérent avec le serif). À paramétrer via prop `strokeWidth={1.5}` sur `<Icon />`.
- **Tailles standard** :
  - `16px` — inline texte, badges
  - `20px` — boutons (icône leading/trailing)
  - `24px` — items de menu, footer
  - `32px` — cards piliers (`.e-card__icon`)
  - `48px` — hero / grandes section feature (rare)
- **Couleur par défaut** : `currentColor` (héritage du parent — par défaut donc `--color-navy` sur fond clair, `--color-white` sur fond sombre).
- **Couleur d'accent** : `--color-gold-600` quand l'icône doit attirer l'œil (hero step, certif obtenue…).
- **Padding tactile** : si l'icône est dans un bouton icon-only, garantir une zone cliquable de **44×44px minimum** (cf. accessibilité §5).

### Mapping suggéré

| Concept | Icône Lucide |
|---|---|
| Pompe à chaleur | `Thermometer` ou `Fan` |
| Climatisation | `Snowflake` |
| Photovoltaïque | `SunMedium` ou `PanelTop` |
| Plomberie | `Droplet` ou `Wrench` |
| Devis | `FileText` |
| Contact / téléphone | `Phone` |
| Email | `Mail` |
| Adresse | `MapPin` |
| Certification | `BadgeCheck` |
| Étape parcours | `CircleDot` (1, 2, 3) |
| Lien externe | `ArrowUpRight` |

---

## 5. Accessibilité — règles minimum

### Focus visible
- **Toujours** : `:focus-visible { outline: 2px solid var(--color-focus-ring); outline-offset: 3px; }`. Jamais `outline: none` sans alternative.
- L'`outline-offset: 3px` permet à la ring d'être visible même sur fonds sombres (les composants navy l'embrassent).

### Cibles tactiles
- Minimum **44×44px** pour tout élément interactif (recommandation Apple HIG / WCAG 2.5.5 niveau AAA).
- C'est pourquoi `.e-btn` a `min-height: 44px`, et `.e-nav__burger` a `width/height: 44px`.

### Contrastes (WCAG AA)
Vérifications faites sur la palette :

| Combinaison | Ratio | Verdict |
|---|---|---|
| `--color-navy` (#191D46) sur `--color-ivory` (#FAF7F0) | ~14:1 | AAA |
| `--color-navy` sur `--color-gold` (#EDC93A) | ~9.4:1 | AAA |
| `--color-white` sur `--color-navy` | ~14:1 | AAA |
| `--color-gold-600` (#D4B22E) sur `--color-white` | ~2.5:1 | **Insuffisant pour texte body** — réservé aux titres décoratifs ≥ 24px (large text AA = 3:1) ou utilisé en background. Pour body, utiliser navy. |
| `--color-grey` (#9C9C9C) sur `--color-white` | ~2.85:1 | **Réservé texte muted secondaire ≥ 18px**. Pour body normal, préférer `--color-text`. |

→ **Règle :** texte de corps **toujours** sur `--color-text` (ou `--color-text-on-dark` sur fond navy). `--color-text-muted` réservé à du texte secondaire ≥ 18px.

### Sémantique
- Chaque section décorative (Hero, CTA band) utilise `<section>` avec un `<h1>`/`<h2>` réel.
- Les badges porteurs de sens (« en cours d'obtention ») doivent avoir un `<span class="visually-hidden">` complémentaire si l'information n'est pas dans le texte visible.
- Le burger expose `aria-expanded`, `aria-controls`, et le menu ouvert reçoit le focus sur le premier lien.
- La nav principale est wrappée dans `<nav aria-label="Navigation principale">`.

### Mouvement
Respecter `prefers-reduced-motion` :

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

### Utilitaire visually-hidden

```css
.visually-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}
```

---

## 6. Récapitulatif d'organisation des fichiers (suggestion)

```
src/
├─ styles/
│  ├─ tokens.css         # § 0, 1 : couleurs, typo, spacing, radius, shadow, bp, z, motion
│  ├─ reset.css          # reset minimaliste (modern-normalize ou maison)
│  ├─ utilities.css      # .e-container, .e-grid, .visually-hidden
│  └─ index.css          # @import des 3 ci-dessus
└─ components/
   ├─ Button/Button.tsx + Button.css       (.e-btn*)
   ├─ Card/Card.tsx + Card.css             (.e-card*)
   ├─ Field/Field.tsx + Field.css          (.e-field, .e-input, .e-textarea, .e-label)
   ├─ Badge/Badge.tsx + Badge.css          (.e-badge*)
   ├─ SectionHeader/...                    (.e-section-header*)
   ├─ Nav/Nav.tsx + Nav.css                (.e-nav*)
   ├─ Footer/Footer.tsx + Footer.css       (.e-footer*)
   └─ patterns/Hero, CtaBand, Pillars, Certifications
```

> Chaque composant importe son `.css` co-localisé. Les CSS custom properties locales aux composants utilisent un préfixe `--_` (exemple : `--_btn-bg`) pour signaler qu'elles ne sont pas exposées comme tokens publics.
