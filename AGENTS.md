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
