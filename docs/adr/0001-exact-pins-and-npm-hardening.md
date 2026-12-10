# 0001: Pin every dependency exactly and harden npm

- Status: Accepted
- Date: 2026-12-09

## Context

The repo dated from 2017-2018 with floating ranges. A new release of a dependency (or a malicious one) could change what gets installed.

## Decision

- All `dependencies` and `devDependencies` are exact versions; `package-lock.json` is committed and CI uses `npm ci`. `peerDependencies` stay ranges.
- `.npmrc` sets `save-exact=true`, `ignore-scripts=true`, `engine-strict=true`, `audit-level=high` and `min-release-age=3`.
  Install scripts can stay off because esbuild/rolldown (used by Vitest) ship prebuilt platform packages.
- `engines.node` is `>=22.0.0` and `packageManager` pins npm. npm stays the package manager.
- Dependabot moves the pins weekly with a 3-day cooldown (7 days for npm majors). It ignores major bumps of `eslint` and `@eslint/js`,
  which stay on 9; the reason is not recorded in the repo.

## Consequences

- Updates arrive as reviewable Dependabot PRs, not silently.
- No dependency install script runs; a package that needs one must be handled explicitly and documented.
- Versions younger than 3 days cannot be installed. ESLint majors are bumped by hand.
