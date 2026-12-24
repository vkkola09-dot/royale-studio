# settings module

Language, theme entry, sound preferences, account actions and confirmations. Preserve preference keys and player reset logic. The theme picker is shared. Verify back navigation and cancel destructive actions.

- Edit only src/modules/settings/. Treat the files listed as preview dependencies in MODULES.json as read-only. Ask before expanding scope. Preserve shared exports, saved data and existing behavior outside the request.
- From the repository root, run node tools/focus.mjs settings in the review checkout. Run npm ci once, then npm run module -- settings. Edit the original files and inspect the live page after each change. In a standalone kit use npm run dev instead.
- Run npm run module:build -- settings in Git or npm run build in a kit. Show the changed state with a screenshot or accessible preview URL. Mention which interactions were tested and whether artwork was substituted. Check desktop and phone landscape. Verify cross-screen behavior in the integrated app.
- In Git, review git diff and stage only src/modules/settings/. Prefix the commit with "settings - ". Follow root publication rules.
