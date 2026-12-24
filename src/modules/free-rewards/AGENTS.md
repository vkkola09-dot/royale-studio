# free-rewards module

Local video reward demonstration, countdown, limits and bonuses. No ad SDK.

- Edit only src/modules/free-rewards/. Treat the files listed as preview dependencies in MODULES.json as read-only. Ask before expanding scope. Preserve shared exports, saved data and existing behavior outside the request.
- From the repository root, run node tools/focus.mjs free-rewards in the review checkout. Run npm ci once, then npm run module -- free-rewards. Edit the original files and inspect the live page after each change. In a standalone kit use npm run dev instead.
- Run npm run module:build -- free-rewards in Git or npm run build in a kit. Show the changed state with a screenshot or accessible preview URL. Mention which interactions were tested and whether artwork was substituted. Check desktop and phone landscape. Verify cross-screen behavior in the integrated app.
- In Git, review git diff and stage only src/modules/free-rewards/. Prefix the commit with "free-rewards - ". Follow root publication rules.
