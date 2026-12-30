# ShroudServer site

Worklog and short documentation, built with Docusaurus.

- `npm start`: local preview with live reload
- `npm run build`: full build, fails on broken links
- Worklog posts: `worklog/`. Each has `changes` in its front matter: what changed, in which part of Status, and which rows. See `src/data/entries.ts`.
- Pages: `docs/`. What works today: `src/data/status.ts`

Pushing to `main` publishes the site.
