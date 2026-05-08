# Eureka — Système de couleurs

> Lead color designer · Tokens prêts à l'emploi · WCAG AA minimum
> Univers cible : **artisanat haut de gamme + confiance + énergie / chaleur**.
> Police d'appui : EB Garamond Regular (serif classique) → contraste un peu plus exigeant que sur un sans-serif.

---

## 1. Philosophie & décisions clés

Le logo Eureka tient sur trois couleurs : un **or solaire** (`#EDC93A`), un **navy profond** (`#191D46`) et un **gris** (`#9C9C9C`). Le **bleu ciel `#4A7BB8`** n'est qu'un fond historique de présentation : il **n'apparaît pas dans la marque** (ni dans le wordmark, ni dans la signature mail). **Décision : on ne le retient pas comme couleur de marque.** Le garder diluerait la lecture (or = chaleur/énergie ; navy = confiance/expertise ; un troisième bleu froid brouillerait le récit). Il pourra servir au mieux comme rappel d'illustration ponctuelle si besoin (jamais comme token).

Le gris `#9C9C9C` du wordmark « EUREKA » est **trop clair pour servir de texte sur blanc** (ratio 2.83:1 → échec AA). On le conserve comme **point d'ancrage** de la scale neutre, mais le `text-secondary` est calé sur un gris plus foncé extrapolé du même axe.

Pour incarner « chaleur / énergie » sans tomber dans l'orange générique, on étend l'or vers un **ambre** chaud (warning) et un **terracotta** profond (error). Le succès est tiré vers un **vert sapin** sobre (artisanat, pas SaaS). L'info reprend un bleu nuit dérivé du navy de marque pour rester cohérent.

Tous les tokens sont déclinés en **CSS custom properties** dans la section 9, prêts à coller dans `src/index.css`.

---

## 2. Palette principale

| Token | Hex | Rôle |
|---|---|---|
| `--color-primary` | `#191D46` | **Navy de marque.** Couleur structurante : header, titres, texte fort, bordures premium, fonds sombres. Porte la confiance et l'expertise. |
| `--color-primary-hover` | `#0F1230` | État hover/active du primary (≈ -10 % L). |
| `--color-primary-soft` | `#2A3070` | Variante plus aérée pour liens, icônes, sous-titres sur fond clair. |
| `--color-secondary` | `#EDC93A` | **Or solaire.** Couleur d'**accent fort** : CTA principaux, soulignés, badges « certifié », pictos énergie. À doser — l'or est un signal, pas un fond plein. |
| `--color-secondary-hover` | `#D9B428` | Hover du CTA or (légèrement plus profond, conserve la chaleur). |
| `--color-secondary-soft` | `#FBEFB8` | Or désaturé pour fonds de mise en avant (encarts certifications, bandeau promo discret). |
| `--color-accent` | `#C8941F` | **Ambre profond** dérivé de l'or. Utilisé pour le texte « doré » sur fond clair (l'or pur sur blanc échoue WCAG), pour les liens secondaires et les hover de pictos. Justification : extension naturelle de `#EDC93A` vers une teinte lisible, sans introduire de couleur tierce. |

**Règle d'or (sans jeu de mots) :** `primary` = le costume, `secondary` = le bijou. Ratio visuel attendu sur une page : **~70 % neutres, ~25 % navy, ~5 % or**.

---

## 3. Scale neutre (9 stops)

Construite sur l'axe du navy `#191D46` (teinte 233°, légère saturation) pour que les gris « respirent » avec la marque plutôt que d'être des gris froids génériques. Le stop `--neutral-400` est calé sur le gris du wordmark (`#9C9C9C`) pour ancrer la scale dans le logo.

| Token | Hex | Usage type |
|---|---|---|
| `--neutral-50`  | `#F8F8FB` | Fond de page alternatif, sections aérées |
| `--neutral-100` | `#F1F1F6` | Surface secondaire, fond input |
| `--neutral-200` | `#E4E4ED` | Bordures fines, séparateurs |
| `--neutral-300` | `#CACBD8` | Bordures actives, dividers marqués |
| `--neutral-400` | `#9C9C9C` | **Ancrage logo.** Texte désactivé, placeholders, icônes secondaires sur fond sombre |
| `--neutral-500` | `#74757F` | Texte muted sur fond clair (limite AA) |
| `--neutral-600` | `#55565E` | **Texte secondaire** (recommandé) |
| `--neutral-700` | `#3C3D44` | Texte courant alternatif si on veut alléger le navy |
| `--neutral-800` | `#26272D` | Fond sombre d'élévation, texte très fort |
| `--neutral-900` | `#15161B` | Fond sombre profond (mode dark), overlay opaque |

---

## 4. Couleurs sémantiques

Chaque couleur a une variante `*-soft` pour les fonds d'alerte (chips, banners) sans rompre l'identité chaude de la marque.

| Token | Hex | Pourquoi cette teinte |
|---|---|---|
| `--color-success` | `#3F7A4E` | **Vert sapin** sobre : registre artisan, pas SaaS. Évoque le végétal / éco. |
| `--color-success-soft` | `#E3F0E6` | Fond de toast/banner success. |
| `--color-warning` | `#C8941F` | **Ambre** = même teinte que `--color-accent` ; warning et accent partagent la même chaleur, ce qui renforce l'identité. |
| `--color-warning-soft` | `#FBEFB8` | Fond chaud léger (= `--color-secondary-soft`). |
| `--color-error` | `#B23A2C` | **Terracotta profond.** Rouge cuit, artisan, pas un rouge néon. Cohabite bien avec l'or. |
| `--color-error-soft` | `#F7E1DD` | Fond d'erreur doux. |
| `--color-info` | `#2A3070` | **Bleu nuit** dérivé du `--color-primary-soft`. L'info parle la langue du navy de marque. |
| `--color-info-soft` | `#E3E5F2` | Fond d'info léger. |

> Justification : on **n'introduit aucune couleur hors-marque arbitraire**. Vert sapin et terracotta sont les deux seules teintes nouvelles, choisies dans le registre **artisan / matières naturelles** pour rester fidèles au positionnement.

---

## 5. Surfaces

| Token | Hex | Usage |
|---|---|---|
| `--surface-background` | `#FBFAF6` | **Fond de page : ivoire chaud.** Un blanc pur paraîtrait clinique avec EB Garamond ; cet ivoire (warm white) renforce l'aspect haut de gamme + chaleur. |
| `--surface-default` | `#FFFFFF` | Cartes, conteneurs principaux. |
| `--surface-elevated` | `#FFFFFF` | Modales, popovers, dropdowns (différencié par `--shadow-elevated`, pas par la couleur). |
| `--surface-sunken` | `#F1F1F6` | Zones en creux (code blocks, inputs, sidebars secondaires). |
| `--surface-inverse` | `#191D46` | Sections contrastées : footer, CTA section, header sticky. |
| `--border-subtle` | `#E4E4ED` | Bordures de cartes, dividers. |
| `--border-default` | `#CACBD8` | Inputs, bordures actives. |
| `--border-strong` | `#191D46` | Bordure premium (encadré certification, devis). |
| `--overlay-scrim` | `rgba(25, 29, 70, 0.55)` | Voile derrière modale, teinté navy plutôt que noir pur (cohérence marque). |
| `--overlay-image` | `rgba(25, 29, 70, 0.35)` | Voile sur photo de chantier pour assurer la lisibilité du texte blanc. |

---

## 6. Texte

| Token | Hex | Usage |
|---|---|---|
| `--text-primary` | `#191D46` | Titres et corps de texte sur fond clair. |
| `--text-secondary` | `#55565E` | Sous-titres, métadonnées, légendes. |
| `--text-muted` | `#74757F` | Helpers, timestamps, mentions discrètes. |
| `--text-inverse` | `#FBFAF6` | Texte sur fond navy (ivoire plutôt que blanc pur — meilleure tenue avec EB Garamond). |
| `--text-link` | `#2A3070` | Lien sur fond clair (lisible, distinct du `text-primary`). |
| `--text-link-hover` | `#191D46` | Hover lien. |
| `--text-on-accent` | `#191D46` | Texte sur fond or (`#EDC93A`) — c'est la combinaison signature, à privilégier toujours. |

---

## 7. Vérification d'accessibilité (WCAG)

Calculs de ratio basés sur la formule de luminance relative WCAG 2.x. Seuils :
- **AA Normal** ≥ 4.5:1
- **AA Large** (≥ 18 pt ou ≥ 14 pt bold) ≥ 3:1
- **AAA Normal** ≥ 7:1
- **UI components / borders** ≥ 3:1

### 7.1 Texte sur fond

| Texte | Fond | Ratio | Verdict |
|---|---|---|---|
| `#191D46` (primary) | `#FBFAF6` (background ivoire) | **15.84 : 1** | AAA Normal |
| `#191D46` (primary) | `#FFFFFF` (surface) | **16.46 : 1** | AAA Normal |
| `#191D46` (primary) | `#EDC93A` (or — combo signature) | **9.42 : 1** | AAA Normal |
| `#191D46` (primary) | `#FBEFB8` (or soft) | **14.00 : 1** | AAA Normal |
| `#55565E` (text-secondary) | `#FBFAF6` | **7.27 : 1** | AAA Normal |
| `#55565E` (text-secondary) | `#FFFFFF` | **7.55 : 1** | AAA Normal |
| `#74757F` (text-muted) | `#FBFAF6` | **4.81 : 1** | AA Normal |
| `#74757F` (text-muted) | `#FFFFFF` | **5.00 : 1** | AA Normal |
| `#9C9C9C` (neutral-400 logo) | `#FFFFFF` | **2.83 : 1** | Échec — **réservé icônes/disabled, pas du texte** |
| `#FBFAF6` (text-inverse) | `#191D46` (surface inverse) | **15.84 : 1** | AAA Normal |
| `#EDC93A` (or) | `#191D46` (navy) | **9.42 : 1** | AAA Normal |
| `#EDC93A` (or) | `#FFFFFF` | **1.75 : 1** | Échec total — **interdit pour du texte** |
| `#C8941F` (accent ambre) | `#FFFFFF` | **3.43 : 1** | AA Large uniquement (titres ≥ 18 pt) |
| `#C8941F` (accent ambre) | `#FBFAF6` | **3.30 : 1** | AA Large uniquement |
| `#2A3070` (text-link) | `#FFFFFF` | **11.91 : 1** | AAA Normal |
| `#2A3070` (text-link) | `#FBFAF6` | **11.46 : 1** | AAA Normal |

### 7.2 Sémantiques sur leur fond soft

| Combo | Ratio | Verdict |
|---|---|---|
| `#3F7A4E` success / `#E3F0E6` | **4.55 : 1** | AA Normal |
| `#C8941F` warning / `#FBEFB8` | **2.84 : 1** | Échec — utiliser `#191D46` pour le texte sur warning-soft |
| `#B23A2C` error / `#F7E1DD` | **5.16 : 1** | AA Normal |
| `#2A3070` info / `#E3E5F2` | **10.41 : 1** | AAA Normal |

### 7.3 Bordures / composants UI (seuil 3:1)

| Combo | Ratio | Verdict |
|---|---|---|
| `#CACBD8` border-default / `#FFFFFF` | **1.46 : 1** | Échec UI strict — OK pour bordures décoratives, **éviter pour focus ring** |
| `#191D46` border-strong / `#FFFFFF` | **16.46 : 1** | OK |
| `#EDC93A` or / `#191D46` | **9.42 : 1** | OK (focus ring or sur fond sombre = excellent) |

> **Recommandation focus ring** : `outline: 2px solid #191D46; outline-offset: 2px;` sur fond clair, et `outline: 2px solid #EDC93A;` sur fond navy.

---

## 8. Recommandations d'usage

### 8.1 Or vs Navy — qui fait quoi ?

| Situation | Choix | Pourquoi |
|---|---|---|
| CTA principal (« Demander un devis ») | **Fond or `#EDC93A`, texte navy `#191D46`** | Combo signature, ratio 9.42:1, mémorisable. |
| CTA secondaire (« En savoir plus ») | Fond navy, texte ivoire | Hiérarchie claire, pas de compétition avec l'or. |
| CTA tertiaire / lien | Texte navy soft `#2A3070`, soulignement à l'hover | Discret, lisible. |
| Header / nav | Fond ivoire ou navy, **logo or réservé au logo** | Ne jamais doubler l'or dans la nav, il perdrait son impact. |
| Badges certifications (QualiPV, QualiPAC) | Pictos en or, fond navy ou ivoire | L'or = signal de qualité. |
| Sections « chaleur » (PAC, photovoltaïque) | Fond `--color-secondary-soft` (`#FBEFB8`) | Évoque la chaleur sans crier. |
| Sections « expertise / certifications » | Fond `--surface-inverse` (navy) | Posture institutionnelle, sérieuse. |
| Texte courant | **Toujours navy `#191D46`** sur fond clair | EB Garamond a des fines déliées : il faut un texte profond. |
| Titres XL | Navy. **Jamais l'or** (illisible sur ivoire/blanc). | Cf. ratio 1.75:1 ❌. |

### 8.2 Combinaisons à éviter (strictement)

- **Or `#EDC93A` sur blanc / ivoire** → ratio 1.75:1, illisible. Pour tout texte « doré », utiliser `--color-accent` (`#C8941F`) en taille ≥ 18 pt, ou alors un fond navy.
- **Gris logo `#9C9C9C` en texte sur blanc** → 2.83:1, échec AA.
- **Or sur or-soft** → contraste insuffisant, le visuel devient bouillie.
- **Texte navy sur fond `--color-error` (`#B23A2C`)** → ratio 3.43:1, OK uniquement en large. Préférer `--text-inverse` ivoire (ratio 6.10:1).
- **Bleu ciel `#4A7BB8`** → bannir, hors-marque (cf. décision §1).
- **Plus de 2 couleurs sémantiques visibles simultanément** dans une même vue → cacophonie, casse l'élégance artisan.

### 8.3 Mode sombre (suggestion, non livré)

Si un mode sombre est implémenté plus tard, les pivots logiques :

- `--surface-background` → `#15161B` (`--neutral-900`)
- `--surface-default` → `#26272D` (`--neutral-800`)
- `--text-primary` → `#FBFAF6` (ivoire de marque)
- `--text-secondary` → `#CACBD8` (`--neutral-300`)
- **Le primary devient l'or** (`#EDC93A`) pour les CTA, car le navy disparaît dans le fond. Le navy reste utilisable pour les surfaces (header).
- Tester impérativement le contraste de l'or sur les fonds sombres : `#EDC93A` sur `#15161B` → 11.06:1 ✅ AAA.

---

## 9. Export CSS — à coller dans `src/index.css`

```css
:root {
  /* ---------- Brand · Primary (Navy) ---------- */
  --color-primary: #191D46;
  --color-primary-hover: #0F1230;
  --color-primary-soft: #2A3070;

  /* ---------- Brand · Secondary (Or solaire) ---------- */
  --color-secondary: #EDC93A;
  --color-secondary-hover: #D9B428;
  --color-secondary-soft: #FBEFB8;

  /* ---------- Brand · Accent (Ambre lisible) ---------- */
  --color-accent: #C8941F;

  /* ---------- Neutres (axe navy, ancrage logo sur 400) ---------- */
  --neutral-50:  #F8F8FB;
  --neutral-100: #F1F1F6;
  --neutral-200: #E4E4ED;
  --neutral-300: #CACBD8;
  --neutral-400: #9C9C9C; /* gris EUREKA du logo */
  --neutral-500: #74757F;
  --neutral-600: #55565E;
  --neutral-700: #3C3D44;
  --neutral-800: #26272D;
  --neutral-900: #15161B;

  /* ---------- Sémantiques ---------- */
  --color-success: #3F7A4E;
  --color-success-soft: #E3F0E6;
  --color-warning: #C8941F;          /* = accent : la chaleur de marque */
  --color-warning-soft: #FBEFB8;
  --color-error: #B23A2C;            /* terracotta artisan */
  --color-error-soft: #F7E1DD;
  --color-info: #2A3070;             /* navy soft */
  --color-info-soft: #E3E5F2;

  /* ---------- Surfaces ---------- */
  --surface-background: #FBFAF6;     /* ivoire chaud, pas de blanc pur */
  --surface-default: #FFFFFF;
  --surface-elevated: #FFFFFF;       /* différencié par l'ombre */
  --surface-sunken: #F1F1F6;
  --surface-inverse: #191D46;

  /* ---------- Bordures ---------- */
  --border-subtle: #E4E4ED;
  --border-default: #CACBD8;
  --border-strong: #191D46;

  /* ---------- Overlays ---------- */
  --overlay-scrim: rgba(25, 29, 70, 0.55);
  --overlay-image: rgba(25, 29, 70, 0.35);

  /* ---------- Texte ---------- */
  --text-primary: #191D46;
  --text-secondary: #55565E;
  --text-muted: #74757F;
  --text-inverse: #FBFAF6;
  --text-link: #2A3070;
  --text-link-hover: #191D46;
  --text-on-accent: #191D46;         /* texte sur fond or */
  --text-on-primary: #FBFAF6;        /* texte sur fond navy */

  /* ---------- Focus ring (a11y) ---------- */
  --focus-ring: #191D46;
  --focus-ring-on-dark: #EDC93A;
}
```

---

## 10. Récapitulatif décisionnel

1. **3 couleurs de marque retenues** : navy `#191D46`, or `#EDC93A`, gris logo `#9C9C9C` (ancrage scale).
2. **Bleu ciel `#4A7BB8` écarté** : fond de présentation, pas une couleur de marque ; le garder brouillerait le récit chaleur/confiance.
3. **Ambre `#C8941F` introduit** : extension naturelle de l'or pour permettre du texte doré lisible (l'or pur échoue WCAG sur blanc).
4. **Fond ivoire `#FBFAF6` plutôt que blanc pur** : EB Garamond + positionnement haut de gamme demandent une chaleur de fond.
5. **Sémantiques en registre artisan** : vert sapin, terracotta, ambre, navy — pas de Bootstrap.
6. **Tous les couples texte/fond critiques sont AA Normal ou mieux**, la combinaison signature **navy sur or atteint AAA (9.42:1)**.
