# profile module

Profile, avatar and frame selectors and statistics. Keep stored IDs and the shared frame API intact.

- Edit only src/modules/profile/. Treat the files listed as preview dependencies in MODULES.json as read-only. Ask before expanding scope. Preserve shared exports, saved data and existing behavior outside the request.
- From the repository root, run node tools/focus.mjs profile in the review checkout. Run npm ci once, then npm run module -- profile. Edit the original files and inspect the live page after each change. In a standalone kit use npm run dev instead.
- Run npm run module:build -- profile in Git or npm run build in a kit. Show the changed state with a screenshot or accessible preview URL. Mention which interactions were tested and whether artwork was substituted. Check desktop and phone landscape. Verify cross-screen behavior in the integrated app.
- In Git, review git diff and stage only src/modules/profile/. Prefix the commit with "profile - ". Follow root publication rules.
