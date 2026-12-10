# AGENTS.md

react-wiz: a style-free wizard (multi-step form) component for React. It owns the wizard logic (current step, validation, active steps,
collected state) and delegates all markup to a pluggable renderer. Published on npm as `react-wiz` (0.4.3 in `package.json`).
`pcmnac/react-wiz-bootstrap3-renderer` is a Bootstrap 3 renderer for it.

## Layout

- `src/index.jsx` the `Wizard` component. `WizardTabs.jsx`, `WizardContent.jsx`, `WizardNavigation.jsx` call the renderer functions.
- `src/defaultRenderer.jsx` the minimal default renderer. `test/wizard.test.jsx` Vitest + React Testing Library tests (jsdom).
- `dist-es6/` (ES modules, `module`) and `dist-modules/` (CommonJS, `main`) are Babel output: git-ignored, published through `files`.
- `.github/workflows/` CI (`ci.yml`) and CodeQL (`codeql.yml`). `docs/adr/` decisions.

## Commands

- `npm ci` install (Node >= 22; npm version pinned in `packageManager`)
- `npm run check` lint + prettier check + tests + build (what CI runs, and `prepublishOnly`)
- `npm run lint`, `npm run format` / `format:check`, `npm test`, `npm run build`

## Conventions

- Every `dependencies`/`devDependencies` entry is an exact version. Do not add `^`, `~` or `*`. `.npmrc` sets `save-exact`.
  `peerDependencies` (`react`, `lodash`) are compatibility ranges on purpose.
- `.npmrc` has `ignore-scripts=true`: no dependency lifecycle scripts run. Also `min-release-age=3`, `engine-strict=true`, `audit-level=high`.
- Source files are `.jsx`; Babel uses the classic JSX runtime. No `exports` field, so deep imports keep working.
- GitHub Actions are pinned by full commit SHA with a `# vX.Y.Z` comment.
- Dependabot commits start with the `⬆️` prefix; it ignores major bumps of `eslint` and `@eslint/js` (kept on 9).

## Do not

- Loosen pins, change the package manager (npm stays), or commit secrets or build output.
- Run `npm publish`, tag, or add publish/deploy steps; releases are the owner's call.
- Change the renderer contract or peer ranges without telling the owner: they are public API.
