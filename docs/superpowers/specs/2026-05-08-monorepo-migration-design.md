# Migration vers un monorepo `websites-ei`

**Date** : 2026-05-08
**Statut** : Design approuvé verbalement, en attente de relecture du spec

## Contexte et motivation

Le dossier `websites-ei/` héberge actuellement un seul site Astro (`eureka-clim.fr`) cloné depuis `git@github.com:AnvilStudioFrance/eureka-clim.git`. L'utilisateur prévoit de créer plusieurs sites supplémentaires, **visuellement indépendants** mais avec un potentiel de **mutualisation technique** (configs Astro/TS/ESLint, scripts de déploiement, utilitaires SEO, etc.).

Trois approches ont été comparées lors du brainstorming :
- **A** : un repo Git par site (statu quo). Aucune mutualisation possible côté code.
- **B** : monorepo `pnpm` workspaces. Mutualisation à la demande, indépendance visuelle préservée. ← **retenue**
- **C** : Turborepo/Nx. Overkill tant qu'on a moins de 4-5 sites.

L'option B offre le meilleur ratio bénéfices/complexité pour un horizon de 2-10 sites.

## Décisions

| # | Décision | Choix retenu |
|---|---|---|
| 1 | Gestionnaire de paquets | **pnpm** (workspaces natifs, hoisting strict, économie disque) |
| 2 | Nom du dossier des sites | **`sites/`** |
| 3 | Repo GitHub cible | Nouveau repo **`AnvilStudioFrance/websites-ei`**, ancien `eureka-clim` à archiver |
| 4 | Historique git | **Préservé** via `git subtree add` (l'historique d'`eureka-clim` est rejoué sous `sites/eureka-clim.fr/`) |
| 5 | Fichiers du backup local | Récupérer `eureka-brief.md` et la version modifiée de `src/styles/components.css`, puis supprimer le backup |
| 6 | Déploiement Vercel | Reconfiguré manuellement par l'utilisateur (Root Directory = `sites/eureka-clim.fr/`) |

## Architecture cible

```
websites-ei/                       ← nouveau repo git
├── .gitignore
├── package.json                   ← workspace racine, privé, pas de dépendances runtime
├── pnpm-workspace.yaml            ← déclare sites/* et packages/*
├── README.md
├── docs/
│   └── superpowers/specs/         ← ce fichier vit ici
├── sites/
│   └── eureka-clim.fr/            ← contenu actuel + historique git préservé
│       ├── package.json           ← inchangé
│       ├── astro.config.mjs
│       └── src/...
└── packages/                      ← vide au départ, créé à la demande
```

### Configuration `pnpm-workspace.yaml`

```yaml
packages:
  - "sites/*"
  - "packages/*"
```

### Configuration `package.json` racine

```json
{
  "name": "websites-ei",
  "private": true,
  "version": "0.0.0",
  "engines": { "node": ">=22.12.0" }
}
```

Pas de dépendances au niveau racine. Chaque site garde son `package.json` autonome.

## Étapes d'implémentation (haut niveau)

1. **Préparer le terrain** : sauvegarder le clone actuel d'`eureka-clim.fr/` (déjà fait : `eureka-clim.fr.local-backup/` est présent ; le clone fraîchement fait est `eureka-clim.fr/`).
2. **Créer le repo monorepo à la racine** : `git init` dans `websites-ei/`, ajouter `.gitignore`, `package.json` racine, `pnpm-workspace.yaml`, `README.md`.
3. **Importer eureka-clim avec son historique** :
   - Ajouter le clone local comme remote temporaire dans le monorepo.
   - `git subtree add --prefix=sites/eureka-clim.fr <remote-temp> main`
   - L'historique d'eureka-clim devient accessible via `git log -- sites/eureka-clim.fr`.
4. **Récupérer les fichiers du backup local** :
   - `eureka-brief.md` → `sites/eureka-clim.fr/eureka-brief.md`
   - `src/styles/components.css` → comparer avec la version cloned, choisir/fusionner manuellement si divergence non triviale.
5. **Supprimer les dossiers temporaires** : `eureka-clim.fr/` (racine, le clone source) et `eureka-clim.fr.local-backup/`.
6. **Vérifier l'installation** : `pnpm install` à la racine. Vérifier qu'il n'y a pas d'avertissement.
7. **Vérifier le site** : `pnpm --filter eureka-clim dev` doit servir le site sur `localhost:4321` (ou autre port Astro).
8. **Premier commit** : "Initial monorepo setup with eureka-clim.fr".
9. **Créer le repo GitHub `websites-ei`** (côté utilisateur ou via `gh repo create`) et pousser.
10. **Archiver l'ancien repo `eureka-clim`** sur GitHub.

## Hors scope

- Création de packages partagés (`packages/eslint-config`, `packages/seo-utils`, etc.). Reportée jusqu'à ce qu'un duplicata apparaisse pour la 2ème fois entre sites.
- Configuration CI/CD (GitHub Actions). À reprendre quand le 2ème site arrive.
- Reconfiguration Vercel — assumée par l'utilisateur, pas par cette migration.
- Migration vers Turborepo/Nx — réévaluation si on dépasse 4-5 sites.

## Critères de vérification

- [ ] `pnpm install` à la racine se termine sans erreur ni warning bloquant.
- [ ] `pnpm --filter eureka-clim dev` lance le serveur Astro et le site est accessible visuellement.
- [ ] `git log -- sites/eureka-clim.fr/` retourne au moins les commits préexistants (`10b7846`, `3b14376`, etc.).
- [ ] Les fichiers `eureka-brief.md` et `components.css` du backup sont présents dans le monorepo.
- [ ] Aucun dossier `eureka-clim.fr/` ou `eureka-clim.fr.local-backup/` ne subsiste à la racine.
- [ ] `git status` est propre après le premier commit.

## Risques et mitigations

| Risque | Mitigation |
|---|---|
| Conflit lors de `git subtree add` (historiques non liés) | Le monorepo démarre vide à part le commit initial — `subtree add` gère ce cas nativement. |
| `pnpm install` échoue sur la version Node | `engines.node >=22.12.0` est conservé du package.json existant ; vérifier `node -v` avant. |
| Perte de la diff `components.css` | Comparaison manuelle backup vs clone avant suppression. Si divergence, le user tranche. |
| Vercel ne déploie plus tout seul | Acté : l'utilisateur reconfigure le Root Directory dans Vercel. Pas un blocker. |
| L'ancien repo GitHub `eureka-clim` est référencé ailleurs (Vercel, README, badges) | À vérifier avant archivage. L'archivage GitHub n'efface rien, c'est juste un flag — réversible. |
