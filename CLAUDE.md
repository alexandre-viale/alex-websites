# CLAUDE.md

Guidance for Claude Code when working in this monorepo.

## What this repo is

`websites-ei` is a **pnpm-workspaces monorepo** (Anvil Studio sites). Each website lives under `sites/<domain>/` and is **visually independent** but shares technical infrastructure (Node version, pnpm setup, future shared utilities). Pushed to `git@github.com:AnvilStudioFrance/alex-websites.git`.

```
sites/                # one folder per site, each its own package.json
packages/             # shared code (currently empty — created on demand)
docs/superpowers/     # specs and implementation plans
```

## Conventions

- **One workspace per site.** Each site has a unique `name` in its `package.json` (used for `pnpm --filter <name>`).
- **No premature mutualization.** Do not extract code into `packages/` until the same code is duplicated across at least 2 sites. Three similar lines is better than a premature abstraction. This is an explicit project-level decision.
- **Visual choices stay site-local.** Do not propose a shared design system, theme, or component library across sites unless the user explicitly asks. Sites have different brands.
- **Astro is the current stack** for `eureka-clim.fr`. Future sites may use different stacks — don't assume Astro everywhere.
- **The root `package.json` has no runtime dependencies.** Add deps to the relevant site's `package.json`, never to the root.

## Common commands (run from root)

```bash
pnpm install                          # link all workspaces
pnpm --filter <site-name> dev         # dev server for one site
pnpm --filter <site-name> build       # build one site
pnpm -r build                         # build all sites
```

Use the `name` field from the target site's `package.json` for `--filter`, not the directory name (they may differ).

## Adding a new site

1. `mkdir sites/<domain>` (the directory name should be the production domain)
2. Scaffold inside (e.g. `pnpm create astro@latest`)
3. Set a unique `name` in its `package.json`
4. Run `pnpm install` from the root to link it into the workspace

## Prerequisites and gotchas

- **Node ≥ 22.12.0** (`engines.node`). Older versions will warn or fail under pnpm.
- **pnpm ≥ 10.** pnpm 10 blocks postinstall scripts by default. Native packages (`sharp`, `esbuild`, etc.) must be allowlisted via `pnpm.onlyBuiltDependencies` in the root `package.json` and triggered with `pnpm rebuild`.
- **Astro + Sharp under pnpm:** if a site uses `astro:assets` for image optimization, `sharp` must be declared as an **explicit dependency of that site** (not just a transitive of `astro`), because pnpm's strict isolation prevents Astro from resolving it otherwise.

## Deployment

- Each site is deployed independently. Vercel projects must set **Root Directory = `sites/<domain>/`**.
- Do not change deployment configs without confirming with the user — production sites depend on these.
