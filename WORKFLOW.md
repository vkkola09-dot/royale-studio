# Working together

Use the same two branches for every section. The stable baseline is main. All local and AI edits go to review. Keep one commit per task with the actual author and a module prefix. Coordinate before editing the same files. Work in separate clones if editing concurrently.

## Start
Select review in the connected editor or run git switch review in your clone. Use Node 24 and npm ci. Run npm run sync before editing. If package-lock.json changes, run npm ci again. Use npm run dev to preview.

## Share a change
For example, after editing Friends and inspecting git diff, run

    npm run check
    npm test
    git add -- src/modules/friends
    git diff --cached
    git commit -m "friends - improve player search"
    npm run share

If another editor shared first, fetch origin and rebase unpublished commits with git rebase origin/review. Resolve conflicts and retest before sharing. Use git rebase --abort to cancel. Never force push. For an AI without Git access use MODULES.md, then review and commit the returned changes on review. Only grant repository access to tools you choose.

## Review together locally
Run npm run sync to bring in changes. Run npm run review to see pending commits by author, changed files and the review ID. Inspect git diff origin/main HEAD and git log -p origin/main..HEAD or open the GitHub comparison. Use npm run dev to try the combined changes.

Only the owner runs npm run approve -- FULL_REVIEW_ID after reviewing. This checks the exact commit, runs type checks, tests and build, and advances main without squashing individual commits. Continue working on review. Run npm run release separately to refresh local ZIPs. The Git commands require a clone with origin configured.

This is a team convention. Direct Git pushes can bypass the helper. No AI integration is granted access automatically. For editors that only support the default branch, use a module ZIP or configure the editor to use review before editing.

## Git module previews

For a single module follow AGENTS.md instead of the full-clone setup above. The project owner runs integration checks in the full checkout. Give a new AI the review branch link and the module name. An editor that preloads an entire repo must be configured for partial checkout before it starts to save bandwidth.
