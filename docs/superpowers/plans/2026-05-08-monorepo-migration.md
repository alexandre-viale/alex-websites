# Monorepo Migration Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Convert `websites-ei/` into a pnpm-workspace monorepo containing `eureka-clim.fr` (with its git history preserved) and ready to host additional sites.

**Architecture:** The directory `/Users/alexandreviale/Documents/dev/websites-ei/` becomes a single git repo. The existing `eureka-clim.fr/` clone is imported as a subtree under `sites/eureka-clim.fr/` (preserving its history). A backup folder `eureka-clim.fr.local-backup/` holds two pieces of unpushed local work (`eureka-brief.md` + 2 lines in `components.css`) that must be recovered before deletion. pnpm replaces npm at the workspace level; the per-site `package-lock.json` is removed in favor of a root `pnpm-lock.yaml`.

**Tech Stack:** pnpm 10+ (workspaces), git (subtree), Astro 6 (existing site), Node ≥22.12.0, GitHub (`AnvilStudioFrance/websites-ei` to create).

**Pre-flight environment expectations:**
- Working directory: `/Users/alexandreviale/Documents/dev/websites-ei/`
- Two folders exist at this path: `eureka-clim.fr/` (fresh clone, has `.git`) and `eureka-clim.fr.local-backup/` (no `.git`, has `eureka-brief.md` + modified `components.css`).
- `docs/superpowers/specs/2026-05-08-monorepo-migration-design.md` and `docs/superpowers/plans/2026-05-08-monorepo-migration.md` already exist and must be preserved through the migration.
- `node -v` ≥ v22.12.0; `pnpm -v` ≥ 10 (install with `npm i -g pnpm` if missing).
- SSH access to `git@github.com:AnvilStudioFrance/*` is configured (the prior clone succeeded, so this is already true).

---

## File structure

**Files created at the monorepo root:**
- `/Users/alexandreviale/Documents/dev/websites-ei/.gitignore` — workspace-wide ignores
- `/Users/alexandreviale/Documents/dev/websites-ei/package.json` — private workspace root, no runtime deps
- `/Users/alexandreviale/Documents/dev/websites-ei/pnpm-workspace.yaml` — declares `sites/*` and `packages/*`
- `/Users/alexandreviale/Documents/dev/websites-ei/README.md` — short workspace overview
- `/Users/alexandreviale/Documents/dev/websites-ei/.gitattributes` — line-ending normalization (good practice from the start)

**Files preserved (already exist):**
- `docs/superpowers/specs/2026-05-08-monorepo-migration-design.md`
- `docs/superpowers/plans/2026-05-08-monorepo-migration.md` (this file)

**Files imported via git subtree (under `sites/eureka-clim.fr/`):**
- Entire content of the existing clone at `eureka-clim.fr/`, with full git history attributed.

**Files recovered from backup:**
- `sites/eureka-clim.fr/eureka-brief.md` (only present in backup)
- 2 lines re-added to `sites/eureka-clim.fr/src/styles/components.css` (lines around 785)

**Files removed at end:**
- `eureka-clim.fr/` (the temporary source clone)
- `eureka-clim.fr.local-backup/` (after recovery)
- `sites/eureka-clim.fr/package-lock.json` (replaced by root `pnpm-lock.yaml`)

---

## Task 1: Initialize the monorepo git repository

**Files:**
- Create: `/Users/alexandreviale/Documents/dev/websites-ei/.gitignore`
- Create: `/Users/alexandreviale/Documents/dev/websites-ei/.gitattributes`

- [ ] **Step 1.1: Verify pre-flight state**

Run:
```bash
cd /Users/alexandreviale/Documents/dev/websites-ei
ls -1
node -v
pnpm -v
git rev-parse --show-toplevel 2>&1 || echo "no git repo (expected)"
```

Expected output (order may vary):
- Listing contains `docs`, `eureka-clim.fr`, `eureka-clim.fr.local-backup`.
- `node -v` returns `v22.12.0` or higher.
- `pnpm -v` returns a version ≥ `10.0.0`. If it errors, run `npm i -g pnpm` and retry.
- `git rev-parse` outputs "no git repo (expected)" — websites-ei is not yet a repo.

Stop and ask the user if any check fails.

- [ ] **Step 1.2: Initialize the git repo at the monorepo root**

Run:
```bash
cd /Users/alexandreviale/Documents/dev/websites-ei
git init -b main
```

Expected: "Initialized empty Git repository in .../websites-ei/.git/"

- [ ] **Step 1.3: Write `.gitignore`**

Create `/Users/alexandreviale/Documents/dev/websites-ei/.gitignore` with this exact content:

```gitignore
# Dependencies
node_modules/

# Build output
dist/
.astro/

# Logs
npm-debug.log*
yarn-debug.log*
yarn-error.log*
pnpm-debug.log*

# Environment
.env
.env.local
.env.production
.env.*.local

# Editor / OS
.DS_Store
.idea/
.vscode/*
!.vscode/extensions.json
!.vscode/settings.json

# Coverage / cache
coverage/
.cache/
```

- [ ] **Step 1.4: Write `.gitattributes`**

Create `/Users/alexandreviale/Documents/dev/websites-ei/.gitattributes` with:

```gitattributes
* text=auto eol=lf
*.png binary
*.jpg binary
*.jpeg binary
*.gif binary
*.webp binary
*.ico binary
*.pdf binary
*.woff binary
*.woff2 binary
```

- [ ] **Step 1.5: Stage and verify**

Run:
```bash
cd /Users/alexandreviale/Documents/dev/websites-ei
git add .gitignore .gitattributes
git status --short
```

Expected: two lines, both prefixed `A  ` (added):
```
A  .gitattributes
A  .gitignore
```

---

## Task 2: Create the workspace root files

**Files:**
- Create: `/Users/alexandreviale/Documents/dev/websites-ei/package.json`
- Create: `/Users/alexandreviale/Documents/dev/websites-ei/pnpm-workspace.yaml`
- Create: `/Users/alexandreviale/Documents/dev/websites-ei/README.md`

- [ ] **Step 2.1: Write the root `package.json`**

Create `/Users/alexandreviale/Documents/dev/websites-ei/package.json` with this exact content:

```json
{
  "name": "websites-ei",
  "version": "0.0.0",
  "private": true,
  "description": "Anvil Studio websites monorepo",
  "engines": {
    "node": ">=22.12.0"
  },
  "scripts": {
    "dev": "pnpm --filter eureka-clim dev",
    "build": "pnpm -r build"
  },
  "packageManager": "pnpm@10.0.0"
}
```

Notes:
- No runtime dependencies at root — each site owns its own.
- `dev` script defaults to eureka-clim.fr today; will be revisited when a 2nd site arrives.
- `build` runs `build` in every workspace recursively.
- Pin `packageManager` so future contributors use the same pnpm version (Corepack-friendly).

- [ ] **Step 2.2: Write `pnpm-workspace.yaml`**

Create `/Users/alexandreviale/Documents/dev/websites-ei/pnpm-workspace.yaml`:

```yaml
packages:
  - "sites/*"
  - "packages/*"
```

- [ ] **Step 2.3: Write `README.md`**

Create `/Users/alexandreviale/Documents/dev/websites-ei/README.md`:

````markdown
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
````

- [ ] **Step 2.4: Stage all root files**

Run:
```bash
cd /Users/alexandreviale/Documents/dev/websites-ei
git add package.json pnpm-workspace.yaml README.md
git status --short
```

Expected (5 lines):
```
A  .gitattributes
A  .gitignore
A  README.md
A  package.json
A  pnpm-workspace.yaml
```

- [ ] **Step 2.5: Stage existing docs**

Run:
```bash
cd /Users/alexandreviale/Documents/dev/websites-ei
git add docs/
git status --short
```

Expected: 7 lines including `A  docs/superpowers/specs/2026-05-08-monorepo-migration-design.md` and `A  docs/superpowers/plans/2026-05-08-monorepo-migration.md`.

- [ ] **Step 2.6: Initial commit**

Run:
```bash
cd /Users/alexandreviale/Documents/dev/websites-ei
git commit -m "chore: initial monorepo scaffold (pnpm workspaces)"
```

Expected: commit success line, e.g. `[main (root-commit) abcdef1] chore: initial monorepo scaffold (pnpm workspaces)`. `git log --oneline` must show exactly one commit.

---

## Task 3: Import eureka-clim.fr as a subtree (history preserved)

**Files:**
- Create: entire `/Users/alexandreviale/Documents/dev/websites-ei/sites/eureka-clim.fr/` tree
- Modify: git history (subtree merge commit added)

- [ ] **Step 3.1: Add the local clone as a temporary remote**

Run:
```bash
cd /Users/alexandreviale/Documents/dev/websites-ei
git remote add eureka-source ./eureka-clim.fr
git fetch eureka-source
```

Expected:
- `git remote -v` shows `eureka-source	./eureka-clim.fr (fetch)` and `(push)`.
- `git fetch` lists at least the `main` branch ref (e.g. ` * [new branch]      main       -> eureka-source/main`).

- [ ] **Step 3.2: Subtree-add the eureka-clim history under `sites/eureka-clim.fr/`**

Run:
```bash
cd /Users/alexandreviale/Documents/dev/websites-ei
git subtree add --prefix=sites/eureka-clim.fr eureka-source main
```

Expected: a merge commit message like `Add 'sites/eureka-clim.fr/' from commit '<hash>'` and the working tree now contains `sites/eureka-clim.fr/` with all the files from the clone.

- [ ] **Step 3.3: Verify the import**

Run:
```bash
cd /Users/alexandreviale/Documents/dev/websites-ei
ls sites/eureka-clim.fr/ | head -20
git log --oneline -- sites/eureka-clim.fr/ | head -10
git log --oneline | head -5
```

Expected:
- The directory listing includes `package.json`, `astro.config.mjs`, `src`, `design-system`, `public`, `README.md`, `CDC.md`, `tsconfig.json`, `package-lock.json`, `.gitignore`.
- `git log --oneline -- sites/eureka-clim.fr/` shows the eureka-clim commits (e.g. `10b7846 Cleanup CSS partner-logo inutilisé`, `3b14376 Retire le logo FSI…`, etc.) — at least 5 historical commits visible.
- `git log --oneline` (overall) shows the new subtree merge commit and the initial scaffold commit at the top.

- [ ] **Step 3.4: Remove the temporary remote**

Run:
```bash
cd /Users/alexandreviale/Documents/dev/websites-ei
git remote remove eureka-source
git remote -v
```

Expected: `git remote -v` outputs nothing (no remotes left). The remote `origin` will be added later in Task 8.

---

## Task 4: Recover unpushed local work from the backup

**Files:**
- Create: `/Users/alexandreviale/Documents/dev/websites-ei/sites/eureka-clim.fr/eureka-brief.md` (copied from backup)
- Modify: `/Users/alexandreviale/Documents/dev/websites-ei/sites/eureka-clim.fr/src/styles/components.css` (re-add 2 lines)

- [ ] **Step 4.1: Confirm what we're recovering**

Run:
```bash
cd /Users/alexandreviale/Documents/dev/websites-ei
diff -rq eureka-clim.fr.local-backup sites/eureka-clim.fr 2>&1 \
  | grep -v node_modules | grep -v "/.git" | grep -v ".DS_Store"
```

Expected exactly these lines (order may vary):
```
Only in eureka-clim.fr.local-backup: eureka-brief.md
Files eureka-clim.fr.local-backup/src/styles/components.css and sites/eureka-clim.fr/src/styles/components.css differ
```

If anything else appears, STOP and report to the user — there is more local-only work than expected.

- [ ] **Step 4.2: Copy `eureka-brief.md`**

Run:
```bash
cd /Users/alexandreviale/Documents/dev/websites-ei
cp eureka-clim.fr.local-backup/eureka-brief.md sites/eureka-clim.fr/eureka-brief.md
```

Verify:
```bash
ls -la sites/eureka-clim.fr/eureka-brief.md
wc -l sites/eureka-clim.fr/eureka-brief.md
```

Expected: file exists, 71 lines.

- [ ] **Step 4.3: Inspect the components.css diff**

Run:
```bash
cd /Users/alexandreviale/Documents/dev/websites-ei
diff eureka-clim.fr.local-backup/src/styles/components.css sites/eureka-clim.fr/src/styles/components.css
```

Expected exactly:
```
785,786d784
<   max-inline-size: none;
<   width: 100%;
```

(2 lines exist in the backup that are absent from the cloned/remote version.)

If the diff differs from this, STOP and ask the user how to merge.

- [ ] **Step 4.4: Apply the missing 2 lines**

Read `sites/eureka-clim.fr/src/styles/components.css` around line 784 to find the surrounding selector. Then use the Edit tool (not sed) to insert the two missing lines exactly after line 784, preserving indentation.

Verify after editing:
```bash
cd /Users/alexandreviale/Documents/dev/websites-ei
diff eureka-clim.fr.local-backup/src/styles/components.css sites/eureka-clim.fr/src/styles/components.css
```

Expected: no output (files are now identical).

- [ ] **Step 4.5: Stage and commit recovered files**

Run:
```bash
cd /Users/alexandreviale/Documents/dev/websites-ei
git add sites/eureka-clim.fr/eureka-brief.md sites/eureka-clim.fr/src/styles/components.css
git status --short
```

Expected:
```
A  sites/eureka-clim.fr/eureka-brief.md
M  sites/eureka-clim.fr/src/styles/components.css
```

Commit:
```bash
git commit -m "chore: recover unpushed local work (brief + 2-line CSS fix)"
```

---

## Task 5: Switch eureka-clim from npm to pnpm

**Files:**
- Delete: `/Users/alexandreviale/Documents/dev/websites-ei/sites/eureka-clim.fr/package-lock.json`
- Create: `/Users/alexandreviale/Documents/dev/websites-ei/pnpm-lock.yaml`

- [ ] **Step 5.1: Remove the old npm lockfile**

Run:
```bash
cd /Users/alexandreviale/Documents/dev/websites-ei
git rm sites/eureka-clim.fr/package-lock.json
```

Expected: `rm 'sites/eureka-clim.fr/package-lock.json'`. The file is no longer staged for tracking.

- [ ] **Step 5.2: Run pnpm install at the workspace root**

Run:
```bash
cd /Users/alexandreviale/Documents/dev/websites-ei
pnpm install
```

Expected:
- pnpm reports a workspace with 2 projects (`websites-ei`, `eureka-clim`).
- It downloads/links dependencies into `node_modules/` (centralized at root via pnpm's hoisting).
- A new `pnpm-lock.yaml` appears at the workspace root.
- Final line is `Done in <time>`.

If pnpm warns about engine mismatches, stop and report to the user.

- [ ] **Step 5.3: Verify the install**

Run:
```bash
cd /Users/alexandreviale/Documents/dev/websites-ei
ls -la pnpm-lock.yaml node_modules sites/eureka-clim.fr/node_modules 2>&1
```

Expected:
- `pnpm-lock.yaml` exists at root.
- `node_modules/` exists at root.
- `sites/eureka-clim.fr/node_modules` is a directory or a symlink — both are valid pnpm layouts.

- [ ] **Step 5.4: Stage and commit the pnpm switch**

Run:
```bash
cd /Users/alexandreviale/Documents/dev/websites-ei
git add pnpm-lock.yaml
git status --short
```

Expected:
```
A  pnpm-lock.yaml
D  sites/eureka-clim.fr/package-lock.json
```

Commit:
```bash
git commit -m "chore: switch to pnpm workspace, drop per-site package-lock.json"
```

---

## Task 6: Verify the site builds and runs

- [ ] **Step 6.1: Build eureka-clim.fr**

Run:
```bash
cd /Users/alexandreviale/Documents/dev/websites-ei
pnpm --filter eureka-clim build
```

Expected:
- Astro produces a `dist/` folder under `sites/eureka-clim.fr/dist/`.
- The build completes with `Complete!` or equivalent success message.
- No TypeScript or build errors.

If the build fails, STOP — fix the issue before continuing. Do not paper over with `|| true` or skipped flags.

- [ ] **Step 6.2: Start the dev server**

Run (in foreground; you'll Ctrl+C when done):
```bash
cd /Users/alexandreviale/Documents/dev/websites-ei
pnpm --filter eureka-clim dev
```

Expected:
- Astro logs `Local   http://localhost:4321/` (port may vary).
- No errors in the output.

Manually open the URL in a browser, confirm the homepage renders. Once confirmed, return to the terminal and Ctrl+C.

- [ ] **Step 6.3: Confirm `dist/` is git-ignored**

Run:
```bash
cd /Users/alexandreviale/Documents/dev/websites-ei
git status --short
```

Expected: empty output (no untracked files). If `sites/eureka-clim.fr/dist/` appears, the root `.gitignore` is missing the `dist/` rule — fix Task 1 before proceeding.

---

## Task 7: Clean up temporary directories

**Files:**
- Delete: `/Users/alexandreviale/Documents/dev/websites-ei/eureka-clim.fr/` (source clone)
- Delete: `/Users/alexandreviale/Documents/dev/websites-ei/eureka-clim.fr.local-backup/` (backup)

- [ ] **Step 7.1: Final pre-deletion safety check**

Run:
```bash
cd /Users/alexandreviale/Documents/dev/websites-ei
diff -rq eureka-clim.fr.local-backup sites/eureka-clim.fr 2>&1 \
  | grep -v node_modules | grep -v "/.git" | grep -v ".DS_Store" \
  | grep -v "package-lock.json"
```

Expected: no output (every meaningful file in the backup is now mirrored in the monorepo). If anything appears (other than `package-lock.json` which we intentionally dropped), STOP and ask the user.

- [ ] **Step 7.2: Delete the temporary clone and backup**

Run:
```bash
cd /Users/alexandreviale/Documents/dev/websites-ei
rm -rf eureka-clim.fr eureka-clim.fr.local-backup
ls -1
```

Expected listing (no longer includes the two deleted folders):
```
README.md
docs
node_modules
package.json
pnpm-lock.yaml
pnpm-workspace.yaml
sites
```
(Plus possibly `.DS_Store` which is git-ignored.)

- [ ] **Step 7.3: Confirm git status remains clean**

Run:
```bash
cd /Users/alexandreviale/Documents/dev/websites-ei
git status
```

Expected: `nothing to commit, working tree clean` (the deleted folders were never tracked, so git doesn't care).

---

## Task 8: Push to the new GitHub repo

This task involves user-coordinated steps (creating the GitHub repo). Each step is explicit so the engineer knows exactly when to ask the user.

- [ ] **Step 8.1: Ask the user to create the GitHub repo**

Tell the user:
> "Please create a new **empty** GitHub repo named `websites-ei` under the `AnvilStudioFrance` org (no README, no .gitignore, no license — empty). Once done, confirm so I can add the remote and push. Or, if you have `gh` CLI authenticated, I can run `gh repo create AnvilStudioFrance/websites-ei --private --source . --remote origin` for you — let me know."

Wait for confirmation before proceeding.

- [ ] **Step 8.2: Add the new remote and push**

Once the repo exists, run:
```bash
cd /Users/alexandreviale/Documents/dev/websites-ei
git remote add origin git@github.com:AnvilStudioFrance/websites-ei.git
git push -u origin main
```

Expected: push succeeds, branch is set to track `origin/main`. `git remote -v` shows only the new origin.

- [ ] **Step 8.3: Notify the user about the old repo and Vercel**

Tell the user:
> "Push complete. Two follow-ups on your side:
> 1. **Archive `AnvilStudioFrance/eureka-clim`** on GitHub (Settings → Danger Zone → Archive). Do NOT delete — archiving is reversible and preserves URLs. Before archiving, double-check that no external service (Vercel, badges, READMEs elsewhere) still depends on it.
> 2. **Reconfigure Vercel** for eureka-clim.fr to point at the new repo: Project Settings → Git → connect to `AnvilStudioFrance/websites-ei`, and set **Root Directory** to `sites/eureka-clim.fr/`. Trigger a redeploy and verify the production site still works."

---

## Final verification checklist

- [ ] `git log --oneline` shows: scaffold commit → subtree merge → recovery commit → pnpm switch (4 commits, plus the historic eureka-clim commits visible via `git log -- sites/eureka-clim.fr/`).
- [ ] `git log -- sites/eureka-clim.fr/` includes commits `10b7846`, `3b14376`, `946fed6`, `ad7fa1b`, `aa7338a` (or however many were originally in eureka-clim).
- [ ] `pnpm install` from a clean clone (after deleting `node_modules` and re-running) completes without errors.
- [ ] `pnpm --filter eureka-clim dev` starts the dev server.
- [ ] `pnpm --filter eureka-clim build` produces `sites/eureka-clim.fr/dist/`.
- [ ] `git status` is clean.
- [ ] `eureka-clim.fr/` and `eureka-clim.fr.local-backup/` no longer exist at the workspace root.
- [ ] Pushed to `git@github.com:AnvilStudioFrance/websites-ei.git`.

---

## Rollback notes

Each task ends in a clean git state. If any task fails:

- **Tasks 1–2:** Run `rm -rf .git .gitignore .gitattributes package.json pnpm-workspace.yaml README.md` to revert to pre-monorepo state.
- **Task 3 (subtree fails):** Run `git reset --hard HEAD` (back to scaffold commit) and `git remote remove eureka-source`. The original clone at `eureka-clim.fr/` is untouched.
- **Tasks 4–5:** Use `git reset --hard HEAD~1` to drop the most recent commit; the prior task's state is restored.
- **Task 7 (deletion):** This is destructive. The pre-flight diff in Step 7.1 is your safety net — it verifies nothing was lost before deletion. The backup folder cannot be recovered after `rm -rf` unless via Time Machine.
- **Task 8:** A failed push doesn't mutate local state. Fix the remote and retry.

The original `eureka-clim.fr` GitHub repo is never modified by this plan; archive it manually only after confirming the new monorepo is healthy.
