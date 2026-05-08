# Studio Racine Polish Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Lift the Studio Racine site from "competent" to "claque" through targeted polish: full-screen heroes, scroll-reveal animations, asymmetric layouts, magazine-style Réalisations grid, dramatic pull-quote, vertical marginalia, animated nav, and animated link underlines.

**Architecture:** Modify existing Astro components and pages in `sites/studio-racine.fr/`. One new component (`VerticalText.astro`). One new shared script (`scroll-reveal.ts`). Otherwise: CSS overhauls scoped to existing `<style>` blocks plus a few JS sprinklings (IntersectionObserver). No new dependencies. No breaking changes to component APIs.

**Tech Stack:** Astro 6, vanilla CSS + tokens, IntersectionObserver (no animation library).

**Pre-flight:**
- Working dir `/Users/alexandreviale/Documents/dev/websites-ei/`
- Always prefix pnpm with `export PATH="/opt/homebrew/opt/node@22/bin:$PATH" && `
- Base SHA: `8837c6a`
- Working tree must be clean before starting
- Studio Racine site builds cleanly with 6 pages today

---

## File map

**Modified files:**
- `sites/studio-racine.fr/src/components/Hero.astro` — Task 1 (height + typography)
- `sites/studio-racine.fr/src/styles/base.css` — Task 2 (animated underlines)
- `sites/studio-racine.fr/src/components/Header.astro` — Task 2 (nav scroll behavior)
- `sites/studio-racine.fr/src/styles/tokens.css` — Task 1, 4 (new font sizes)
- `sites/studio-racine.fr/src/components/PullQuote.astro` — Task 4 (drama)
- `sites/studio-racine.fr/src/pages/index.astro` — Task 6 (asymetries)
- `sites/studio-racine.fr/src/pages/approche.astro` — Task 5 (vertical text)
- `sites/studio-racine.fr/src/pages/realisations.astro` — Task 7 (magazine grid)
- `sites/studio-racine.fr/src/layouts/BaseLayout.astro` — Task 3 (scroll-reveal init)

**New files:**
- `sites/studio-racine.fr/src/components/VerticalText.astro` — Task 5
- `sites/studio-racine.fr/src/scripts/scroll-reveal.ts` — Task 3 (or inline script in BaseLayout)

---

## Task 1: Full-screen Hero with editorial typography

**Files:**
- Modify: `sites/studio-racine.fr/src/components/Hero.astro`
- Modify: `sites/studio-racine.fr/src/styles/tokens.css` (add hero-scale font size)

Currently the Hero uses `aspect-ratio` with a `min-height` fallback, so its rendered height varies with viewport width. The user wants Hero = full viewport height, including the area under the sticky nav (nav overlays). Typography must read as editorial — bigger, more breathing room, more contrast.

- [ ] **Step 1.1: Add a hero font-size token**

Edit `sites/studio-racine.fr/src/styles/tokens.css`. Find the typography section. Add this token directly under the existing `--fs-display` line:

```css
  --fs-hero: clamp(2.75rem, 2rem + 6vw, 7rem);             /* 44-112px */
```

(So the typography block reads: `--fs-display`, then `--fs-hero` immediately under it, then `--fs-h1`, etc.)

- [ ] **Step 1.2: Replace the entire `<style>` block in Hero.astro**

Open `sites/studio-racine.fr/src/components/Hero.astro`. Replace the existing `<style>` block (everything from `<style>` to `</style>`) with:

```astro
<style>
  .r-hero {
    position: relative;
    width: 100%;
    overflow: hidden;
    color: var(--color-cream);
    isolation: isolate;
  }
  /* All sizes now stretch to full viewport height; nav overlays the top */
  .r-hero.is-sm { height: 70dvh; min-height: 480px; }
  .r-hero.is-md { height: 88dvh; min-height: 600px; }
  .r-hero.is-lg { height: 100dvh; min-height: 720px; }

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
    background: linear-gradient(180deg, rgba(15, 30, 22, 0.10) 0%, rgba(15, 30, 22, 0.65) 65%, rgba(15, 30, 22, 0.85) 100%);
    z-index: -1;
  }
  .r-hero__content {
    max-width: var(--container-max);
    margin: 0 auto;
    padding: var(--space-16) var(--content-pad) var(--space-12);
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
    height: 100%;
    gap: var(--space-3);
  }
  .r-hero.is-align-center .r-hero__content {
    align-items: center;
    text-align: center;
  }
  .r-hero__kicker {
    font-family: var(--font-sans);
    font-size: var(--fs-caption);
    text-transform: uppercase;
    letter-spacing: 0.22em;
    font-weight: 500;
    color: color-mix(in srgb, var(--color-cream) 92%, transparent);
    display: flex;
    align-items: center;
    gap: var(--space-2);
  }
  .r-hero__kicker::before {
    content: "";
    width: 32px;
    height: 1px;
    background: var(--color-terracotta);
    flex-shrink: 0;
  }
  .r-hero.is-align-center .r-hero__kicker { justify-content: center; }
  .r-hero__title {
    font-size: var(--fs-hero);
    line-height: 0.98;
    letter-spacing: -0.02em;
    max-width: 18ch;
    color: var(--color-cream);
    text-wrap: balance;
    margin: 0;
  }
  .r-hero.is-align-center .r-hero__title { max-width: 24ch; }

  @media (max-width: 640px) {
    .r-hero.is-sm { height: 65dvh; min-height: 420px; }
    .r-hero.is-md { height: 80dvh; min-height: 520px; }
    .r-hero.is-lg { height: 95dvh; min-height: 620px; }
    .r-hero__title { line-height: 1.05; }
  }
</style>
```

The frontmatter and template block stay unchanged. Only the `<style>` block is replaced.

- [ ] **Step 1.3: Build verify**

```bash
cd /Users/alexandreviale/Documents/dev/websites-ei
export PATH="/opt/homebrew/opt/node@22/bin:$PATH"
pnpm --filter studio-racine build > /tmp/sr-polish-task1.log 2>&1
echo "Exit: $?"
tail -5 /tmp/sr-polish-task1.log
```

Expected: exit 0, 6 pages built.

- [ ] **Step 1.4: Commit**

```bash
git add sites/studio-racine.fr/src/components/Hero.astro sites/studio-racine.fr/src/styles/tokens.css
git commit -m "polish(studio-racine): full-screen Hero with editorial typography"
```

---

## Task 2: Animated link underlines (global) + nav scroll effect

**Files:**
- Modify: `sites/studio-racine.fr/src/styles/base.css` (animated underline helper class)
- Modify: `sites/studio-racine.fr/src/components/Header.astro` (scroll detection + scrolled state styling)

Two small global polish moves bundled together because each is small.

- [ ] **Step 2.1: Add an animated underline helper to `base.css`**

Open `sites/studio-racine.fr/src/styles/base.css`. Append at the end (after `::selection`):

```css
/* Animated link underline — opt-in via .r-link */
.r-link {
  position: relative;
  display: inline-block;
}
.r-link::after {
  content: "";
  position: absolute;
  left: 0;
  bottom: -2px;
  width: 100%;
  height: 1px;
  background: currentColor;
  transform: scaleX(0);
  transform-origin: left;
  transition: transform var(--transition);
}
.r-link:hover::after,
.r-link:focus-visible::after {
  transform: scaleX(1);
}
```

This is opt-in (`class="r-link"`), not global to all `<a>`, to avoid surprising defaults. Pages and components apply it where useful.

- [ ] **Step 2.2: Add scroll-detection script + scrolled styles to `Header.astro`**

Open `sites/studio-racine.fr/src/components/Header.astro`. Replace the entire file with:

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
<header class="r-header" data-scrolled="false">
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

<script>
  const header = document.querySelector(".r-header") as HTMLElement | null;
  if (header) {
    const update = () => {
      header.dataset.scrolled = String(window.scrollY > 24);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
  }
</script>

<style>
  .r-header {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    z-index: 50;
    transition: background var(--transition), border-color var(--transition), padding var(--transition);
  }
  .r-header[data-scrolled="false"] {
    background: linear-gradient(180deg, rgba(15, 30, 22, 0.35) 0%, rgba(15, 30, 22, 0) 100%);
    border-bottom: 1px solid transparent;
  }
  .r-header[data-scrolled="false"] .r-header__logo,
  .r-header[data-scrolled="false"] .r-header__link {
    color: var(--color-cream);
  }
  .r-header[data-scrolled="true"] {
    background: color-mix(in srgb, var(--color-cream) 94%, transparent);
    backdrop-filter: blur(10px);
    border-bottom: 1px solid color-mix(in srgb, var(--color-forest) 12%, transparent);
  }
  .r-header__inner {
    max-width: var(--container-max);
    margin: 0 auto;
    padding: var(--space-2) var(--content-pad);
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--space-4);
    transition: padding var(--transition);
  }
  .r-header[data-scrolled="true"] .r-header__inner {
    padding-block: 0.7rem;
  }
  .r-header__logo {
    font-family: var(--font-serif);
    font-size: 1.6rem;
    font-weight: 500;
    letter-spacing: 0.01em;
    transition: font-size var(--transition), color var(--transition);
  }
  .r-header[data-scrolled="true"] .r-header__logo {
    font-size: 1.3rem;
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
    letter-spacing: 0.12em;
    transition: color var(--transition);
    position: relative;
  }
  .r-header__link::after {
    content: "";
    position: absolute;
    left: 0;
    right: 0;
    bottom: -4px;
    height: 1px;
    background: currentColor;
    transform: scaleX(0);
    transform-origin: left;
    transition: transform var(--transition);
  }
  .r-header__link:hover::after,
  .r-header__link.is-active::after {
    transform: scaleX(1);
  }
  .r-header__link.is-active {
    font-weight: 600;
  }
  @media (max-width: 640px) {
    .r-header__inner { flex-direction: column; align-items: flex-start; gap: var(--space-2); }
    .r-header__nav { gap: var(--space-2); }
  }
</style>
```

Key changes from the previous Header:
- `position: fixed` (was `sticky`) so it overlays the hero from page top
- Two states via `data-scrolled` attribute
- At top: transparent + cream-colored text (visible over hero overlay)
- After scroll: cream background with blur + forest text + smaller logo
- Animated underline on every nav link

Because the header is now fixed and overlaying, sections below the hero on non-hero pages will scroll under it. That's fine — header has its own `data-scrolled="true"` background after a small scroll. On Hero pages the header floats over the dark hero.

- [ ] **Step 2.3: Build verify**

```bash
cd /Users/alexandreviale/Documents/dev/websites-ei
export PATH="/opt/homebrew/opt/node@22/bin:$PATH"
pnpm --filter studio-racine build > /tmp/sr-polish-task2.log 2>&1
echo "Exit: $?"
tail -5 /tmp/sr-polish-task2.log
```

Expected: exit 0, 6 pages built.

- [ ] **Step 2.4: Commit**

```bash
git add sites/studio-racine.fr/src/styles/base.css sites/studio-racine.fr/src/components/Header.astro
git commit -m "polish(studio-racine): animated underlines + nav scroll behavior"
```

---

## Task 3: Scroll-reveal infrastructure

**Files:**
- Modify: `sites/studio-racine.fr/src/layouts/BaseLayout.astro` (inline script + global CSS)

A reusable IntersectionObserver-based reveal. Sections (or any element) with `data-reveal` attribute fade in + slide up 24px when 15% visible. Respects `prefers-reduced-motion`.

- [ ] **Step 3.1: Add inline reveal script + styles to BaseLayout**

Open `sites/studio-racine.fr/src/layouts/BaseLayout.astro`. Currently the file ends with `</html>`. Insert this block immediately BEFORE `</body>`:

```astro
    <script is:inline>
      (() => {
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const targets = document.querySelectorAll("[data-reveal]");
        if (reduce || !("IntersectionObserver" in window)) {
          targets.forEach((el) => el.classList.add("is-revealed"));
          return;
        }
        const io = new IntersectionObserver(
          (entries) => {
            for (const entry of entries) {
              if (entry.isIntersecting) {
                entry.target.classList.add("is-revealed");
                io.unobserve(entry.target);
              }
            }
          },
          { threshold: 0.15, rootMargin: "0px 0px -10% 0px" }
        );
        targets.forEach((el) => io.observe(el));
      })();
    </script>
```

Then add a global style block. Find the existing `import "../styles/base.css";` line in the frontmatter — that's all the global CSS. We need to add reveal styles. Append a new `<style is:global>` block AFTER `</body>` is INCORRECT — Astro requires styles inside `<head>` or component-scoped. The cleanest place is to add `<style is:global>` inside the layout.

Insert this block immediately AFTER the closing `</head>` and before `<body>` is wrong. Actually, in Astro, `<style is:global>` placed anywhere in a component file works because Astro handles emission. Place it in BaseLayout right after the `<head>...</head>` block, just inside `<body>`:

```astro
    <style is:global>
      [data-reveal] {
        opacity: 0;
        transform: translateY(24px);
        transition: opacity 700ms cubic-bezier(0.2, 0, 0, 1), transform 700ms cubic-bezier(0.2, 0, 0, 1);
      }
      [data-reveal].is-revealed {
        opacity: 1;
        transform: none;
      }
      [data-reveal-delay="1"].is-revealed { transition-delay: 80ms; }
      [data-reveal-delay="2"].is-revealed { transition-delay: 160ms; }
      [data-reveal-delay="3"].is-revealed { transition-delay: 240ms; }
      [data-reveal-delay="4"].is-revealed { transition-delay: 320ms; }
      @media (prefers-reduced-motion: reduce) {
        [data-reveal] {
          opacity: 1;
          transform: none;
          transition: none;
        }
      }
    </style>
```

Final BaseLayout.astro should look like (showing the structure):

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
    <style is:global>
      [data-reveal] {
        opacity: 0;
        transform: translateY(24px);
        transition: opacity 700ms cubic-bezier(0.2, 0, 0, 1), transform 700ms cubic-bezier(0.2, 0, 0, 1);
      }
      [data-reveal].is-revealed {
        opacity: 1;
        transform: none;
      }
      [data-reveal-delay="1"].is-revealed { transition-delay: 80ms; }
      [data-reveal-delay="2"].is-revealed { transition-delay: 160ms; }
      [data-reveal-delay="3"].is-revealed { transition-delay: 240ms; }
      [data-reveal-delay="4"].is-revealed { transition-delay: 320ms; }
      @media (prefers-reduced-motion: reduce) {
        [data-reveal] {
          opacity: 1;
          transform: none;
          transition: none;
        }
      }
    </style>
    <Header />
    <main id="main">
      <slot />
    </main>
    <Footer />
    <script is:inline>
      (() => {
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const targets = document.querySelectorAll("[data-reveal]");
        if (reduce || !("IntersectionObserver" in window)) {
          targets.forEach((el) => el.classList.add("is-revealed"));
          return;
        }
        const io = new IntersectionObserver(
          (entries) => {
            for (const entry of entries) {
              if (entry.isIntersecting) {
                entry.target.classList.add("is-revealed");
                io.unobserve(entry.target);
              }
            }
          },
          { threshold: 0.15, rootMargin: "0px 0px -10% 0px" }
        );
        targets.forEach((el) => io.observe(el));
      })();
    </script>
  </body>
</html>
```

This adds reveal infrastructure but DOES NOT YET attach `data-reveal` to any sections. That happens in tasks 6, 7, 8 where pages are reorganized. For this task, we just verify the infrastructure compiles.

- [ ] **Step 3.2: Build verify**

```bash
cd /Users/alexandreviale/Documents/dev/websites-ei
export PATH="/opt/homebrew/opt/node@22/bin:$PATH"
pnpm --filter studio-racine build > /tmp/sr-polish-task3.log 2>&1
echo "Exit: $?"
tail -5 /tmp/sr-polish-task3.log
```

Expected: exit 0, 6 pages built.

- [ ] **Step 3.3: Commit**

```bash
git add sites/studio-racine.fr/src/layouts/BaseLayout.astro
git commit -m "polish(studio-racine): scroll-reveal infrastructure (IntersectionObserver)"
```

---

## Task 4: Dramatic PullQuote

**Files:**
- Modify: `sites/studio-racine.fr/src/components/PullQuote.astro` (bigger, optional image background)
- Modify: `sites/studio-racine.fr/src/styles/tokens.css` (new pullquote font size)

The current PullQuote is fine but reads mid-weight. Goal: a real editorial pause — bigger type, more white space, optional image background with overlay.

- [ ] **Step 4.1: Add a pullquote font-size token**

Edit `sites/studio-racine.fr/src/styles/tokens.css`. Right under the `--fs-hero` line you added in Task 1.1, add:

```css
  --fs-pullquote: clamp(1.75rem, 1.2rem + 2.4vw, 3rem);    /* 28-48px */
```

- [ ] **Step 4.2: Replace the entire `PullQuote.astro` file**

Open `sites/studio-racine.fr/src/components/PullQuote.astro`. Replace the entire file (frontmatter + template + style) with:

```astro
---
import { Image } from "astro:assets";
import type { ImageMetadata } from "astro";

interface Props {
  text: string;
  attribution?: string;
  image?: ImageMetadata;
  alt?: string;
}
const { text, attribution, image, alt = "" } = Astro.props;
---
<section class:list={["r-pullquote", { "has-image": !!image }]} data-reveal>
  {image && (
    <Image class="r-pullquote__bg" src={image} alt={alt} loading="lazy" widths={[960, 1440, 1920]} sizes="100vw" />
  )}
  <div class="r-pullquote__overlay" aria-hidden="true"></div>
  <blockquote class="r-pullquote__inner">
    <p class="r-pullquote__mark" aria-hidden="true">«</p>
    <p class="r-pullquote__text">{text}</p>
    {attribution && <footer class="r-pullquote__attribution">— {attribution}</footer>}
  </blockquote>
</section>

<style>
  .r-pullquote {
    position: relative;
    isolation: isolate;
    background: var(--color-forest);
    color: var(--color-cream);
    padding: var(--space-24) var(--content-pad);
    overflow: hidden;
  }
  .r-pullquote.has-image .r-pullquote__bg {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    z-index: -2;
  }
  .r-pullquote__overlay {
    position: absolute;
    inset: 0;
    background: var(--color-forest);
    opacity: 1;
    z-index: -1;
  }
  .r-pullquote.has-image .r-pullquote__overlay {
    background: linear-gradient(180deg, rgba(15, 30, 22, 0.85), rgba(15, 30, 22, 0.95));
  }
  .r-pullquote__inner {
    max-width: 60ch;
    margin: 0 auto;
    text-align: center;
    position: relative;
  }
  .r-pullquote__mark {
    font-family: var(--font-serif);
    font-style: italic;
    font-size: clamp(5rem, 4rem + 4vw, 9rem);
    line-height: 0.7;
    color: var(--color-terracotta);
    margin: 0 0 var(--space-3);
    opacity: 0.9;
  }
  .r-pullquote__text {
    font-family: var(--font-serif);
    font-style: italic;
    font-size: var(--fs-pullquote);
    line-height: 1.25;
    text-wrap: balance;
    margin: 0;
  }
  .r-pullquote__attribution {
    margin-top: var(--space-6);
    font-family: var(--font-sans);
    font-style: normal;
    font-size: var(--fs-caption);
    text-transform: uppercase;
    letter-spacing: 0.18em;
    color: color-mix(in srgb, var(--color-cream) 70%, transparent);
  }

  @media (max-width: 640px) {
    .r-pullquote { padding: var(--space-16) var(--content-pad); }
  }
</style>
```

Notes:
- The decorative `«` is now a separate large terracotta mark for editorial flair.
- Backwards compatible: existing `PullQuote text="..." attribution="..." />` calls still work because `image` is optional.
- The `data-reveal` attribute hooks into the Task 3 infrastructure.

- [ ] **Step 4.3: Build verify**

```bash
cd /Users/alexandreviale/Documents/dev/websites-ei
export PATH="/opt/homebrew/opt/node@22/bin:$PATH"
pnpm --filter studio-racine build > /tmp/sr-polish-task4.log 2>&1
echo "Exit: $?"
tail -5 /tmp/sr-polish-task4.log
```

Expected: exit 0, 6 pages built.

- [ ] **Step 4.4: Commit**

```bash
git add sites/studio-racine.fr/src/components/PullQuote.astro sites/studio-racine.fr/src/styles/tokens.css
git commit -m "polish(studio-racine): dramatic PullQuote with optional bg image"
```

---

## Task 5: Vertical marginalia component + Approche enhancement

**Files:**
- Create: `sites/studio-racine.fr/src/components/VerticalText.astro`
- Modify: `sites/studio-racine.fr/src/pages/approche.astro` (add VerticalText + reveal attrs)

A small `<aside>` rotated 90° in the page margin. Shows a label like `ATELIER PAYSAGISTE — LYON`. Subtle but signature.

- [ ] **Step 5.1: Create `VerticalText.astro`**

Create `sites/studio-racine.fr/src/components/VerticalText.astro`:

```astro
---
interface Props {
  text: string;
  side?: "left" | "right";
  variant?: "default" | "light";
}
const { text, side = "left", variant = "default" } = Astro.props;
---
<aside class:list={["r-vertical", `is-${side}`, `is-${variant}`]} aria-hidden="true">
  <span class="r-vertical__line"></span>
  <span class="r-vertical__text">{text}</span>
</aside>

<style>
  .r-vertical {
    position: absolute;
    top: 50%;
    display: flex;
    align-items: center;
    gap: var(--space-2);
    pointer-events: none;
    user-select: none;
    z-index: 5;
  }
  .r-vertical.is-left {
    left: var(--content-pad);
    transform: translateY(-50%) rotate(-90deg);
    transform-origin: left center;
  }
  .r-vertical.is-right {
    right: var(--content-pad);
    transform: translateY(-50%) rotate(90deg);
    transform-origin: right center;
  }
  .r-vertical__line {
    width: 48px;
    height: 1px;
    background: currentColor;
    opacity: 0.5;
  }
  .r-vertical__text {
    font-family: var(--font-sans);
    font-size: 0.75rem;
    text-transform: uppercase;
    letter-spacing: 0.32em;
    font-weight: 500;
    white-space: nowrap;
  }
  .r-vertical.is-default { color: var(--color-charcoal); }
  .r-vertical.is-light { color: var(--color-cream); }

  @media (max-width: 1100px) {
    .r-vertical { display: none; }
  }
</style>
```

Notes:
- Hidden below 1100px (no room for marginalia on mobile/tablet)
- `aria-hidden="true"` because it's decorative
- Parent must be `position: relative` for the absolute positioning to work — applied per-usage

- [ ] **Step 5.2: Add VerticalText usage to `approche.astro`**

Open `sites/studio-racine.fr/src/pages/approche.astro`. Apply two changes:

(a) **Import VerticalText.** In the frontmatter, add this import after the existing imports:

```astro
import VerticalText from "../components/VerticalText.astro";
```

(b) **Wrap the `r-principles` section with relative positioning + add VerticalText inside.** Find the existing `<section class="r-principles container">` block and replace it with:

```astro
  <section class="r-principles container has-vertical">
    <VerticalText text="Studio Racine — Lyon" side="left" />
    <h2 class="r-principles__title" data-reveal>Quatre principes.</h2>
    <div class="r-principles__grid">
      {principles.map((p, i) => (
        <div data-reveal data-reveal-delay={String((i % 4) + 1)}>
          <PrincipleCard {...p} />
        </div>
      ))}
    </div>
  </section>
```

(Note: added `has-vertical` class on the section for the relative positioning style; wrapped each PrincipleCard with a reveal div.)

(c) **Add this rule to the existing `<style>` block** of `approche.astro` (anywhere inside the existing block):

```css
  .has-vertical { position: relative; }
```

(d) **Add `data-reveal` to the other major sections of the page.** Find these section headers and add `data-reveal` to each:

- The existing `<section class="r-about container">` → `<section class="r-about container" data-reveal>`
- The existing `<section class="r-method container">` → `<section class="r-method container" data-reveal>`

Leave the `<Hero>` and `<PullQuote>` as-is (Hero never reveals; PullQuote already has `data-reveal` via Task 4).

- [ ] **Step 5.3: Build verify**

```bash
cd /Users/alexandreviale/Documents/dev/websites-ei
export PATH="/opt/homebrew/opt/node@22/bin:$PATH"
pnpm --filter studio-racine build > /tmp/sr-polish-task5.log 2>&1
echo "Exit: $?"
tail -5 /tmp/sr-polish-task5.log
```

Expected: exit 0, 6 pages built.

- [ ] **Step 5.4: Commit**

```bash
git add sites/studio-racine.fr/src/components/VerticalText.astro sites/studio-racine.fr/src/pages/approche.astro
git commit -m "polish(studio-racine): vertical marginalia + reveal on Approche"
```

---

## Task 6: Accueil asymétries + reveals

**Files:**
- Modify: `sites/studio-racine.fr/src/pages/index.astro`

Reshape the homepage to read more like a magazine spread than a centered marketing template:
- Manifesto: shifted left with large initial drop-cap
- Featured: explicit asymmetric grid (1 wide hero card + 3 smaller, offset)
- About preview: portrait bleeds beyond the container
- Apply `data-reveal` to every section
- Add `r-link` class to inline text links

- [ ] **Step 6.1: Replace `index.astro` content**

Open `sites/studio-racine.fr/src/pages/index.astro`. Replace its entire content with:

```astro
---
import { getCollection } from "astro:content";
import BaseLayout from "../layouts/BaseLayout.astro";
import Hero from "../components/Hero.astro";
import RealisationCard from "../components/RealisationCard.astro";
import heroAccueil from "../assets/images/hero-accueil.jpg";
import camillePortrait from "../assets/images/camille-portrait.jpg";
import { Image } from "astro:assets";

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
    image={heroAccueil}
    alt="Jardin contemporain avec lignes claires et masses végétales"
    kicker="Studio Racine — Lyon"
    title="Concevoir des jardins qui s'inscrivent dans le vivant."
    height="lg"
  />

  <section class="r-manifesto" data-reveal>
    <p class="r-manifesto__index">01</p>
    <p class="r-manifesto__text">
      <span class="r-manifesto__drop">N</span>ous concevons des jardins comme on lit un texte ancien :
      avec patience, en tenant compte de ce qui était là avant. Plantes natives,
      gestion de l'eau, biodiversité — sans renoncer au plaisir d'un dessin clair.
    </p>
  </section>

  <section class="r-expertises container" data-reveal>
    <header class="r-expertises__head">
      <p class="r-expertises__kicker">Expertises</p>
      <h2>Quatre manières d'accompagner un projet.</h2>
    </header>
    <div class="r-expertises__grid">
      <article class="r-expertises__card" data-reveal data-reveal-delay="1">
        <h3>Conception</h3>
        <p>Du diagnostic à l'esquisse, jusqu'au plan d'exécution.</p>
        <a href="/services" class="r-link">En savoir plus →</a>
      </article>
      <article class="r-expertises__card" data-reveal data-reveal-delay="2">
        <h3>Aménagement</h3>
        <p>Suivi de chantier ou maîtrise d'œuvre complète, choix des entreprises et des végétaux.</p>
        <a href="/services" class="r-link">En savoir plus →</a>
      </article>
      <article class="r-expertises__card" data-reveal data-reveal-delay="3">
        <h3>Suivi & saisons</h3>
        <p>Quatre passages annuels pour ajuster la dynamique du jardin sur 3 à 5 ans.</p>
        <a href="/services" class="r-link">En savoir plus →</a>
      </article>
    </div>
  </section>

  <section class="r-featured" data-reveal>
    <header class="r-featured__head container">
      <p class="r-featured__kicker">Sélection</p>
      <h2>Réalisations récentes.</h2>
      <a class="r-featured__all r-link" href="/realisations">Voir toutes les réalisations →</a>
    </header>
    <div class="r-featured__grid container">
      {featured.map((item, i) => (
        <div class:list={["r-featured__cell", `is-${i}`]} data-reveal data-reveal-delay={String((i % 4) + 1)}>
          <RealisationCard
            name={item.name}
            location={item.location}
            year={item.year}
            type={item.type}
            cover={item.cover}
            excerpt={item.excerpt}
            size={i === 0 ? "wide" : "default"}
          />
        </div>
      ))}
    </div>
  </section>

  <section class="r-about-preview container" data-reveal>
    <div class="r-about-preview__media">
      <Image
        src={camillePortrait}
        alt="Camille Marquet, fondatrice de Studio Racine"
        loading="lazy"
        widths={[400, 800]}
        sizes="(max-width: 900px) 100vw, 50vw"
      />
    </div>
    <div class="r-about-preview__body">
      <p class="r-about-preview__kicker">À propos</p>
      <h2>Studio Racine, c'est Camille Marquet.</h2>
      <p>
        Paysagiste-conceptrice diplômée de l'ENSP Versailles, huit ans en grand bureau
        parisien, et depuis 2022 un studio à Lyon avec un nombre choisi de projets par an.
      </p>
      <a class="r-about-preview__link r-link" href="/approche">Lire l'approche</a>
    </div>
  </section>

  <section class="r-cta" data-reveal>
    <p>Un projet de jardin, une cour, un toit ?</p>
    <a class="r-cta__link" href="/contact">Prenons rendez-vous</a>
  </section>
</BaseLayout>

<style>
  .container {
    max-width: var(--container-max);
    margin: 0 auto;
    padding-inline: var(--content-pad);
  }

  /* Manifesto: asymmetric, indented from left */
  .r-manifesto {
    max-width: var(--container-max);
    margin: 0 auto;
    padding: var(--space-24) var(--content-pad);
    display: grid;
    grid-template-columns: 1fr;
    gap: var(--space-3);
  }
  @media (min-width: 900px) {
    .r-manifesto {
      grid-template-columns: 2fr 9fr 1fr;
      align-items: start;
    }
  }
  .r-manifesto__index {
    font-family: var(--font-serif);
    font-style: italic;
    font-size: var(--fs-h2);
    color: var(--color-terracotta);
    margin: 0;
  }
  .r-manifesto__text {
    font-family: var(--font-serif);
    font-style: italic;
    font-size: clamp(1.5rem, 1rem + 1.6vw, 2.25rem);
    line-height: 1.4;
    text-wrap: balance;
    margin: 0;
    max-width: 30ch;
  }
  .r-manifesto__drop {
    font-style: normal;
    font-weight: 600;
    color: var(--color-forest);
    font-size: 1.4em;
    line-height: 0.8;
    float: left;
    margin: 0.1em 0.08em -0.05em 0;
  }

  /* Expertises */
  .r-expertises {
    padding-block: var(--space-16);
  }
  .r-expertises__kicker,
  .r-featured__kicker,
  .r-about-preview__kicker {
    font-size: var(--fs-caption);
    text-transform: uppercase;
    letter-spacing: 0.18em;
    color: var(--color-terracotta);
    margin-bottom: var(--space-2);
  }
  .r-expertises__head { margin-bottom: var(--space-8); max-width: 26ch; }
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

  /* Featured: asymmetric */
  .r-featured { padding-block: var(--space-16); }
  .r-featured__head {
    display: grid;
    gap: var(--space-2);
    margin-bottom: var(--space-8);
  }
  .r-featured__all { color: var(--color-terracotta); justify-self: start; }
  .r-featured__grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: var(--space-8) var(--space-6);
  }
  @media (min-width: 900px) {
    .r-featured__grid {
      grid-template-columns: repeat(12, 1fr);
    }
    .r-featured__cell.is-0 { grid-column: 1 / 13; }
    .r-featured__cell.is-1 { grid-column: 1 / 8; }
    .r-featured__cell.is-2 { grid-column: 8 / 13; margin-top: var(--space-12); }
    .r-featured__cell.is-3 { grid-column: 4 / 11; }
  }

  /* About preview: portrait bleeds */
  .r-about-preview {
    display: grid;
    gap: var(--space-6);
    align-items: center;
    padding-block: var(--space-16);
  }
  @media (min-width: 900px) {
    .r-about-preview {
      grid-template-columns: 6fr 6fr;
      gap: var(--space-12);
    }
    .r-about-preview__media {
      margin-left: calc(var(--content-pad) * -1);
    }
  }
  .r-about-preview__media img {
    width: 100%;
    aspect-ratio: 4 / 5;
    object-fit: cover;
    border-radius: var(--radius-sm);
  }
  .r-about-preview__body { display: grid; gap: var(--space-3); align-content: center; }
  .r-about-preview__link {
    color: var(--color-terracotta);
    align-self: start;
    margin-top: var(--space-2);
  }

  /* CTA */
  .r-cta {
    text-align: center;
    padding: var(--space-16) var(--content-pad);
    background: var(--color-moss-pale);
  }
  .r-cta p {
    font-family: var(--font-serif);
    font-style: italic;
    font-size: var(--fs-h2);
    margin-bottom: var(--space-4);
  }
  .r-cta__link {
    display: inline-block;
    padding: 0.95rem 2rem;
    background: var(--color-forest);
    color: var(--color-cream);
    border-radius: var(--radius-sm);
    font-size: var(--fs-caption);
    text-transform: uppercase;
    letter-spacing: 0.16em;
    transition: background var(--transition-fast), transform var(--transition-fast);
  }
  .r-cta__link:hover {
    background: var(--color-charcoal);
    color: var(--color-cream);
    transform: translateY(-2px);
  }
</style>
```

Key visual changes:
- Manifesto: 3-column grid (`2fr 9fr 1fr`) with terracotta italic "01" index in left margin, drop cap "N" via `.r-manifesto__drop`, narrow measure
- Featured: 12-col grid with explicit cell placements creating zigzag rhythm (wide-12, 7+5, 4-shifted center)
- About preview: image bleeds left of container via negative margin
- CTA: bigger button with translateY hover
- Every section has `data-reveal`

- [ ] **Step 6.2: Build verify**

```bash
cd /Users/alexandreviale/Documents/dev/websites-ei
export PATH="/opt/homebrew/opt/node@22/bin:$PATH"
pnpm --filter studio-racine build > /tmp/sr-polish-task6.log 2>&1
echo "Exit: $?"
tail -5 /tmp/sr-polish-task6.log
```

Expected: exit 0, 6 pages built.

- [ ] **Step 6.3: Commit**

```bash
git add sites/studio-racine.fr/src/pages/index.astro
git commit -m "polish(studio-racine): asymmetric Accueil layout with reveals"
```

---

## Task 7: Magazine-style Réalisations grid

**Files:**
- Modify: `sites/studio-racine.fr/src/pages/realisations.astro`

Replace the auto-fit grid with an explicit 12-col magazine layout. Different cell sizes/positions per index. Add a decorative numbered separator between groups of cards. Reveal each card with stagger.

- [ ] **Step 7.1: Replace `realisations.astro` content**

Open `sites/studio-racine.fr/src/pages/realisations.astro`. Replace the entire file with:

```astro
---
import { getCollection } from "astro:content";
import BaseLayout from "../layouts/BaseLayout.astro";
import Hero from "../components/Hero.astro";
import RealisationCard from "../components/RealisationCard.astro";
import VerticalText from "../components/VerticalText.astro";
import heroRealisations from "../assets/images/hero-realisations.jpg";

const items = (await getCollection("realisations"))
  .map((entry) => entry.data)
  .sort((a, b) => a.order - b.order);
---
<BaseLayout
  title="Réalisations — Studio Racine"
  description="Sélection de jardins, cours et parcs conçus par Studio Racine en région lyonnaise."
>
  <Hero
    image={heroRealisations}
    alt="Vue panoramique d'un jardin conçu par Studio Racine"
    kicker="Sélection 2022 — 2024"
    title="Huit lieux, huit conversations avec le végétal."
    height="lg"
  />

  <section class="r-realisations has-vertical">
    <VerticalText text="Sélection — 2022 / 2024" side="left" />

    <div class="r-realisations__intro container" data-reveal>
      <p class="r-realisations__index">02</p>
      <p>
        Chaque projet commence par une lecture du lieu. Ces réalisations partagent une
        même attention aux contraintes vivantes — sol, exposition, biodiversité, usages —
        et la conviction qu'un jardin n'est jamais figé.
      </p>
    </div>

    <div class="r-realisations__grid container">
      {items.map((item, i) => (
        <div
          class:list={["r-realisations__cell", `is-${i}`]}
          data-reveal
          data-reveal-delay={String(((i % 4) + 1))}
        >
          <RealisationCard
            name={item.name}
            location={item.location}
            year={item.year}
            type={item.type}
            cover={item.cover}
            excerpt={item.excerpt}
            size={i === 0 || i === 4 ? "wide" : "default"}
          />
        </div>
      ))}
    </div>

    <aside class="r-realisations__quote container" data-reveal>
      <p>« Le travail de Camille a une rigueur tranquille : rien n'est forcé, tout tient. »</p>
      <footer>— Marc B., propriétaire du Jardin de la Bastide</footer>
    </aside>

    <p class="r-realisations__cta container" data-reveal>
      Un projet en tête ? <a href="/contact" class="r-link">Parlons-en</a>.
    </p>
  </section>
</BaseLayout>

<style>
  .container {
    max-width: var(--container-max);
    margin-inline: auto;
    padding-inline: var(--content-pad);
  }
  .r-realisations { position: relative; padding-block: var(--space-16); }
  .has-vertical { position: relative; }

  .r-realisations__intro {
    display: grid;
    grid-template-columns: 1fr;
    gap: var(--space-3);
    margin-bottom: var(--space-12);
    font-size: var(--fs-body-lg);
  }
  @media (min-width: 900px) {
    .r-realisations__intro {
      grid-template-columns: 2fr 9fr 1fr;
      align-items: start;
    }
    .r-realisations__intro p:nth-child(2) { max-width: 50ch; }
  }
  .r-realisations__index {
    font-family: var(--font-serif);
    font-style: italic;
    font-size: var(--fs-h2);
    color: var(--color-terracotta);
    margin: 0;
  }

  /* Magazine grid */
  .r-realisations__grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: var(--space-8) var(--space-6);
  }
  @media (min-width: 900px) {
    .r-realisations__grid {
      grid-template-columns: repeat(12, 1fr);
      gap: var(--space-10) var(--space-6);
    }
    /* Magazine layout — 8 cells, varied placement */
    .r-realisations__cell.is-0 { grid-column: 1 / 13; }                 /* hero wide */
    .r-realisations__cell.is-1 { grid-column: 1 / 7; margin-top: var(--space-4); }
    .r-realisations__cell.is-2 { grid-column: 8 / 13; margin-top: var(--space-12); }
    .r-realisations__cell.is-3 { grid-column: 3 / 9; }
    .r-realisations__cell.is-4 { grid-column: 1 / 13; margin-top: var(--space-8); }  /* second wide */
    .r-realisations__cell.is-5 { grid-column: 1 / 6; margin-top: var(--space-4); }
    .r-realisations__cell.is-6 { grid-column: 7 / 13; }
    .r-realisations__cell.is-7 { grid-column: 4 / 11; margin-top: var(--space-6); }
  }

  .r-realisations__quote {
    margin: var(--space-16) auto;
    padding: var(--space-8);
    background: var(--color-moss-pale);
    border-left: 3px solid var(--color-forest);
    font-family: var(--font-serif);
    font-style: italic;
    font-size: var(--fs-h3);
    max-width: var(--container-narrow);
  }
  .r-realisations__quote footer {
    margin-top: var(--space-2);
    font-family: var(--font-sans);
    font-style: normal;
    font-size: var(--fs-caption);
    text-transform: uppercase;
    letter-spacing: 0.12em;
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
  }
</style>
```

The magazine grid uses explicit `grid-column` ranges and varying `margin-top` to create a zigzag rhythm. With 8 entries:
- 0: full-width hero
- 1: left half
- 2: right half (offset down)
- 3: centered narrow
- 4: full-width second hero
- 5: left narrow
- 6: right wider
- 7: centered wider (offset down)

Mobile collapses to single column.

- [ ] **Step 7.2: Build verify**

```bash
cd /Users/alexandreviale/Documents/dev/websites-ei
export PATH="/opt/homebrew/opt/node@22/bin:$PATH"
pnpm --filter studio-racine build > /tmp/sr-polish-task7.log 2>&1
echo "Exit: $?"
tail -5 /tmp/sr-polish-task7.log
```

Expected: exit 0, 6 pages built.

- [ ] **Step 7.3: Commit**

```bash
git add sites/studio-racine.fr/src/pages/realisations.astro
git commit -m "polish(studio-racine): magazine-style Réalisations grid"
```

---

## Task 8: Final build, dev verify, push

- [ ] **Step 8.1: Clean rebuild**

```bash
cd /Users/alexandreviale/Documents/dev/websites-ei
export PATH="/opt/homebrew/opt/node@22/bin:$PATH"
pnpm --filter studio-racine build > /tmp/sr-polish-final.log 2>&1
echo "Exit: $?"
tail -8 /tmp/sr-polish-final.log
```

Expected: exit 0, 6 pages built.

- [ ] **Step 8.2: Boot preview server and curl every page**

```bash
cd /Users/alexandreviale/Documents/dev/websites-ei
export PATH="/opt/homebrew/opt/node@22/bin:$PATH"
pnpm --filter studio-racine preview > /tmp/sr-polish-preview.log 2>&1 &
PID=$!
sleep 4
PORT=$(grep -oE "localhost:[0-9]+" /tmp/sr-polish-preview.log | head -1 | cut -d: -f2)
echo "Port: $PORT"
for path in "/" "/approche" "/realisations" "/services" "/contact" "/this-doesnt-exist"; do
  code=$(curl -s -o /dev/null -w "%{http_code}" "http://localhost:${PORT}${path}")
  echo "${path} -> ${code}"
done
kill $PID 2>/dev/null
wait $PID 2>/dev/null
```

Expected: 5 pages return 200, the unknown route returns 404 (404.astro served).

- [ ] **Step 8.3: Verify clean working tree**

```bash
cd /Users/alexandreviale/Documents/dev/websites-ei
git status
```

Expected: clean.

- [ ] **Step 8.4: Push**

```bash
cd /Users/alexandreviale/Documents/dev/websites-ei
git push origin main 2>&1 | tail -3
```

Expected: fast-forward push, `<old>..<new>  main -> main`.

---

## Final verification checklist

- [ ] `pnpm --filter studio-racine build` exits 0, 6 pages built
- [ ] Hero on every page fills 100dvh on `lg`, ~88dvh on `md`, ~70dvh on `sm` (with min-heights as fallback)
- [ ] Hero typography uses `--fs-hero` (44-112px clamp); kicker has terracotta line accent
- [ ] Header is transparent with cream text over heroes; turns cream-bg / forest-text after 24px scroll
- [ ] Logo shrinks slightly when scrolled
- [ ] Nav links and `.r-link` elements have animated underlines (scaleX from left on hover)
- [ ] All major sections fade-up on scroll (data-reveal); reduced-motion users see them appear instantly
- [ ] PullQuote is full-width with large terracotta `«`, big italic serif
- [ ] Approche has vertical "Studio Racine — Lyon" label in left margin (≥1100px)
- [ ] Accueil manifesto is offset with terracotta "01" index and drop cap
- [ ] Featured grid on Accueil is asymmetric (12-col explicit placement)
- [ ] About preview portrait bleeds left of the container
- [ ] Réalisations grid is magazine-style with explicit cell placements and varied margins
- [ ] All commits push cleanly to origin/main

---

## Rollback notes

Each task ends in a clean commit. If a task introduces a regression:

- **Task 1 (Hero):** if heroes look wrong, `git revert <task1-sha>` reverts both Hero.astro and the new --fs-hero token
- **Task 2 (Nav):** if nav becomes hard to read on a specific page, revert the Header commit; the underline helper is independent and harmless to leave
- **Task 3 (Reveals):** if reveals misfire, the inline script in BaseLayout can be removed without breaking anything else
- **Tasks 4–7:** each touches one file; revert independently
- **Task 8:** if push fails (non-fast-forward), STOP and report — do not force-push

The eureka-clim site is never touched by this plan.
