# themes module

Theme selection, tokens, host and sprite presentation. Preserve stable theme IDs, existing artwork indices and shareText fallback.

- Edit only src/modules/themes/. Treat the files listed as preview dependencies in MODULES.json as read-only. Ask before expanding scope. Preserve shared exports, saved data and existing behavior outside the request.
- From the repository root, run node tools/focus.mjs themes in the review checkout. Run npm ci once, then npm run module -- themes. Edit the original files and inspect the live page after each change. In a standalone kit use npm run dev instead.
- Run npm run module:build -- themes in Git or npm run build in a kit. Show the changed state with a screenshot or accessible preview URL. Mention which interactions were tested and whether artwork was substituted. Check desktop and phone landscape. Verify cross-screen behavior in the integrated app.
- In Git, review git diff and stage only src/modules/themes/. Prefix the commit with "themes - ". Follow root publication rules.
