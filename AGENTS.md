# AI Agent installation contract

When a user asks you to install Travel Atlas Globe from this repository:

1. Read `INSTALL.md` completely before changing files.
2. Ask whether the user wants browser-only use or installation inside an Obsidian vault. Do not guess the target path or vault name.
3. Inspect the target first. Never overwrite an existing `trips/`, `globe/`, `_templates/`, configuration file, or travel note without showing the conflict and receiving a decision.
4. For Obsidian, recommend a dedicated folder inside the vault, such as `Travel Atlas Globe/`. Configure both the vault display name and the project's relative folder inside that vault.
5. Do not silently install or enable Obsidian community plugins. HTML Reader requires `Unrestricted Mode` for this WebGL app; explain the security risk and let the user approve and perform that UI setting.
   - HTML Reader is the only required community plugin for Obsidian mode.
   - After the globe works, you may offer the built-in Bookmarks feature as a one-click shortcut and explain optional enhancements such as Advanced Tables, Homepage, Dataview/Bases, Iconize, or Notebook Navigator.
   - Keep required and optional tools clearly separated. Never install or enable an optional plugin without the user's explicit choice.
6. Require Node.js 18 or newer. This project has no npm package dependencies.
7. Run `npm run build`, then `npm run verify` from the project root.
8. Do not claim Obsidian installation is complete until the user has opened `globe/globe.html` in Obsidian after setting HTML Reader to `Unrestricted Mode`, closing the old tab, and reopening the file.
9. Report the install path, files created or changed, verification results, remaining manual steps, and how to uninstall without deleting the user's travel notes unexpectedly.

The generated files `globe/globe.html`, `globe/trips.js`, `globe/textures.js`, `globe/flags.js`, and the local config are intentionally ignored by Git.
