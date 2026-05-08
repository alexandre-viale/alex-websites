# Studio Racine — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a 5-page Astro 6 portfolio site for the fictional landscape design studio "Studio Racine" inside the existing pnpm-workspaces monorepo, fulfilling the design captured in `docs/superpowers/specs/2026-05-08-studio-racine-design.md`.

**Architecture:** New workspace under `sites/studio-racine.fr/` (Astro 6, mirrors eureka-clim's stack and conventions but with its own visual identity). Each of the 5 pages (Accueil, Approche, Réalisations, Services, Contact) is a `.astro` file under `src/pages/`. Shared chrome (header/footer/layout) lives under `src/layouts/` and `src/components/`. Réalisations are driven by a typed content collection (8 markdown files). Images use `astro:assets` with Unsplash sources downloaded locally. A toast-only contact form (vanilla JS) demos the UX without a backend.

**Tech Stack:** Astro 6 + TypeScript, pnpm workspace, `@fontsource-variable/{inter,cormorant-garamond}`, `lucide-astro`, `@astrojs/sitemap`, `sharp` (explicit dep, per monorepo CLAUDE.md), no JS framework.

**Pre-flight expectations:**
- The pnpm monorepo is initialized at `/Users/alexandreviale/Documents/dev/websites-ei/` and pushed to `git@github.com:AnvilStudioFrance/alex-websites.git`.
- `node -v` ≥ 22.12.0 (Bash sessions may need `export PATH="/opt/homebrew/opt/node@22/bin:$PATH"` prepended).
- `pnpm -v` ≥ 10.
- Working tree is clean.
- The spec at `docs/superpowers/specs/2026-05-08-studio-racine-design.md` is the source of truth for content, palette, typography, IA, and persona.

---

## File structure (target)

```
sites/studio-racine.fr/
├── .gitignore                      # mirror eureka's
├── astro.config.mjs
├── package.json                    # name: "studio-racine"
├── tsconfig.json
├── public/
│   └── favicon.svg
└── src/
    ├── pages/
    │   ├── index.astro             # Accueil
    │   ├── approche.astro
    │   ├── realisations.astro
    │   ├── services.astro
    │   └── contact.astro
    ├── layouts/
    │   └── BaseLayout.astro
    ├── components/
    │   ├── Header.astro
    │   ├── Footer.astro
    │   ├── Hero.astro
    │   ├── PrincipleCard.astro
    │   ├── RealisationCard.astro
    │   ├── ServiceBlock.astro
    │   ├── PullQuote.astro
    │   └── ContactForm.astro
    ├── content/
    │   ├── config.ts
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
    │   ├── tokens.css
    │   ├── base.css
    │   └── components.css
    └── assets/
        └── images/                 # 12-15 Unsplash photos downloaded locally
```

---

## Photo sourcing strategy

**Approach:** download photos from Unsplash directly to `src/assets/images/` and reference them via Astro's `<Image>` component for automatic optimization (resize, format conversion, lazy loading).

**Photos needed (15 total):**
1. `hero-accueil.jpg` — large established garden with strong design lines (e.g. parterre + topiary)
2. `hero-approche.jpg` — intimate detail (hands planting, soil, single plant)
3. `hero-realisations.jpg` — montage-feel garden, depth and scale
4. `hero-services.jpg` — designer at work or planning, neutral
5. `hero-contact.jpg` — texture shot (foliage close-up)
6. `camille-portrait.jpg` — woman ~35 working outdoors, softly lit
7. `service-conception.jpg` — design plans, sketch, plan
8. `service-amenagement.jpg` — chantier in progress
9. `service-suivi.jpg` — pruning / seasonal care
10. `service-etudes.jpg` — biodiversity field study
11. `realisation-bastide.jpg` — manicured private garden
12. `realisation-cour.jpg` — urban courtyard
13. `realisation-verger.jpg` — orchard / kitchen garden
14. `realisation-belvedere.jpg` — terrace with view
15. `realisation-cloitre.jpg` — patio / cloister
16. `realisation-coteau.jpg` — landscape park
17. `realisation-jardin-sec.jpg` — dry / mediterranean garden
18. `realisation-toiture.jpg` — green roof

(That's 18; we'll source 18 to match all 8 réalisations + assets. Spec said 12-15; bumping to 18 because it removes the need for any duplication.)

The actual Unsplash photo selection happens in **Task 11**. The plan's earlier tasks use temporary placeholder images (a single small SVG placeholder reused across the layout) so dev/build keep working.

---

## Task 1: Scaffold the new workspace

**Files:**
- Create: `sites/studio-racine.fr/package.json`
- Create: `sites/studio-racine.fr/astro.config.mjs`
- Create: `sites/studio-racine.fr/tsconfig.json`
- Create: `sites/studio-racine.fr/.gitignore`
- Modify: `pnpm-lock.yaml` (auto via pnpm install)

- [ ] **Step 1.1: Create directory and minimal files**

```bash
cd /Users/alexandreviale/Documents/dev/websites-ei
mkdir -p sites/studio-racine.fr/src/{pages,layouts,components,content/realisations,styles,assets/images} sites/studio-racine.fr/public
```

Verify: `ls sites/studio-racine.fr/src/` returns `assets components content layouts pages styles`.

- [ ] **Step 1.2: Write `sites/studio-racine.fr/package.json`**

```json
{
  "name": "studio-racine",
  "type": "module",
  "version": "0.0.1",
  "engines": {
    "node": ">=22.12.0"
  },
  "scripts": {
    "dev": "astro dev",
    "build": "astro build",
    "preview": "astro preview",
    "astro": "astro"
  },
  "dependencies": {
    "@astrojs/sitemap": "^3.7.2",
    "@fontsource-variable/cormorant-garamond": "^5.2.0",
    "@fontsource-variable/inter": "^5.2.8",
    "astro": "^6.2.2",
    "lucide-astro": "^0.556.0",
    "sharp": "^0.34.0"
  }
}
```

The `name: "studio-racine"` is critical — it's used by `pnpm --filter studio-racine`.

- [ ] **Step 1.3: Write `sites/studio-racine.fr/astro.config.mjs`**

```js
// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://studio-racine.fr",
  integrations: [sitemap()],
  image: {
    // Allow remote images from Unsplash during transition tasks; can stay enabled.
    domains: ["images.unsplash.com"],
  },
  build: {
    format: "directory",
  },
});
```

- [ ] **Step 1.4: Write `sites/studio-racine.fr/tsconfig.json`**

```json
{
  "extends": "astro/tsconfigs/strict",
  "include": [".astro/types.d.ts", "**/*"],
  "exclude": ["dist"]
}
```

- [ ] **Step 1.5: Write `sites/studio-racine.fr/.gitignore`**

```gitignore
# build output
dist/
# generated types
.astro/

# dependencies (workspace root handles this, but keep local for safety)
node_modules/

# environment variables
.env
.env.production

# OS
.DS_Store
```

- [ ] **Step 1.6: Install workspace deps**

```bash
cd /Users/alexandreviale/Documents/dev/websites-ei
export PATH="/opt/homebrew/opt/node@22/bin:$PATH"
pnpm install
```

Expected: pnpm reports `Scope: all 3 workspace projects` (websites-ei + eureka-clim + studio-racine), installs ~265 packages, ends with `Done in <time>s`. If "2 workspace projects" appears, the new workspace wasn't picked up — verify `name` field and `pnpm-workspace.yaml` glob.

- [ ] **Step 1.7: Verify the workspace was registered**

```bash
cd /Users/alexandreviale/Documents/dev/websites-ei
export PATH="/opt/homebrew/opt/node@22/bin:$PATH"
pnpm --filter studio-racine exec astro --version
```

Expected: outputs an Astro version string (e.g. `6.3.1`) without error.

- [ ] **Step 1.8: Commit the scaffold**

```bash
cd /Users/alexandreviale/Documents/dev/websites-ei
git add sites/studio-racine.fr/ pnpm-lock.yaml
git commit -m "feat(studio-racine): scaffold new Astro workspace"
```

---

## Task 2: Design tokens (CSS variables)

**Files:**
- Create: `sites/studio-racine.fr/src/styles/tokens.css`

- [ ] **Step 2.1: Write `tokens.css`**

```css
:root {
  /* Palette */
  --color-forest: #1F3A2A;
  --color-cream: #F5F1EA;
  --color-charcoal: #1A2620;
  --color-terracotta: #B8623F;
  --color-moss-pale: #D5DDD0;

  /* Typography */
  --font-serif: "Cormorant Garamond Variable", Cambria, Georgia, serif;
  --font-sans: "Inter Variable", -apple-system, BlinkMacSystemFont, sans-serif;

  --fs-display: clamp(2.5rem, 1.6rem + 4.5vw, 4.5rem);   /* 40-72px */
  --fs-h1: clamp(2rem, 1.4rem + 3vw, 3.5rem);            /* 32-56px */
  --fs-h2: clamp(1.625rem, 1.2rem + 2vw, 2.5rem);        /* 26-40px */
  --fs-h3: clamp(1.25rem, 1.05rem + 1vw, 1.625rem);      /* 20-26px */
  --fs-body-lg: 1.125rem;
  --fs-body: 1.0625rem;                                  /* 17px */
  --fs-caption: 0.875rem;

  --lh-tight: 1.15;
  --lh-body: 1.6;

  /* Spacing scale (8px base) */
  --space-1: 0.5rem;
  --space-2: 1rem;
  --space-3: 1.5rem;
  --space-4: 2rem;
  --space-6: 3rem;
  --space-8: 4rem;
  --space-12: 6rem;
  --space-16: 8rem;
  --space-24: 12rem;

  /* Layout */
  --container-max: 1280px;
  --container-narrow: 800px;
  --content-pad: clamp(1.25rem, 4vw, 2.5rem);

  /* Misc */
  --radius-sm: 4px;
  --radius-md: 8px;
  --radius-lg: 16px;

  --transition-fast: 180ms cubic-bezier(0.2, 0, 0, 1);
  --transition: 280ms cubic-bezier(0.2, 0, 0, 1);
}
```

- [ ] **Step 2.2: Commit**

```bash
git add sites/studio-racine.fr/src/styles/tokens.css
git commit -m "feat(studio-racine): design tokens (palette, typo, spacing)"
```

---

## Task 3: Base styles and font imports

**Files:**
- Create: `sites/studio-racine.fr/src/styles/base.css`

- [ ] **Step 3.1: Write `base.css`**

```css
@import "@fontsource-variable/inter";
@import "@fontsource-variable/cormorant-garamond";
@import "./tokens.css";

*,
*::before,
*::after {
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

@media (prefers-reduced-motion: reduce) {
  html {
    scroll-behavior: auto;
  }
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}

body {
  margin: 0;
  background: var(--color-cream);
  color: var(--color-charcoal);
  font-family: var(--font-sans);
  font-size: var(--fs-body);
  line-height: var(--lh-body);
  -webkit-font-smoothing: antialiased;
  text-rendering: optimizeLegibility;
}

h1, h2, h3, h4 {
  font-family: var(--font-serif);
  font-weight: 500;
  line-height: var(--lh-tight);
  letter-spacing: -0.01em;
  margin: 0;
}

h1 { font-size: var(--fs-display); }
h2 { font-size: var(--fs-h1); }
h3 { font-size: var(--fs-h2); }
h4 { font-size: var(--fs-h3); }

p { margin: 0; }
p + p { margin-top: var(--space-2); }

a {
  color: inherit;
  text-decoration: none;
  transition: color var(--transition-fast);
}

a:hover {
  color: var(--color-terracotta);
}

a:focus-visible,
button:focus-visible,
input:focus-visible,
select:focus-visible,
textarea:focus-visible {
  outline: 2px solid var(--color-terracotta);
  outline-offset: 3px;
  border-radius: 2px;
}

img, picture, video {
  display: block;
  max-width: 100%;
  height: auto;
}

::selection {
  background: var(--color-forest);
  color: var(--color-cream);
}
```

- [ ] **Step 3.2: Verify font packages installed**

```bash
ls /Users/alexandreviale/Documents/dev/websites-ei/node_modules/.pnpm | grep cormorant
```

Expected: at least one entry containing `@fontsource-variable+cormorant-garamond`.

- [ ] **Step 3.3: Commit**

```bash
git add sites/studio-racine.fr/src/styles/base.css
git commit -m "feat(studio-racine): base styles and font imports"
```

---

## Task 4: BaseLayout + global Header & Footer

**Files:**
- Create: `sites/studio-racine.fr/src/layouts/BaseLayout.astro`
- Create: `sites/studio-racine.fr/src/components/Header.astro`
- Create: `sites/studio-racine.fr/src/components/Footer.astro`

- [ ] **Step 4.1: Write `Header.astro`**

```astro
---
const links = [
  { href: "/", label: "Accueil" },
  { href: "/approche", label: "Approche" },
  { href: "/realisations", label: "Réalisations" },
  { href: "/services", label: "Services" },
  { href: "/contact", label: "Contact" },
];
const path = Astro.url.pathname;
---
<header class="r-header">
  <div class="r-header__inner">
    <a class="r-header__logo" href="/">Studio Racine</a>
    <nav class="r-header__nav" aria-label="Principale">
      {links.map(({ href, label }) => (
        <a
          href={href}
          class:list={["r-header__link", { "is-active": path === href || (href !== "/" && path.startsWith(href)) }]}
        >
          {label}
        </a>
      ))}
    </nav>
  </div>
</header>

<style>
  .r-header {
    position: sticky;
    top: 0;
    z-index: 50;
    background: color-mix(in srgb, var(--color-cream) 92%, transparent);
    backdrop-filter: blur(8px);
    border-bottom: 1px solid color-mix(in srgb, var(--color-forest) 8%, transparent);
  }
  .r-header__inner {
    max-width: var(--container-max);
    margin: 0 auto;
    padding: var(--space-2) var(--content-pad);
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--space-4);
  }
  .r-header__logo {
    font-family: var(--font-serif);
    font-size: 1.5rem;
    font-weight: 500;
    letter-spacing: 0.01em;
    color: var(--color-forest);
  }
  .r-header__nav {
    display: flex;
    gap: var(--space-3);
    flex-wrap: wrap;
  }
  .r-header__link {
    font-size: var(--fs-caption);
    text-transform: uppercase;
    letter-spacing: 0.08em;
    color: var(--color-charcoal);
  }
  .r-header__link.is-active {
    color: var(--color-forest);
    font-weight: 600;
  }
  @media (max-width: 640px) {
    .r-header__inner { flex-direction: column; align-items: flex-start; gap: var(--space-2); }
    .r-header__nav { gap: var(--space-2); }
  }
</style>
```

- [ ] **Step 4.2: Write `Footer.astro`**

```astro
---
const year = new Date().getFullYear();
---
<footer class="r-footer">
  <div class="r-footer__inner">
    <p class="r-footer__manifesto">
      Studio Racine conçoit des jardins qui s'inscrivent dans le vivant.
      Une attention au lieu, aux plantes natives et aux saisons longues.
    </p>
    <nav class="r-footer__nav" aria-label="Pied de page">
      <a href="/approche">Approche</a>
      <a href="/realisations">Réalisations</a>
      <a href="/services">Services</a>
      <a href="/contact">Contact</a>
    </nav>
    <div class="r-footer__contact">
      <a href="mailto:contact@studio-racine.fr">contact@studio-racine.fr</a>
      <a href="https://instagram.com/studio.racine" rel="noopener">@studio.racine</a>
    </div>
    <p class="r-footer__legal">
      © {year} Studio Racine — SIRET 000&nbsp;000&nbsp;000&nbsp;00000 — Lyon, France.
      <a href="/contact">Mentions légales</a>
    </p>
  </div>
</footer>

<style>
  .r-footer {
    margin-top: var(--space-16);
    padding: var(--space-8) var(--content-pad) var(--space-6);
    background: var(--color-forest);
    color: var(--color-cream);
  }
  .r-footer__inner {
    max-width: var(--container-max);
    margin: 0 auto;
    display: grid;
    gap: var(--space-4);
  }
  .r-footer__manifesto {
    font-family: var(--font-serif);
    font-style: italic;
    font-size: var(--fs-body-lg);
    max-width: 56ch;
    color: color-mix(in srgb, var(--color-cream) 88%, transparent);
  }
  .r-footer__nav,
  .r-footer__contact {
    display: flex;
    gap: var(--space-3);
    flex-wrap: wrap;
    font-size: var(--fs-caption);
    letter-spacing: 0.06em;
    text-transform: uppercase;
  }
  .r-footer__nav a:hover,
  .r-footer__contact a:hover {
    color: var(--color-terracotta);
  }
  .r-footer__legal {
    font-size: 0.8125rem;
    color: color-mix(in srgb, var(--color-cream) 60%, transparent);
    border-top: 1px solid color-mix(in srgb, var(--color-cream) 12%, transparent);
    padding-top: var(--space-3);
  }
</style>
```

- [ ] **Step 4.3: Write `BaseLayout.astro`**

```astro
---
import "../styles/base.css";
import Header from "../components/Header.astro";
import Footer from "../components/Footer.astro";

interface Props {
  title: string;
  description?: string;
  ogImage?: string;
}
const { title, description = "Studio Racine — paysagisme contemporain à Lyon.", ogImage } = Astro.props;
const canonical = new URL(Astro.url.pathname, Astro.site).toString();
---
<!doctype html>
<html lang="fr">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <title>{title}</title>
    <meta name="description" content={description} />
    <link rel="canonical" href={canonical} />
    <meta property="og:title" content={title} />
    <meta property="og:description" content={description} />
    <meta property="og:type" content="website" />
    <meta property="og:locale" content="fr_FR" />
    <meta property="og:url" content={canonical} />
    {ogImage && <meta property="og:image" content={ogImage} />}
  </head>
  <body>
    <Header />
    <main id="main">
      <slot />
    </main>
    <Footer />
  </body>
</html>
```

- [ ] **Step 4.4: Write a temporary `index.astro` to validate the layout boots**

Create `sites/studio-racine.fr/src/pages/index.astro` (will be replaced in Task 9):

```astro
---
import BaseLayout from "../layouts/BaseLayout.astro";
---
<BaseLayout title="Studio Racine — Paysagisme contemporain à Lyon">
  <div style="padding: var(--space-8) var(--content-pad); max-width: 720px; margin: 0 auto;">
    <h1>Studio Racine</h1>
    <p style="margin-top: var(--space-2);">Site en construction.</p>
  </div>
</BaseLayout>
```

- [ ] **Step 4.5: Add a placeholder favicon**

Create `sites/studio-racine.fr/public/favicon.svg`:

```xml
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect width="64" height="64" rx="12" fill="#1F3A2A"/>
  <text x="50%" y="54%" text-anchor="middle" dominant-baseline="middle"
        font-family="Georgia, serif" font-size="38" font-style="italic" fill="#F5F1EA">R</text>
</svg>
```

- [ ] **Step 4.6: Run dev server and verify**

```bash
cd /Users/alexandreviale/Documents/dev/websites-ei
export PATH="/opt/homebrew/opt/node@22/bin:$PATH"
pnpm --filter studio-racine dev
```

In another terminal (or via curl):
```bash
curl -s -o /dev/null -w "HTTP %{http_code}\n" http://localhost:4321/
curl -s http://localhost:4321/ | grep -o "<title>[^<]*</title>"
```

Expected: `HTTP 200`, title contains `Studio Racine — Paysagisme contemporain à Lyon`. Stop the dev server (Ctrl+C or TaskStop).

- [ ] **Step 4.7: Commit**

```bash
git add sites/studio-racine.fr/
git commit -m "feat(studio-racine): BaseLayout + Header + Footer + favicon"
```

---

## Task 5: Hero component (reusable)

**Files:**
- Create: `sites/studio-racine.fr/src/components/Hero.astro`

The Hero is used on every page. It accepts an image (string URL or imported asset), an `h1`, an optional kicker, and a height variant.

- [ ] **Step 5.1: Write `Hero.astro`**

```astro
---
import { Image } from "astro:assets";
import type { ImageMetadata } from "astro";

interface Props {
  image: ImageMetadata | string;
  alt: string;
  title: string;
  kicker?: string;
  height?: "sm" | "md" | "lg";
  align?: "center" | "start";
}
const {
  image,
  alt,
  title,
  kicker,
  height = "md",
  align = "start",
} = Astro.props;

const isRemote = typeof image === "string";
---
<section class:list={["r-hero", `is-${height}`, `is-align-${align}`]}>
  {isRemote ? (
    <img class="r-hero__img" src={image} alt={alt} loading="eager" decoding="async" />
  ) : (
    <Image class="r-hero__img" src={image} alt={alt} loading="eager" widths={[640, 960, 1280, 1920]} sizes="100vw" />
  )}
  <div class="r-hero__overlay" aria-hidden="true"></div>
  <div class="r-hero__content">
    {kicker && <p class="r-hero__kicker">{kicker}</p>}
    <h1 class="r-hero__title">{title}</h1>
  </div>
</section>

<style>
  .r-hero {
    position: relative;
    width: 100%;
    overflow: hidden;
    color: var(--color-cream);
    isolation: isolate;
  }
  .r-hero.is-sm { aspect-ratio: 21 / 9; min-height: 280px; }
  .r-hero.is-md { aspect-ratio: 16 / 9; min-height: 420px; }
  .r-hero.is-lg { aspect-ratio: 16 / 10; min-height: 540px; }

  .r-hero__img {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    z-index: -2;
  }
  .r-hero__overlay {
    position: absolute;
    inset: 0;
    background: linear-gradient(180deg, rgba(15, 30, 22, 0.15) 0%, rgba(15, 30, 22, 0.55) 100%);
    z-index: -1;
  }
  .r-hero__content {
    max-width: var(--container-max);
    margin: 0 auto;
    padding: var(--space-12) var(--content-pad) var(--space-8);
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
    height: 100%;
    gap: var(--space-2);
  }
  .r-hero.is-align-center .r-hero__content {
    align-items: center;
    text-align: center;
  }
  .r-hero__kicker {
    font-family: var(--font-sans);
    font-size: var(--fs-caption);
    text-transform: uppercase;
    letter-spacing: 0.16em;
    color: color-mix(in srgb, var(--color-cream) 88%, transparent);
  }
  .r-hero__title {
    max-width: 22ch;
    color: var(--color-cream);
    text-wrap: balance;
  }
  .r-hero.is-align-center .r-hero__title { max-width: 28ch; }
</style>
```

Note: until photos are sourced (Task 11), Hero usages will pass a remote URL string (Unsplash image URL). After Task 11, we swap to imported `ImageMetadata`.

- [ ] **Step 5.2: Commit**

```bash
git add sites/studio-racine.fr/src/components/Hero.astro
git commit -m "feat(studio-racine): Hero component"
```

---

## Task 6: Réalisations content collection + 8 markdown files

**Files:**
- Create: `sites/studio-racine.fr/src/content/config.ts`
- Create: 8 markdown files under `sites/studio-racine.fr/src/content/realisations/`

- [ ] **Step 6.1: Write `content/config.ts`**

```ts
import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const realisations = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/realisations" }),
  schema: z.object({
    name: z.string(),
    location: z.string(),
    year: z.number().int().gte(2018).lte(2030),
    type: z.enum(["jardin-prive", "cour-urbaine", "parc", "terrasse", "patio", "toiture", "verger", "jardin-sec"]),
    cover: z.string(),         // path under public/ OR remote URL during transition
    excerpt: z.string().min(40).max(280),
    order: z.number().int().default(50),
  }),
});

export const collections = { realisations };
```

- [ ] **Step 6.2: Write the 8 markdown files**

Each file has frontmatter only (body is unused for Réalisations grid). Cover values use Unsplash URLs as placeholders; they'll be swapped to local paths in Task 11.

`sites/studio-racine.fr/src/content/realisations/jardin-de-la-bastide.md`:
```markdown
---
name: "Jardin de la Bastide"
location: "Caluire-et-Cuire (69)"
year: 2024
type: "jardin-prive"
cover: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=1200"
excerpt: "Maison d'architecte 1970, parcelle de 1 200 m². Reprise de la trame existante autour d'un cèdre centenaire, transition douce vers une lisière forestière."
order: 10
---
```

`sites/studio-racine.fr/src/content/realisations/cour-rive-gauche.md`:
```markdown
---
name: "Cour Rive Gauche"
location: "Lyon 7e"
year: 2023
type: "cour-urbaine"
cover: "https://images.unsplash.com/photo-1523712999610-f77fbcfc3843?w=1200"
excerpt: "Cour intérieure d'un immeuble haussmannien. Sol en pierre calcaire, jeux d'ombrage en bambou non-traçant, mobilier en chêne brut."
order: 20
---
```

`sites/studio-racine.fr/src/content/realisations/verger-rouvre.md`:
```markdown
---
name: "Le Verger Rouvre"
location: "Vienne (38)"
year: 2024
type: "verger"
cover: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1200"
excerpt: "Verger nourricier de 600 m² en arrière-plan d'une maison de famille. Variétés anciennes, prairie fleurie en sous-strate, gestion sans intrants."
order: 30
---
```

`sites/studio-racine.fr/src/content/realisations/jardin-belvedere.md`:
```markdown
---
name: "Jardin du Belvédère"
location: "Lyon 5e"
year: 2023
type: "terrasse"
cover: "https://images.unsplash.com/photo-1572979416824-1ee06fcd23bf?w=1200"
excerpt: "Terrasse panoramique de 80 m² sur les pentes de Fourvière. Traitement des contraintes de vent, sol allégé, palette tinctoriale automnale."
order: 40
---
```

`sites/studio-racine.fr/src/content/realisations/cloitre.md`:
```markdown
---
name: "Le Cloître"
location: "Vieux-Lyon"
year: 2024
type: "patio"
cover: "https://images.unsplash.com/photo-1564594985645-4427056e22e2?w=1200"
excerpt: "Patio classé d'un hôtel particulier XVIIᵉ. Choix d'espèces sciaphiles, restauration des bordures en pierre, gestion fine de l'humidité."
order: 50
---
```

`sites/studio-racine.fr/src/content/realisations/pre-du-coteau.md`:
```markdown
---
name: "Pré du Coteau"
location: "Caluire-et-Cuire (69)"
year: 2022
type: "parc"
cover: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=1200"
excerpt: "Parc résidentiel de 4 800 m² sur coteau exposé sud. Massifs de prairies-savanes, bocage reconstitué, chemins de fauche tardive."
order: 60
---
```

`sites/studio-racine.fr/src/content/realisations/jardin-sec.md`:
```markdown
---
name: "Jardin Sec"
location: "Mâcon (71)"
year: 2024
type: "jardin-sec"
cover: "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?w=1200"
excerpt: "Xeropaysage 350 m² sans arrosage. Graminées méditerranéennes, paillage minéral, scénographie de pierres locales."
order: 70
---
```

`sites/studio-racine.fr/src/content/realisations/toiture-vivante.md`:
```markdown
---
name: "Toiture Vivante"
location: "Lyon Confluence"
year: 2024
type: "toiture"
cover: "https://images.unsplash.com/photo-1523712999610-f77fbcfc3843?w=1200"
excerpt: "Toit-jardin 220 m² d'un immeuble de bureaux. Substrat extensif, sedums et plantes mellifères, suivi entomologique avec un partenaire associatif."
order: 80
---
```

- [ ] **Step 6.3: Verify the collection loads**

```bash
cd /Users/alexandreviale/Documents/dev/websites-ei
export PATH="/opt/homebrew/opt/node@22/bin:$PATH"
pnpm --filter studio-racine astro sync
```

Expected: `astro sync` outputs `Types generated <time>` without error. Generated types live in `sites/studio-racine.fr/.astro/`.

- [ ] **Step 6.4: Commit**

```bash
git add sites/studio-racine.fr/src/content/
git commit -m "feat(studio-racine): realisations content collection (8 entries)"
```

---

## Task 7: RealisationCard component

**Files:**
- Create: `sites/studio-racine.fr/src/components/RealisationCard.astro`

- [ ] **Step 7.1: Write `RealisationCard.astro`**

```astro
---
interface Props {
  name: string;
  location: string;
  year: number;
  type: string;
  cover: string;
  excerpt: string;
  size?: "default" | "wide";
}
const { name, location, year, type, cover, excerpt, size = "default" } = Astro.props;

const typeLabels: Record<string, string> = {
  "jardin-prive": "Jardin privé",
  "cour-urbaine": "Cour urbaine",
  "parc": "Parc résidentiel",
  "terrasse": "Terrasse",
  "patio": "Patio",
  "toiture": "Toit-jardin",
  "verger": "Verger nourricier",
  "jardin-sec": "Jardin sec",
};
---
<article class:list={["r-card", `is-${size}`]}>
  <figure class="r-card__media">
    <img src={cover} alt={`${name}, ${location}`} loading="lazy" decoding="async" />
  </figure>
  <header class="r-card__head">
    <p class="r-card__meta">
      <span>{typeLabels[type] ?? type}</span>
      <span aria-hidden="true">·</span>
      <span>{location}</span>
      <span aria-hidden="true">·</span>
      <span>{year}</span>
    </p>
    <h3 class="r-card__title">{name}</h3>
    <p class="r-card__excerpt">{excerpt}</p>
  </header>
</article>

<style>
  .r-card {
    display: grid;
    gap: var(--space-3);
  }
  .r-card__media {
    aspect-ratio: 4 / 3;
    overflow: hidden;
    border-radius: var(--radius-sm);
    margin: 0;
  }
  .r-card.is-wide .r-card__media {
    aspect-ratio: 16 / 9;
  }
  .r-card__media img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform var(--transition);
  }
  .r-card:hover .r-card__media img {
    transform: scale(1.02);
  }
  .r-card__meta {
    font-size: var(--fs-caption);
    text-transform: uppercase;
    letter-spacing: 0.08em;
    color: color-mix(in srgb, var(--color-charcoal) 60%, transparent);
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-1);
  }
  .r-card__title {
    font-size: var(--fs-h3);
  }
  .r-card__excerpt {
    color: color-mix(in srgb, var(--color-charcoal) 80%, transparent);
    max-width: 56ch;
  }
</style>
```

- [ ] **Step 7.2: Commit**

```bash
git add sites/studio-racine.fr/src/components/RealisationCard.astro
git commit -m "feat(studio-racine): RealisationCard component"
```

---

## Task 8: Réalisations page

**Files:**
- Create: `sites/studio-racine.fr/src/pages/realisations.astro`

- [ ] **Step 8.1: Write `realisations.astro`**

```astro
---
import { getCollection } from "astro:content";
import BaseLayout from "../layouts/BaseLayout.astro";
import Hero from "../components/Hero.astro";
import RealisationCard from "../components/RealisationCard.astro";

const items = (await getCollection("realisations"))
  .map((entry) => entry.data)
  .sort((a, b) => a.order - b.order);
---
<BaseLayout
  title="Réalisations — Studio Racine"
  description="Sélection de jardins, cours et parcs conçus par Studio Racine en région lyonnaise."
>
  <Hero
    image="https://images.unsplash.com/photo-1572979416824-1ee06fcd23bf?w=1920"
    alt="Vue panoramique d'un jardin conçu par Studio Racine"
    kicker="Sélection 2022 — 2024"
    title="Huit lieux, huit conversations avec le végétal."
    height="lg"
  />

  <section class="r-realisations container">
    <div class="r-realisations__intro">
      <p>
        Chaque projet commence par une lecture du lieu. Ces réalisations partagent une
        même attention aux contraintes vivantes — sol, exposition, biodiversité, usages —
        et la conviction qu'un jardin n'est jamais figé.
      </p>
    </div>

    <div class="r-realisations__grid">
      {items.map((item, i) => (
        <div class:list={["r-realisations__cell", { "is-wide": i % 5 === 0 }]}>
          <RealisationCard
            name={item.name}
            location={item.location}
            year={item.year}
            type={item.type}
            cover={item.cover}
            excerpt={item.excerpt}
            size={i % 5 === 0 ? "wide" : "default"}
          />
        </div>
      ))}
    </div>

    <aside class="r-realisations__quote">
      <p>« Le travail de Camille a une rigueur tranquille : rien n'est forcé, tout tient. »</p>
      <footer>— Marc B., propriétaire du Jardin de la Bastide</footer>
    </aside>

    <p class="r-realisations__cta">
      Un projet en tête ? <a href="/contact">Parlons-en</a>.
    </p>
  </section>
</BaseLayout>

<style>
  .container {
    max-width: var(--container-max);
    margin: 0 auto;
    padding: var(--space-12) var(--content-pad);
  }
  .r-realisations__intro {
    max-width: var(--container-narrow);
    margin: 0 auto var(--space-8);
    font-size: var(--fs-body-lg);
  }
  .r-realisations__grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
    gap: var(--space-8) var(--space-6);
  }
  .r-realisations__cell.is-wide {
    grid-column: 1 / -1;
  }
  .r-realisations__quote {
    margin: var(--space-12) 0;
    padding: var(--space-6);
    background: var(--color-moss-pale);
    border-left: 3px solid var(--color-forest);
    font-family: var(--font-serif);
    font-style: italic;
    font-size: var(--fs-h3);
    max-width: var(--container-narrow);
    margin-inline: auto;
  }
  .r-realisations__quote footer {
    margin-top: var(--space-2);
    font-family: var(--font-sans);
    font-style: normal;
    font-size: var(--fs-caption);
    text-transform: uppercase;
    letter-spacing: 0.08em;
    color: color-mix(in srgb, var(--color-charcoal) 60%, transparent);
  }
  .r-realisations__cta {
    text-align: center;
    margin-top: var(--space-12);
    font-size: var(--fs-h3);
    font-family: var(--font-serif);
  }
  .r-realisations__cta a {
    color: var(--color-terracotta);
    border-bottom: 1px solid var(--color-terracotta);
  }
</style>
```

- [ ] **Step 8.2: Verify in dev**

```bash
cd /Users/alexandreviale/Documents/dev/websites-ei
export PATH="/opt/homebrew/opt/node@22/bin:$PATH"
pnpm --filter studio-racine dev &
sleep 4
curl -s -o /dev/null -w "HTTP %{http_code}\n" http://localhost:4321/realisations
curl -s http://localhost:4321/realisations | grep -c "r-card"
```

Expected: `HTTP 200`, count ≥ 8 (one per réalisation card).

Stop the dev server.

- [ ] **Step 8.3: Commit**

```bash
git add sites/studio-racine.fr/src/pages/realisations.astro
git commit -m "feat(studio-racine): Réalisations page with 8 entries"
```

---

## Task 9: Services page + ServiceBlock component

**Files:**
- Create: `sites/studio-racine.fr/src/components/ServiceBlock.astro`
- Create: `sites/studio-racine.fr/src/pages/services.astro`

- [ ] **Step 9.1: Write `ServiceBlock.astro`**

```astro
---
interface Props {
  title: string;
  body: string;
  bullets: string[];
  image: string;
  alt: string;
  side?: "left" | "right";
  index: string;
}
const { title, body, bullets, image, alt, side = "left", index } = Astro.props;
---
<section class:list={["r-svc", `is-${side}`]}>
  <figure class="r-svc__media">
    <img src={image} alt={alt} loading="lazy" decoding="async" />
  </figure>
  <div class="r-svc__body">
    <p class="r-svc__index">{index}</p>
    <h2 class="r-svc__title">{title}</h2>
    <p class="r-svc__lead">{body}</p>
    <ul class="r-svc__list">
      {bullets.map((b) => <li>{b}</li>)}
    </ul>
  </div>
</section>

<style>
  .r-svc {
    display: grid;
    grid-template-columns: 1fr;
    gap: var(--space-6);
    align-items: center;
    padding: var(--space-8) 0;
  }
  @media (min-width: 900px) {
    .r-svc {
      grid-template-columns: 7fr 5fr;
    }
    .r-svc.is-right { direction: rtl; }
    .r-svc.is-right > * { direction: ltr; }
  }
  .r-svc__media {
    margin: 0;
    aspect-ratio: 4 / 3;
    overflow: hidden;
    border-radius: var(--radius-sm);
  }
  .r-svc__media img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  .r-svc__body {
    display: grid;
    gap: var(--space-2);
  }
  .r-svc__index {
    font-family: var(--font-serif);
    font-style: italic;
    font-size: var(--fs-h3);
    color: var(--color-terracotta);
  }
  .r-svc__title {
    margin: 0;
  }
  .r-svc__lead {
    font-size: var(--fs-body-lg);
    max-width: 56ch;
  }
  .r-svc__list {
    margin: var(--space-2) 0 0;
    padding-left: 1.25rem;
  }
  .r-svc__list li {
    margin-bottom: var(--space-1);
    color: color-mix(in srgb, var(--color-charcoal) 85%, transparent);
  }
</style>
```

- [ ] **Step 9.2: Write `services.astro`**

```astro
---
import BaseLayout from "../layouts/BaseLayout.astro";
import Hero from "../components/Hero.astro";
import ServiceBlock from "../components/ServiceBlock.astro";

const services = [
  {
    index: "01",
    title: "Conception",
    body: "Du diagnostic à l'esquisse, jusqu'au plan d'exécution. Jardins privés, cours urbaines, petits parcs. Une lecture lente du lieu avant tout dessin.",
    bullets: [
      "Diagnostic du sol, de la lumière et de l'existant",
      "Plans d'aménagement et palette végétale",
      "Coupes, vues, choix de matériaux",
      "Dossier de consultation des entreprises",
    ],
    image: "https://images.unsplash.com/photo-1530092285049-1c42085fd395?w=1200",
    alt: "Plans et croquis posés sur une table en bois",
    side: "left" as const,
  },
  {
    index: "02",
    title: "Aménagement",
    body: "Suivi de chantier ou maîtrise d'œuvre complète. Choix des entreprises partenaires, contrôle technique, ajustements vivants en cours de réalisation.",
    bullets: [
      "Pilotage des entreprises (terrassement, maçonnerie, plantation)",
      "Présence régulière sur site",
      "Choix et provenance des végétaux",
      "Réception et garanties",
    ],
    image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=1200",
    alt: "Plantation en cours dans un jardin contemporain",
    side: "right" as const,
  },
  {
    index: "03",
    title: "Suivi & saisons",
    body: "Un jardin se construit dans le temps. Trois à quatre passages annuels pour ajuster, tailler, observer la dynamique des plantes et la biodiversité.",
    bullets: [
      "Quatre rendez-vous par an, une saison à la fois",
      "Taille raisonnée et fauche tardive",
      "Notes d'observation transmises au propriétaire",
      "Ajustements progressifs sur 3 à 5 ans",
    ],
    image: "https://images.unsplash.com/photo-1599074619985-ad29a26fd4ec?w=1200",
    alt: "Mains taillant un arbuste avec un sécateur",
    side: "left" as const,
  },
  {
    index: "04",
    title: "Études & conseil",
    body: "Audits de biodiversité, plans de gestion, aide à la décision pour des collectivités ou des copropriétés. Une intervention courte, un livrable concret.",
    bullets: [
      "Audit écologique et inventaire végétal",
      "Plan de gestion différenciée",
      "Préconisations pour appel d'offre",
      "Formation interne (équipes d'entretien)",
    ],
    image: "https://images.unsplash.com/photo-1444858345648-25c93a48bb96?w=1200",
    alt: "Carnet de notes sur le terrain",
    side: "right" as const,
  },
];
---
<BaseLayout
  title="Services — Studio Racine"
  description="Quatre expertises pour accompagner un projet de jardin : conception, aménagement, suivi, études."
>
  <Hero
    image="https://images.unsplash.com/photo-1530092285049-1c42085fd395?w=1920"
    alt="Plans d'aménagement paysager"
    kicker="Méthode"
    title="Quatre manières d'accompagner un projet."
    height="md"
  />

  <div class="container">
    <div class="r-services__intro">
      <p>
        Studio Racine intervient à différentes échelles selon les besoins. Du conseil
        ponctuel à la maîtrise d'œuvre complète, chaque mission est calibrée à la
        complexité du lieu et au temps que demandent les choses qui poussent.
      </p>
    </div>

    {services.map((s) => <ServiceBlock {...s} />)}

    <p class="r-services__cta">
      Une mission en tête ? <a href="/contact">Décrivez-la-moi</a>.
    </p>
  </div>
</BaseLayout>

<style>
  .container {
    max-width: var(--container-max);
    margin: 0 auto;
    padding: var(--space-8) var(--content-pad) var(--space-12);
  }
  .r-services__intro {
    max-width: var(--container-narrow);
    margin: 0 auto var(--space-8);
    font-size: var(--fs-body-lg);
  }
  .r-services__cta {
    text-align: center;
    margin-top: var(--space-8);
    font-size: var(--fs-h3);
    font-family: var(--font-serif);
  }
  .r-services__cta a {
    color: var(--color-terracotta);
    border-bottom: 1px solid var(--color-terracotta);
  }
</style>
```

- [ ] **Step 9.3: Commit**

```bash
git add sites/studio-racine.fr/src/components/ServiceBlock.astro sites/studio-racine.fr/src/pages/services.astro
git commit -m "feat(studio-racine): Services page with 4 expertises"
```

---

## Task 10: Approche page + PrincipleCard + PullQuote

**Files:**
- Create: `sites/studio-racine.fr/src/components/PrincipleCard.astro`
- Create: `sites/studio-racine.fr/src/components/PullQuote.astro`
- Create: `sites/studio-racine.fr/src/pages/approche.astro`

- [ ] **Step 10.1: Write `PrincipleCard.astro`**

```astro
---
import { Sprout, Leaf, Droplet, PencilLine } from "lucide-astro";

interface Props {
  icon: "sprout" | "leaf" | "droplet" | "pencil";
  title: string;
  body: string;
}
const { icon, title, body } = Astro.props;
const Icon = { sprout: Sprout, leaf: Leaf, droplet: Droplet, pencil: PencilLine }[icon];
---
<article class="r-pcard">
  <Icon class="r-pcard__icon" size={28} strokeWidth={1.4} />
  <h3 class="r-pcard__title">{title}</h3>
  <p class="r-pcard__body">{body}</p>
</article>

<style>
  .r-pcard {
    display: grid;
    gap: var(--space-2);
    padding: var(--space-4) 0;
    border-top: 1px solid color-mix(in srgb, var(--color-forest) 20%, transparent);
  }
  .r-pcard__icon {
    color: var(--color-forest);
  }
  .r-pcard__title {
    font-size: var(--fs-h3);
  }
  .r-pcard__body {
    color: color-mix(in srgb, var(--color-charcoal) 80%, transparent);
    max-width: 56ch;
  }
</style>
```

- [ ] **Step 10.2: Write `PullQuote.astro`**

```astro
---
interface Props {
  text: string;
  attribution?: string;
}
const { text, attribution } = Astro.props;
---
<section class="r-pullquote">
  <blockquote class="r-pullquote__inner">
    <p>« {text} »</p>
    {attribution && <footer>— {attribution}</footer>}
  </blockquote>
</section>

<style>
  .r-pullquote {
    background: var(--color-forest);
    color: var(--color-cream);
    padding: var(--space-12) var(--content-pad);
  }
  .r-pullquote__inner {
    max-width: var(--container-narrow);
    margin: 0 auto;
    font-family: var(--font-serif);
    font-style: italic;
    font-size: clamp(1.5rem, 1rem + 2vw, 2.25rem);
    line-height: 1.3;
    text-wrap: balance;
  }
  .r-pullquote__inner footer {
    margin-top: var(--space-3);
    font-family: var(--font-sans);
    font-style: normal;
    font-size: var(--fs-caption);
    text-transform: uppercase;
    letter-spacing: 0.08em;
    color: color-mix(in srgb, var(--color-cream) 70%, transparent);
  }
</style>
```

- [ ] **Step 10.3: Write `approche.astro`**

```astro
---
import BaseLayout from "../layouts/BaseLayout.astro";
import Hero from "../components/Hero.astro";
import PrincipleCard from "../components/PrincipleCard.astro";
import PullQuote from "../components/PullQuote.astro";

const principles = [
  {
    icon: "sprout" as const,
    title: "Biodiversité",
    body: "Chaque projet est l'occasion d'augmenter la diversité d'un lieu — strates, micro-habitats, niches. La beauté d'un jardin se mesure aussi en insectes.",
  },
  {
    icon: "leaf" as const,
    title: "Plantes natives",
    body: "Privilégier les espèces déjà adaptées au climat local : moins d'eau, moins d'intrants, plus de résilience. Les exotiques restent possibles, mais choisies.",
  },
  {
    icon: "droplet" as const,
    title: "Gestion de l'eau",
    body: "Concevoir pour que l'eau reste sur place : noues, paillages organiques, choix de plantes peu gourmandes. Un jardin qui sait passer un été sec.",
  },
  {
    icon: "pencil" as const,
    title: "Design",
    body: "L'écologie ne dispense pas du dessin. Lignes, masses, contrastes, vues : un jardin a besoin d'une intention claire pour ne pas glisser dans la friche.",
  },
];

const steps = [
  { num: "01", title: "Écouter", body: "Une première rencontre sans plan, sans devis. Comprendre les usages, les attentes, les contraintes vivantes du foyer." },
  { num: "02", title: "Lire le lieu", body: "Diagnostic du sol, des expositions, de l'existant végétal. Photos à toutes saisons quand c'est possible." },
  { num: "03", title: "Concevoir", body: "Esquisses, palettes, plans d'exécution. Ajustements en allers-retours jusqu'à un projet qui tient." },
  { num: "04", title: "Mettre en œuvre", body: "Suivi de chantier, plantations, premières années d'accompagnement. Un jardin se construit dans le temps long." },
];
---
<BaseLayout
  title="Approche — Studio Racine"
  description="Quatre principes pour concevoir des jardins vivants : biodiversité, plantes natives, gestion de l'eau, design."
>
  <Hero
    image="https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=1920"
    alt="Mains plantant une jeune pousse"
    kicker="Méthode et convictions"
    title="Lire le lieu, dessiner avec ce qui existe."
    height="md"
  />

  <section class="r-about container">
    <div class="r-about__media">
      <img
        src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=900"
        alt="Portrait de Camille Marquet, fondatrice de Studio Racine"
        loading="lazy"
      />
    </div>
    <div class="r-about__body">
      <p class="r-about__kicker">À propos</p>
      <h2>Camille Marquet, fondatrice.</h2>
      <p>
        Diplômée de l'École nationale supérieure de paysage de Versailles en 2013,
        Camille Marquet a passé huit années dans un grand bureau parisien, à signer
        des projets de parcs et de domaines. En 2022, elle fonde Studio Racine à Lyon
        pour revenir à une échelle plus juste : des projets choisis, des clients suivis,
        une attention quotidienne aux saisons.
      </p>
      <p>
        Son travail se reconnaît à une rigueur tranquille : peu d'effets, beaucoup d'air,
        des jardins qui acceptent de changer.
      </p>
    </div>
  </section>

  <section class="r-principles container">
    <h2 class="r-principles__title">Quatre principes.</h2>
    <div class="r-principles__grid">
      {principles.map((p) => <PrincipleCard {...p} />)}
    </div>
  </section>

  <PullQuote
    text="Le jardin est un lieu d'invention, pas un décor : il évolue avec ceux qui l'habitent."
    attribution="Camille Marquet"
  />

  <section class="r-method container">
    <h2 class="r-method__title">Notre méthode.</h2>
    <ol class="r-method__list">
      {steps.map((s) => (
        <li class="r-method__step">
          <span class="r-method__num">{s.num}</span>
          <div>
            <h3>{s.title}</h3>
            <p>{s.body}</p>
          </div>
        </li>
      ))}
    </ol>
    <p class="r-method__cta">
      Envie de commencer ? <a href="/contact">Prenons rendez-vous</a>.
    </p>
  </section>
</BaseLayout>

<style>
  .container {
    max-width: var(--container-max);
    margin: 0 auto;
    padding: var(--space-12) var(--content-pad);
  }
  .r-about {
    display: grid;
    gap: var(--space-6);
    align-items: center;
  }
  @media (min-width: 900px) {
    .r-about { grid-template-columns: 5fr 7fr; }
  }
  .r-about__media img {
    width: 100%;
    aspect-ratio: 4 / 5;
    object-fit: cover;
    border-radius: var(--radius-sm);
  }
  .r-about__kicker {
    font-size: var(--fs-caption);
    text-transform: uppercase;
    letter-spacing: 0.12em;
    color: var(--color-terracotta);
    margin-bottom: var(--space-2);
  }
  .r-about__body { display: grid; gap: var(--space-3); }
  .r-principles__title {
    margin-bottom: var(--space-6);
    max-width: 18ch;
    font-family: var(--font-serif);
    font-style: italic;
  }
  .r-principles__grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    column-gap: var(--space-6);
  }
  .r-method__title {
    margin-bottom: var(--space-6);
    font-family: var(--font-serif);
    font-style: italic;
  }
  .r-method__list {
    list-style: none;
    padding: 0;
    display: grid;
    gap: var(--space-4);
    counter-reset: step;
  }
  .r-method__step {
    display: grid;
    grid-template-columns: auto 1fr;
    gap: var(--space-4);
    align-items: baseline;
    padding-bottom: var(--space-4);
    border-bottom: 1px solid color-mix(in srgb, var(--color-forest) 12%, transparent);
  }
  .r-method__num {
    font-family: var(--font-serif);
    font-style: italic;
    font-size: var(--fs-h2);
    color: var(--color-terracotta);
  }
  .r-method__cta {
    margin-top: var(--space-8);
    text-align: center;
    font-size: var(--fs-h3);
    font-family: var(--font-serif);
  }
  .r-method__cta a {
    color: var(--color-terracotta);
    border-bottom: 1px solid var(--color-terracotta);
  }
</style>
```

- [ ] **Step 10.4: Commit**

```bash
git add sites/studio-racine.fr/src/components/{PrincipleCard,PullQuote}.astro sites/studio-racine.fr/src/pages/approche.astro
git commit -m "feat(studio-racine): Approche page (principles, method, pull-quote)"
```

---

## Task 11: Contact page + ContactForm component (toast-only)

**Files:**
- Create: `sites/studio-racine.fr/src/components/ContactForm.astro`
- Create: `sites/studio-racine.fr/src/pages/contact.astro`

- [ ] **Step 11.1: Write `ContactForm.astro`**

```astro
---
const projectTypes = [
  { value: "", label: "Type de projet" },
  { value: "conception", label: "Conception" },
  { value: "amenagement", label: "Aménagement" },
  { value: "suivi", label: "Suivi & saisons" },
  { value: "etudes", label: "Études & conseil" },
  { value: "autre", label: "Autre" },
];
---
<form class="r-form" novalidate>
  <div class="r-form__row">
    <label class="r-form__field">
      <span>Nom</span>
      <input type="text" name="name" required autocomplete="name" />
    </label>
    <label class="r-form__field">
      <span>Email</span>
      <input type="email" name="email" required autocomplete="email" />
    </label>
  </div>
  <label class="r-form__field">
    <span>Type de projet</span>
    <select name="type" required>
      {projectTypes.map((opt) => (
        <option value={opt.value} disabled={opt.value === ""} selected={opt.value === ""}>{opt.label}</option>
      ))}
    </select>
  </label>
  <label class="r-form__field">
    <span>Message</span>
    <textarea name="message" rows="6" required></textarea>
  </label>
  <button type="submit" class="r-form__submit">Envoyer</button>
  <div class="r-form__toast" role="status" aria-live="polite" hidden>
    Merci, nous vous répondons sous 48h.
  </div>
</form>

<script>
  const form = document.querySelector(".r-form") as HTMLFormElement | null;
  const toast = form?.querySelector(".r-form__toast") as HTMLDivElement | null;
  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (form && toast) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const data = new FormData(form);
      const email = String(data.get("email") ?? "");
      if (!emailRe.test(email)) {
        const emailInput = form.querySelector('input[name="email"]') as HTMLInputElement;
        emailInput?.focus();
        return;
      }
      toast.hidden = false;
      toast.classList.add("is-visible");
      form.reset();
      window.setTimeout(() => {
        toast.classList.remove("is-visible");
        window.setTimeout(() => { toast.hidden = true; }, 300);
      }, 4000);
    });
  }
</script>

<style>
  .r-form {
    display: grid;
    gap: var(--space-3);
    max-width: 36rem;
  }
  .r-form__row {
    display: grid;
    gap: var(--space-3);
    grid-template-columns: 1fr;
  }
  @media (min-width: 640px) {
    .r-form__row { grid-template-columns: 1fr 1fr; }
  }
  .r-form__field {
    display: grid;
    gap: var(--space-1);
  }
  .r-form__field span {
    font-size: var(--fs-caption);
    text-transform: uppercase;
    letter-spacing: 0.08em;
    color: color-mix(in srgb, var(--color-charcoal) 65%, transparent);
  }
  .r-form input,
  .r-form select,
  .r-form textarea {
    width: 100%;
    border: 1px solid color-mix(in srgb, var(--color-forest) 25%, transparent);
    background: transparent;
    border-radius: var(--radius-sm);
    padding: 0.7rem 0.85rem;
    font: inherit;
    color: var(--color-charcoal);
    transition: border-color var(--transition-fast);
  }
  .r-form input:focus-visible,
  .r-form select:focus-visible,
  .r-form textarea:focus-visible {
    border-color: var(--color-forest);
  }
  .r-form__submit {
    justify-self: start;
    background: var(--color-forest);
    color: var(--color-cream);
    border: 0;
    padding: 0.85rem 1.5rem;
    border-radius: var(--radius-sm);
    font-size: var(--fs-caption);
    text-transform: uppercase;
    letter-spacing: 0.12em;
    cursor: pointer;
    transition: background var(--transition-fast);
  }
  .r-form__submit:hover {
    background: var(--color-charcoal);
  }
  .r-form__toast {
    background: var(--color-moss-pale);
    border-left: 3px solid var(--color-forest);
    padding: var(--space-2) var(--space-3);
    font-style: italic;
    opacity: 0;
    transition: opacity var(--transition);
  }
  .r-form__toast.is-visible { opacity: 1; }
</style>
```

- [ ] **Step 11.2: Write `contact.astro`**

```astro
---
import BaseLayout from "../layouts/BaseLayout.astro";
import Hero from "../components/Hero.astro";
import ContactForm from "../components/ContactForm.astro";
---
<BaseLayout
  title="Contact — Studio Racine"
  description="Une première rencontre, sans engagement. Studio Racine, paysagisme contemporain à Lyon."
>
  <Hero
    image="https://images.unsplash.com/photo-1444858345648-25c93a48bb96?w=1920"
    alt="Texture végétale en gros plan"
    kicker="Premier échange"
    title="Parlons de votre lieu."
    height="sm"
  />

  <section class="r-contact container">
    <div class="r-contact__col r-contact__intro">
      <p class="r-contact__lead">
        Une première rencontre est toujours sans engagement. Décrivez en quelques mots
        le projet, le lieu, l'envie. Nous revenons vers vous sous 48 heures.
      </p>
      <ul class="r-contact__details">
        <li>
          <span class="r-contact__label">Adresse</span>
          12, montée Saint-Sébastien — 69001 Lyon
        </li>
        <li>
          <span class="r-contact__label">Téléphone</span>
          <a href="tel:+33472000000">04 72 00 00 00</a>
        </li>
        <li>
          <span class="r-contact__label">Email</span>
          <a href="mailto:contact@studio-racine.fr">contact@studio-racine.fr</a>
        </li>
        <li>
          <span class="r-contact__label">Instagram</span>
          <a href="https://instagram.com/studio.racine" rel="noopener">@studio.racine</a>
        </li>
      </ul>
    </div>

    <div class="r-contact__col r-contact__form">
      <ContactForm />
    </div>
  </section>
</BaseLayout>

<style>
  .container {
    max-width: var(--container-max);
    margin: 0 auto;
    padding: var(--space-12) var(--content-pad);
  }
  .r-contact {
    display: grid;
    gap: var(--space-8);
  }
  @media (min-width: 900px) {
    .r-contact { grid-template-columns: 5fr 7fr; }
  }
  .r-contact__lead {
    font-size: var(--fs-body-lg);
    max-width: 40ch;
    margin-bottom: var(--space-6);
  }
  .r-contact__details {
    list-style: none;
    padding: 0;
    display: grid;
    gap: var(--space-3);
  }
  .r-contact__label {
    display: block;
    font-size: var(--fs-caption);
    text-transform: uppercase;
    letter-spacing: 0.08em;
    color: color-mix(in srgb, var(--color-charcoal) 60%, transparent);
    margin-bottom: 4px;
  }
</style>
```

- [ ] **Step 11.3: Verify form behavior in dev**

Start dev server, open `http://localhost:4321/contact` in a browser, fill the form, click "Envoyer". Expected: toast appears with the success message, form resets, no network request fires (check Network tab — should remain empty for the submit). Stop dev server.

- [ ] **Step 11.4: Commit**

```bash
git add sites/studio-racine.fr/src/components/ContactForm.astro sites/studio-racine.fr/src/pages/contact.astro
git commit -m "feat(studio-racine): Contact page with toast-only form"
```

---

## Task 12: Accueil page (full)

**Files:**
- Modify: `sites/studio-racine.fr/src/pages/index.astro` (replaces the placeholder from Task 4)

- [ ] **Step 12.1: Replace `index.astro` content**

```astro
---
import { getCollection } from "astro:content";
import BaseLayout from "../layouts/BaseLayout.astro";
import Hero from "../components/Hero.astro";
import RealisationCard from "../components/RealisationCard.astro";

const featured = (await getCollection("realisations"))
  .map((entry) => entry.data)
  .sort((a, b) => a.order - b.order)
  .slice(0, 4);
---
<BaseLayout
  title="Studio Racine — Paysagisme contemporain à Lyon"
  description="Studio Racine conçoit des jardins qui s'inscrivent dans le vivant. Conception, aménagement et suivi en région lyonnaise."
>
  <Hero
    image="https://images.unsplash.com/photo-1572979416824-1ee06fcd23bf?w=1920"
    alt="Jardin contemporain avec lignes claires et masses végétales"
    kicker="Studio Racine — Lyon"
    title="Concevoir des jardins qui s'inscrivent dans le vivant."
    height="lg"
  />

  <section class="r-manifesto">
    <p>
      Nous concevons des jardins comme on lit un texte ancien : avec patience, en
      tenant compte de ce qui était là avant. Plantes natives, gestion de l'eau,
      biodiversité — sans renoncer au plaisir d'un dessin clair.
    </p>
  </section>

  <section class="r-expertises container">
    <header class="r-expertises__head">
      <p class="r-expertises__kicker">Expertises</p>
      <h2>Trois manières d'accompagner un projet.</h2>
    </header>
    <div class="r-expertises__grid">
      <article class="r-expertises__card">
        <h3>Conception</h3>
        <p>Du diagnostic à l'esquisse, jusqu'au plan d'exécution.</p>
        <a href="/services">En savoir plus →</a>
      </article>
      <article class="r-expertises__card">
        <h3>Aménagement</h3>
        <p>Suivi de chantier ou maîtrise d'œuvre complète, choix des entreprises et des végétaux.</p>
        <a href="/services">En savoir plus →</a>
      </article>
      <article class="r-expertises__card">
        <h3>Suivi & saisons</h3>
        <p>Quatre passages annuels pour ajuster la dynamique du jardin sur 3 à 5 ans.</p>
        <a href="/services">En savoir plus →</a>
      </article>
    </div>
  </section>

  <section class="r-featured container">
    <header class="r-featured__head">
      <p class="r-featured__kicker">Sélection</p>
      <h2>Réalisations récentes.</h2>
      <a class="r-featured__all" href="/realisations">Voir toutes les réalisations →</a>
    </header>
    <div class="r-featured__grid">
      {featured.map((item) => (
        <RealisationCard
          name={item.name}
          location={item.location}
          year={item.year}
          type={item.type}
          cover={item.cover}
          excerpt={item.excerpt}
        />
      ))}
    </div>
  </section>

  <section class="r-about-preview container">
    <div class="r-about-preview__media">
      <img
        src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=900"
        alt="Camille Marquet, fondatrice de Studio Racine"
        loading="lazy"
      />
    </div>
    <div class="r-about-preview__body">
      <p class="r-about-preview__kicker">À propos</p>
      <h2>Studio Racine, c'est Camille Marquet.</h2>
      <p>
        Paysagiste-conceptrice diplômée de l'ENSP Versailles, huit ans en grand bureau
        parisien, et depuis 2022 un studio à Lyon avec un nombre choisi de projets par an.
      </p>
      <a class="r-about-preview__link" href="/approche">Lire l'approche →</a>
    </div>
  </section>

  <section class="r-cta">
    <p>Un projet de jardin, une cour, un toit ?</p>
    <a class="r-cta__link" href="/contact">Prenons rendez-vous</a>
  </section>
</BaseLayout>

<style>
  .container {
    max-width: var(--container-max);
    margin: 0 auto;
    padding: var(--space-12) var(--content-pad);
  }
  .r-manifesto {
    max-width: var(--container-narrow);
    margin: 0 auto;
    padding: var(--space-12) var(--content-pad) var(--space-8);
    font-family: var(--font-serif);
    font-size: clamp(1.5rem, 1rem + 1.5vw, 2rem);
    font-style: italic;
    line-height: 1.4;
    text-wrap: balance;
  }
  .r-expertises__kicker,
  .r-featured__kicker,
  .r-about-preview__kicker {
    font-size: var(--fs-caption);
    text-transform: uppercase;
    letter-spacing: 0.12em;
    color: var(--color-terracotta);
    margin-bottom: var(--space-2);
  }
  .r-expertises__head { margin-bottom: var(--space-6); max-width: 26ch; }
  .r-expertises__grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
    gap: var(--space-6);
  }
  .r-expertises__card {
    border-top: 1px solid color-mix(in srgb, var(--color-forest) 25%, transparent);
    padding-top: var(--space-3);
    display: grid;
    gap: var(--space-2);
  }
  .r-expertises__card h3 { font-size: var(--fs-h3); }
  .r-expertises__card a { color: var(--color-terracotta); }

  .r-featured__head {
    display: grid;
    gap: var(--space-2);
    margin-bottom: var(--space-6);
  }
  .r-featured__all { color: var(--color-terracotta); justify-self: start; }
  .r-featured__grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: var(--space-6);
  }

  .r-about-preview {
    display: grid;
    gap: var(--space-6);
    align-items: center;
  }
  @media (min-width: 900px) {
    .r-about-preview { grid-template-columns: 5fr 7fr; }
  }
  .r-about-preview__media img {
    width: 100%;
    aspect-ratio: 4 / 5;
    object-fit: cover;
    border-radius: var(--radius-sm);
  }
  .r-about-preview__link {
    color: var(--color-terracotta);
    border-bottom: 1px solid var(--color-terracotta);
    align-self: start;
    margin-top: var(--space-2);
  }

  .r-cta {
    text-align: center;
    padding: var(--space-12) var(--content-pad);
    background: var(--color-moss-pale);
  }
  .r-cta p {
    font-family: var(--font-serif);
    font-style: italic;
    font-size: var(--fs-h2);
    margin-bottom: var(--space-3);
  }
  .r-cta__link {
    display: inline-block;
    padding: 0.85rem 1.75rem;
    background: var(--color-forest);
    color: var(--color-cream);
    border-radius: var(--radius-sm);
    font-size: var(--fs-caption);
    text-transform: uppercase;
    letter-spacing: 0.12em;
  }
  .r-cta__link:hover {
    background: var(--color-charcoal);
    color: var(--color-cream);
  }
</style>
```

- [ ] **Step 12.2: Verify all 5 pages**

```bash
cd /Users/alexandreviale/Documents/dev/websites-ei
export PATH="/opt/homebrew/opt/node@22/bin:$PATH"
pnpm --filter studio-racine dev &
sleep 4
for path in "/" "/approche" "/realisations" "/services" "/contact"; do
  code=$(curl -s -o /dev/null -w "%{http_code}" "http://localhost:4321${path}")
  echo "${path} -> ${code}"
done
```

Expected: every URL returns `200`.

Stop dev server.

- [ ] **Step 12.3: Commit**

```bash
git add sites/studio-racine.fr/src/pages/index.astro
git commit -m "feat(studio-racine): Accueil page (manifesto, expertises, featured, CTA)"
```

---

## Task 13: Source and integrate Unsplash photos locally

This task swaps the temporary remote image URLs for locally downloaded files passed through `astro:assets` `<Image>`. The result: optimized webp/avif output, smaller bytes, faster Lighthouse.

**Files:**
- Create: 18 image files under `sites/studio-racine.fr/src/assets/images/`
- Modify: every page and component that currently uses a remote image string

The exact Unsplash URLs below are the same ones already used as placeholders in earlier tasks — keeping them ensures the visual stays consistent. If a chosen photo turns out poorly fitting after download, swap it for another curation in the same Unsplash family.

- [ ] **Step 13.1: Download the 18 photos**

Run from the monorepo root:

```bash
cd /Users/alexandreviale/Documents/dev/websites-ei/sites/studio-racine.fr/src/assets/images

declare -a PHOTOS=(
  "hero-accueil.jpg|https://images.unsplash.com/photo-1572979416824-1ee06fcd23bf?w=1920&q=85"
  "hero-approche.jpg|https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=1920&q=85"
  "hero-realisations.jpg|https://images.unsplash.com/photo-1572979416824-1ee06fcd23bf?w=1920&q=85"
  "hero-services.jpg|https://images.unsplash.com/photo-1530092285049-1c42085fd395?w=1920&q=85"
  "hero-contact.jpg|https://images.unsplash.com/photo-1444858345648-25c93a48bb96?w=1920&q=85"
  "camille-portrait.jpg|https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=900&q=85"
  "service-conception.jpg|https://images.unsplash.com/photo-1530092285049-1c42085fd395?w=1200&q=85"
  "service-amenagement.jpg|https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=1200&q=85"
  "service-suivi.jpg|https://images.unsplash.com/photo-1599074619985-ad29a26fd4ec?w=1200&q=85"
  "service-etudes.jpg|https://images.unsplash.com/photo-1444858345648-25c93a48bb96?w=1200&q=85"
  "realisation-bastide.jpg|https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=1200&q=85"
  "realisation-cour.jpg|https://images.unsplash.com/photo-1523712999610-f77fbcfc3843?w=1200&q=85"
  "realisation-verger.jpg|https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1200&q=85"
  "realisation-belvedere.jpg|https://images.unsplash.com/photo-1572979416824-1ee06fcd23bf?w=1200&q=85"
  "realisation-cloitre.jpg|https://images.unsplash.com/photo-1564594985645-4427056e22e2?w=1200&q=85"
  "realisation-coteau.jpg|https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=1200&q=85"
  "realisation-jardin-sec.jpg|https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?w=1200&q=85"
  "realisation-toiture.jpg|https://images.unsplash.com/photo-1518495973542-4542c06a5843?w=1200&q=85"
)

for entry in "${PHOTOS[@]}"; do
  name="${entry%%|*}"
  url="${entry##*|}"
  curl -fsSL "$url" -o "$name"
done

ls -la
```

Expected: 18 files listed, each ≥ 50KB. If any download fails, the script will report the error — pick a different Unsplash photo for that slot.

- [ ] **Step 13.2: Update Hero usage on all pages**

For each page (`index.astro`, `approche.astro`, `realisations.astro`, `services.astro`, `contact.astro`), replace the remote URL with an imported asset. Pattern:

```astro
---
import heroAccueil from "../assets/images/hero-accueil.jpg";
// ...
---
<Hero
  image={heroAccueil}
  alt="..."
  ...
/>
```

The Hero component already handles both cases (remote string or local `ImageMetadata`). Just swap the prop value from a URL string to the imported variable.

Apply on all 5 pages, plus the Camille portrait images on `index.astro` and `approche.astro`, plus the 4 service images on `services.astro`.

- [ ] **Step 13.3: Update content collection covers**

Each `realisations/*.md` file currently has a `cover:` pointing to a remote URL. Convert each to a path under the assets dir, e.g.:

```markdown
cover: "../../assets/images/realisation-bastide.jpg"
```

Also update `RealisationCard.astro` to use the `<Image>` component instead of `<img>` for the cover. This requires:
1. Importing `Image` from `astro:assets`
2. Resolving the path string to an `ImageMetadata`. The simplest path is to import all 8 covers in `index.astro` and `realisations.astro` and pass them as props (replacing the `cover` string from frontmatter).

Alternative approach (cleaner, but more setup): use Astro's `image()` helper in the Zod schema. In `content/config.ts`:

```ts
import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const realisations = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/realisations" }),
  schema: ({ image }) => z.object({
    name: z.string(),
    location: z.string(),
    year: z.number().int().gte(2018).lte(2030),
    type: z.enum(["jardin-prive", "cour-urbaine", "parc", "terrasse", "patio", "toiture", "verger", "jardin-sec"]),
    cover: image(),
    excerpt: z.string().min(40).max(280),
    order: z.number().int().default(50),
  }),
});

export const collections = { realisations };
```

Then `cover` becomes an `ImageMetadata` automatically and can be passed straight to `<Image>`. Update `RealisationCard.astro`:

```astro
---
import { Image } from "astro:assets";
import type { ImageMetadata } from "astro";

interface Props {
  name: string;
  location: string;
  year: number;
  type: string;
  cover: ImageMetadata;
  excerpt: string;
  size?: "default" | "wide";
}
const { name, location, year, type, cover, excerpt, size = "default" } = Astro.props;
// ...typeLabels unchanged...
---
<article class:list={["r-card", `is-${size}`]}>
  <figure class="r-card__media">
    <Image src={cover} alt={`${name}, ${location}`} loading="lazy" widths={[400, 800, 1200]} sizes="(max-width: 900px) 100vw, 33vw" />
  </figure>
  <!-- header unchanged -->
</article>
```

- [ ] **Step 13.4: Verify build with optimized images**

```bash
cd /Users/alexandreviale/Documents/dev/websites-ei
export PATH="/opt/homebrew/opt/node@22/bin:$PATH"
pnpm --filter studio-racine build
```

Expected: build completes successfully, "generating optimized images" step processes all 18 photos with sharp, dist size includes optimized webp variants.

- [ ] **Step 13.5: Commit**

```bash
git add sites/studio-racine.fr/src/assets/ sites/studio-racine.fr/src/content/config.ts sites/studio-racine.fr/src/content/realisations/ sites/studio-racine.fr/src/pages/ sites/studio-racine.fr/src/components/RealisationCard.astro
git commit -m "feat(studio-racine): integrate Unsplash photos via astro:assets"
```

---

## Task 14: Lighthouse audit + polish

The site builds and ships. Now verify quality.

- [ ] **Step 14.1: Production build and serve**

```bash
cd /Users/alexandreviale/Documents/dev/websites-ei
export PATH="/opt/homebrew/opt/node@22/bin:$PATH"
pnpm --filter studio-racine build
pnpm --filter studio-racine preview &
sleep 3
```

Expected: preview server on `http://localhost:4321/` (or another port).

- [ ] **Step 14.2: Lighthouse audit (manual)**

Open Chrome DevTools → Lighthouse → run on the homepage in desktop mode. Record scores for:
- Performance
- Accessibility
- Best Practices
- SEO

Targets per spec: Performance ≥ 90, Accessibility ≥ 95, SEO ≥ 95.

If any target misses, common fixes:
- Performance: ensure all `<Image>` widths are sane; lazy-load below-the-fold; check if a hero image is too large.
- Accessibility: any `<img>` missing `alt`? color contrast warnings? form labels?
- SEO: missing `<meta description>`? `<title>` too long? broken canonical?

Fix and re-run until targets met.

Stop preview server.

- [ ] **Step 14.3: Commit any audit fixes**

```bash
git status --short
git add <files>
git commit -m "polish(studio-racine): Lighthouse audit fixes"
```

(If no fixes needed, skip this step.)

---

## Task 15: Final verification + push

- [ ] **Step 15.1: Final build + checks**

```bash
cd /Users/alexandreviale/Documents/dev/websites-ei
export PATH="/opt/homebrew/opt/node@22/bin:$PATH"
pnpm --filter studio-racine build
ls sites/studio-racine.fr/dist/
```

Expected: `dist/` contains `index.html`, `approche/index.html`, `realisations/index.html`, `services/index.html`, `contact/index.html`, `sitemap-index.xml`, plus `_astro/` with assets.

- [ ] **Step 15.2: Verify git log and clean state**

```bash
cd /Users/alexandreviale/Documents/dev/websites-ei
git status
git log --oneline | head -20
```

Expected: working tree clean, ~12-15 commits for Studio Racine on top of the migration history.

- [ ] **Step 15.3: Push to origin**

```bash
git push origin main
```

Expected: push succeeds, `main -> main`.

---

## Final verification checklist

- [ ] `pnpm install` from a clean clone (after deleting `node_modules`) completes without errors.
- [ ] `pnpm --filter studio-racine dev` serves all 5 pages with HTTP 200.
- [ ] `pnpm --filter studio-racine build` produces `dist/` with 5 page directories + `sitemap-index.xml`.
- [ ] All images go through `<Image>` (no remote URLs left except in CSS-only contexts, which there shouldn't be).
- [ ] Contact form submit shows toast, no network call fires.
- [ ] Keyboard navigation reaches every link/button/input; focus rings visible.
- [ ] Mobile view (375px) has no horizontal scroll, all sections legible.
- [ ] Lighthouse desktop: Performance ≥ 90, Accessibility ≥ 95, SEO ≥ 95.
- [ ] All commits pushed to `origin/main`.

---

## Rollback notes

Each task ends in a clean commit. If a task introduces a regression:

- **Tasks 1–4 (scaffold/styles/layout):** `git reset --hard <prior-commit>` restores the prior state. The `sites/studio-racine.fr/` directory may need manual cleanup if the reset removes tracked files but leaves untracked artifacts (`node_modules`, `.astro`, `dist`).
- **Tasks 5–12 (components/pages):** Revert the offending commit with `git revert <hash>`. Each page is independent; reverting one page won't break the others.
- **Task 13 (photos):** If image downloads fail or photos are unsuitable, revert just the asset commit and re-pick. The remote-URL fallback (used in earlier tasks) is preserved in git history.
- **Task 14–15:** Audit fixes are typically isolated; revert individually if any introduces regressions.

The eureka-clim.fr site is never touched by this plan — it should keep building and serving identically throughout.
