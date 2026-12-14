# Contributing to the Wiki

Thank you for helping improve the official **Broadcast Station** wiki!

## Reporting Mod Bugs vs. Wiki Issues

- **Mod Bugs & Feature Requests**: Report gameplay bugs on the [Broadcast Station Issue Tracker](https://github.com/josua/broadcast-station/issues).
- **Documentation Fixes**: Submit a Pull Request to the wiki repository editing the Markdown files under `docs/` (English) and `docs/ko/` (Korean).

## Updating Generated Data for New Mod Versions

Item names, tooltips, recipes, icons, and advancements are extracted directly from the compiled mod `.jar` using `scripts/extract.mjs`:

```bash
npm install
npm run extract
npm run docs:build
```

Please keep English (`docs/`) and Korean (`docs/ko/`) pages synchronized, and avoid manual edits inside `docs/.vitepress/data/` (regenerate with `npm run extract` instead).
