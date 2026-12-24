[Git workflow](WORKFLOW.md)  
See [MODULES.md](MODULES.md) for single-section AI edits and previews.

# Royale Studio

Open dist/index.html in the full release for an offline preview. In the editable release, use Node 24 and run npm ci, then npm run dev. Run npm run check, npm test and npm run build for a standalone dist/index.html. The app uses hash routing. Use a stable browser profile and address to keep local installations. Phone lobby uses landscape.

## How the lobby works

The Vite build bundles React, TypeScript, fonts, artwork and all starter screens. No server or API key is required. src/lib/lobby-map.ts holds the core catalogue. Teen Patti, Rummy and Poker use the existing room previews. Three upcoming titles show lock information. Library can hide or restore any bundled card without deleting source. Other features can still link to core rooms.

src/modules/lobby/index.tsx combines the bundle and local expansion registry. src/modules/lobby/Current.tsx places the selected title in the foreground with two adjacent choices and up to two transition slots. Swipe, use previous/next or focus the carousel and press an arrow key. Select any visible card to open it. CSS handles card transforms. A bounded 960 × 540 Canvas draws pointer-reactive shoals and bubbles at up to 30 fps. Pause disables ambient animation. The initial preference honors reduced motion.

Choose Starlight, Ocean or Garden on the welcome screen or under Settings → Themes. Theme and lobby visibility use browser storage. Equipped items stay independent. The previous themed inventory is available under Shop and Gifts.

## Install an expansion

Choose Continue as Guest → Library → Install or update ZIP. Select a trusted game pack and confirm. The optional Sky Drift demo is available separately in the pre-cleanup archive under examples/. The installer works without it.

1. Create a separate folder outside the app with exactly game.json and index.html. Inline all JavaScript, styles and resources. Use UTF-8 and include a body element. Example manifest

```json
{"schema":1,"id":"my-title","name":"My Title","version":1,"blurb":"An offline expansion.","icon":3}
```

2. Set schema to 1. Give id a unique lowercase letter followed by 1–39 lowercase letters, digits or hyphens. Use a positive integer version, name of 1–22 characters, blurb of 1–80 characters and icon of 0–11 from the shared collectible sheet. Manifest maximum 4096 bytes. HTML and ZIP maximum 8 MiB each.
3. Run npm run pack:game -- ../your-folder. The output is ../your-id.zip. Distribute that archive only. Keep optional expansions outside the application bundle.
4. For changes, keep id stable and increase version. Install the new ZIP with the same Library control and confirm Replace. Remove deletes the installed record after confirmation. Updating one browser does not change anyone else's installation.

src/modules/library/packages.ts checks IDs, file lists, sizes and schema. IndexedDB replaces the record inside one transaction. Invalid manifests, duplicate versions and downgrades are rejected. The ZIP is unpacked locally. Original downloads stay on disk. Back up original packs before updates. Install only reviewed code from trusted authors. Packages are unsigned. Input checks cannot guarantee that a game runs correctly. The sandboxed frame allows inline scripts under a restrictive content policy, with no same-origin access to the host, payments, account tokens or host API bridge. No shared save system or remote updater is provided.

## Release management

npm run release runs type checks, tests and the production build, then tools/package.mjs publishes RoyaleStudio-Upload.zip with root-level sources and RoyaleStudio.zip with the RoyaleStudio/ directory, standalone build. Both sit one directory above this project. Each output is compared by entry path and file contents. Equal archives are untouched. A changed archive is written to a temporary sibling, read back, compared byte for byte and renamed over the original. An unexpected missing entry in an existing release stops replacement. Screenshots, sample packs and historical versions are kept outside the current project.

The source package excludes dependencies, build output, workspace logs and previews. The full package includes the offline build. See ASSETS.md and THIRD_PARTY.txt for provenance and notices.

## Integration limits

Guest and email access, player accounts, purchases, ads, gifts and rooms are UI demonstrations. Use sample details only. No live authentication, transactions, multiplayer or gameplay engine. Integrate future services through src/hooks and src/lib/player-data.ts. Keep secrets and authoritative balances on the server.


