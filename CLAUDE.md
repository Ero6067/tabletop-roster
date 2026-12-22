# Tabletop Roster

A collection tracker and reference for Marvel: Crisis Protocol and StarCraft: The Miniatures Game.
React + Vite frontend, Express backend, TypeScript throughout. The live site is a static build on
GitHub Pages: https://ero6067.github.io/tabletop-roster/

Personal, machine-specific instructions live in `CLAUDE.local.md`, which isn't committed.

## Working here

- Day-to-day work happens on the `multi-game` branch.
- `npm run dev` starts the API (port 5000) and Vite (port 3000) together.
- `npm run check` runs the typecheck, the linter (Oxlint, `npm run lint`), the data checks
  (`scripts/check-data.ts`) and the tests. Run it, and `npm run build --prefix frontend`, before
  saying a change is done.
- After a change the browser can show, check it in the running app.

## Every change

- Add an entry to `CHANGELOG.md` (Keep a Changelog) and bump `version` in the root `package.json`
  to match. Then run `npm install --package-lock-only` so `package-lock.json` agrees.
  - Major: a redesign, or a change to how the app is built or run.
  - Minor: new features, pages, or batches of characters or units.
  - Patch: fixes, data corrections and small tweaks.
- Keep `README.md` a short summary of the project, not detailed docs or a to-do list. Point to the
  changelog for detail.
- When data comes from somewhere new, say where in the data file's header comment and in the
  README's data sources section.
- Add a data check in `scripts/check-data.ts` for new data, and tests for new logic.

## Data

- Photos and images are linked from the publisher's own site (AMG, Archon), not copied into the
  repo. Prefer a reasonably small size where the site offers one.
- Card text, maps and stats are typed in or redrawn from official documents and card images, not
  copied as images. Note anything read from a low-resolution source as approximate.
- My collection lives in its own files (`collection.ts` for each game). Keep it separate from the
  game data.
- Downloading a file needs my go-ahead first: say what it is, where it's from and how big.

## Git

- Commit and push only when I ask. Pushing needs its own go-ahead if I only asked to commit.
- Commit title: a short sentence ending with the version in brackets, like
  `Add StarCraft unit photos (4.8.0)`. Then a bullet list of what changed.
- Include `frontend/package-lock.json` in commits when it changed.
- Never commit the local-only `.claude/collection.json` or the update-collection skill.
- No git tags for this project.
- To publish, fast-forward `main` to `multi-game` and push `main`. GitHub Actions then runs the
  checks and deploys to Pages.
