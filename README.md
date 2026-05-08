# websites-ei

Anvil Studio websites monorepo.

## Structure

```
sites/        # one folder per website
  eureka-clim.fr/
packages/     # shared code (created on demand)
docs/         # specs, plans, internal docs
```

## Prerequisites

- Node ≥ 22.12.0
- pnpm ≥ 10 (`npm i -g pnpm` or via Corepack)

## Common commands

```bash
pnpm install                          # install all dependencies
pnpm --filter eureka-clim dev         # dev server for eureka-clim.fr
pnpm --filter eureka-clim build       # build a single site
pnpm -r build                         # build everything
```

## Adding a new site

1. `mkdir sites/<domain>`
2. Scaffold inside (e.g. `pnpm create astro@latest`)
3. Make sure the `name` field in its `package.json` is unique
4. `pnpm install` from the root re-links workspaces
