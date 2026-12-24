# Project rules for future changes

Keep this editable app independent of any development or hosting platform. Apply these rules to every change.

- Change only the requested features. Preserve all themes, original artwork, inventories, navigation and the standalone offline build. Leave gameplay and live services for explicit future requests.
- Keep standard React, TypeScript, Vite and Tailwind. Use commercially compatible open-source dependencies and keep the lockfile current. Keep fonts and artwork local.
- Do not add platform-specific plugins, component taggers, hosted gateways, SDKs, proprietary authentication, badges, watermarks, promotional links, generator metadata or vendor naming. Preserve required third-party license notices.
- No telemetry, tracking or new external services without approval. Prefer self-hostable services and replaceable adapters using standard APIs. Never embed credentials. Keep secrets server-side. Document future configuration in .env.example using placeholders only.
- Verify npm ci, npm run dev, npm run check, npm test and npm run build. Confirm dist/index.html opens offline. Audit source, dependencies, lockfile and production output for platform integrations and external requests.
- Deliver complete editable source. Report new dependencies, services, test results and anything unverified. Explain any conflict before changing the architecture.

## Shared repository

Read WORKFLOW.md before editing in Git. Work on review only. Sync first and keep changes scoped. Use a separate descriptive commit per requested task. Do not create extra branches, force push or promote to main. Only share changes when authorized. Keep generated artifacts and secrets out of Git.

## Single-module assignments

For a request such as "Work on Friends", use the matching lowercase ID in MODULES.json. Read only this guide, WORKFLOW.md, that entry and the selected folder's AGENTS.md. Do not scan unrelated screens. The module workflow below replaces full-app checks during scoped work. Integration checks remain in the full checkout.

For a fresh Git client use the commands below, substituting the assigned ID for friends. In an existing full review checkout skip cloning and sparse setup. Never shrink a user's existing checkout. For an exported standalone kit without MODULES.json follow the kit README instead.

    git clone --filter=blob:none --no-checkout --single-branch --branch review --depth 1 --no-tags https://github.com/vkkola09-dot/royale-studio.git royale-friends
    cd royale-friends
    git sparse-checkout set --no-cone /AGENTS.md /WORKFLOW.md /MODULES.json /.gitignore /.gitattributes /tools/focus.mjs
    git checkout review
    node tools/focus.mjs friends
    npm ci
    npm run module -- friends

In a reused review checkout start with a clean working tree and git pull --ff-only origin review. Run focus again and repeat npm ci if dependencies changed. Use Git Bash with MSYS2_ARG_CONV_EXCL='*' for the sparse-checkout command if leading slashes get converted, or use PowerShell.

- The module path is the only write scope. MODULES.json shared and dependencies are approved read-only preview inputs. The helper adds these exact paths to sparse Git. Ask before fetching additional source or original art, changing shared files, or adding dependencies. For authorized original art use node tools/focus.mjs friends --art and restart the preview.
- Edit real source files. Never edit or commit .preview. Show the rendered change, test relevant interactions and run npm run module:build -- friends. Provide a screenshot or share the generated .preview/friends/dist/index.html with the user. A localhost URL works only on the serving machine. Describe any missing integration checks. Keep the preview available when requested.
- Before sharing, inspect git diff --cached --name-only and ensure every path belongs to the selected module. Commit only that path and, when authorized, git push origin HEAD:review. Never force push. If behind, fetch and reconcile changes before retrying. Do not use full-project release or approval commands in a sparse clone.
