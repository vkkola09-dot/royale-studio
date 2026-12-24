# Work on one section

Use one editable master, extracted from RoyaleStudio-Upload.zip. Run npm ci once. The full RoyaleStudio.zip adds an offline page and has the same source. Keep one working copy.

1. Run npm run modules -- friends in the master. Send only ../RoyaleStudio-Sections/friends.zip to your AI. Each small ZIP includes the section source, an AGENTS.md brief and section.json for change detection.
2. Example prompt — "Read AGENTS.md. Improve Friends search. Only change existing files under src/modules/friends/. Return the changed files in their original paths and unchanged section.json in friends-update.zip."
3. Review the code before applying. Run npm run apply:section -- ../friends-update.zip from the master. It backs up that section next to the project, checks for stale edits and rejects files outside the selected section. This is a local editing aid for trusted code. Check the module ID yourself. Review new files, renames, deletions and shared API changes manually.
4. Run npm run dev to check integration. Run npm run release to check types, run tests and rebuild both project ZIPs. Run npm run modules -- friends again before the next edit to include your latest changes.

For an independent runnable preview, run npm run kit -- friends. Extract ../RoyaleStudio-Previews/friends.zip separately, run npm ci then npm run dev. Only the chosen section is active. Shared dependencies may include supporting components from other modules. Preview data and navigation are isolated and artwork uses placeholders. Use the master for final visuals. Run npm run export inside the preview and apply the resulting friends-update.zip as above. Never replace the master with a preview.

Run npm run modules or npm run kit without a name to regenerate all 19. Keep old generated files separate from incoming edits.

## Section names

- Entry — welcome, signup, login
- Navigation — lobby, library, rooms
- Player — settings, profile, themes, friends
- Shop — store, frames, gifts
- Rewards — daily-bonus, challenges, invite, free-rewards, lucky-draw, rankings

Each entry lives under src/modules/<name>/index.tsx. The master owns route wiring, shared hooks, persistence, common UI and art. A module is an edit boundary. Changes ship through the master build. Game expansion ZIPs use a different installer.
