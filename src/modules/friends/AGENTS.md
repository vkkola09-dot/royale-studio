# friends module

Friend list, search, requests, accepting, declining, inviting and finding players. Keep loadFriends and FriendsData compatible with Lucky Draw and Rankings. useRealmData supplies data, update, isPending, isError and refetch. Verify all three tabs and empty search.

- Edit only src/modules/friends/. Treat the files listed as preview dependencies in MODULES.json as read-only. Ask before expanding scope. Preserve shared exports, saved data and existing behavior outside the request.
- From the repository root, run node tools/focus.mjs friends in the review checkout. Run npm ci once, then npm run module -- friends. Edit the original files and inspect the live page after each change. In a standalone kit use npm run dev instead.
- Run npm run module:build -- friends in Git or npm run build in a kit. Show the changed state with a screenshot or accessible preview URL. Mention which interactions were tested and whether artwork was substituted. Check desktop and phone landscape. Verify cross-screen behavior in the integrated app.
- In Git, review git diff and stage only src/modules/friends/. Prefix the commit with "friends - ". Follow root publication rules.
