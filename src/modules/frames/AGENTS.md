# frames module

Frame catalogue, pricing, preview, unlock, equip and shared PlayerFace. Frames accepts say(message). Preserve existing IDs, sprite coordinates and PlayerFace props used by Profile, Friends and Rooms. Check owned, locked and insufficient balances.

- Edit only src/modules/frames/. Treat the files listed as preview dependencies in MODULES.json as read-only. Ask before expanding scope. Preserve shared exports, saved data and existing behavior outside the request.
- From the repository root, run node tools/focus.mjs frames in the review checkout. Run npm ci once, then npm run module -- frames. Edit the original files and inspect the live page after each change. In a standalone kit use npm run dev instead.
- Run npm run module:build -- frames in Git or npm run build in a kit. Show the changed state with a screenshot or accessible preview URL. Mention which interactions were tested and whether artwork was substituted. Check desktop and phone landscape. Verify cross-screen behavior in the integrated app.
- In Git, review git diff and stage only src/modules/frames/. Prefix the commit with "frames - ". Follow root publication rules.
