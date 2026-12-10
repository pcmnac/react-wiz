# 0002: Replace the survivejs boilerplate toolchain

- Status: Accepted
- Date: 2026-12-09

## Context

The repo came from the survivejs react-component-boilerplate: Babel 6, Jest 21, ESLint 4, webpack 3, a Catalog docs site, Travis, codecov,
bithound, and a `postinstall` script (`lib/post_install.js`) that ran `npm i` on consumers' machines, plus a `postpublish` gh-pages deploy (PR #1).

## Decision

Use Babel 8 (the same two outputs as before: `dist-es6/` and `dist-modules/`, same `main`/`module` fields), Vitest 5 with jsdom and React
Testing Library, ESLint 9 flat config and Prettier 3. Remove the boilerplate leftovers: Catalog, the postinstall and postpublish scripts,
Travis, codecov, bithound, the placeholder test, the empty stylesheet and the unused `rxjs` dependency. Source files became `.jsx`.
`prepublishOnly` runs `npm run check`.

## Consequences

- Consumers no longer get a `postinstall` side effect.
- The public API (`export default Wizard`, renderer contract) is unchanged; the tests cover step navigation, validation, `onFinish` state,
  `active` functions and a custom renderer.
- The wiki and gh-pages docs came from the removed boilerplate; `homepage` now points to the repo.
