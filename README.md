# Broadcast Station Official Wiki

Bilingual (**English** + **한국어**) documentation site for the **Broadcast Station** Minecraft mod (NeoForge 1.21.1), built with [VitePress](https://vitepress.dev/) and deployed to GitHub Pages.

## Local Development

```bash
npm install
npm run docs:dev
```

## Building & Previewing

```bash
npm run docs:build
npm run docs:preview
```

> By default, `WIKI_BASE` defaults to `/broadcast-station-wiki/`. Override it when building for a custom repository name or root domain:
>
> ```bash
> WIKI_BASE=/my-repo-name/ npm run docs:build
> ```

## Regenerating Mod Data (When Updating Mod Version)

CI does not have access to the compiled `.jar` file, so generated JSON files (`docs/.vitepress/data/*.json`) and item icons (`docs/public/img/items/*.png`) are committed to this repository.

Whenever you release a new version of Broadcast Station:

1. Point `BS_JAR` / `BS_MODS_DIR` (or edit `scripts/config.mjs`) to the updated jar:
   ```powershell
   $env:BS_JAR="C:\path\to\broadcaststation-X.Y.Z.jar"
   npm run extract
   ```
2. Review any warnings printed by `npm run extract`.
3. Update affected wiki pages, run `npm run docs:build`, and commit the regenerated `docs/.vitepress/data/` and `docs/public/img/items/` files.

## Deploying to GitHub Pages

1. Create a GitHub repository (for example, `broadcast-station-wiki`).
2. Push the `main` branch to GitHub.
3. In the repository **Settings → Pages**, set **Source** to **GitHub Actions**.
4. The workflow in `.github/workflows/deploy.yml` automatically sets `WIKI_BASE=/${{ github.event.repository.name }}/` and deploys the built site. (If deploying to a `<username>.github.io` user/org site, change `WIKI_BASE` in `.github/workflows/deploy.yml` to `/`.)
