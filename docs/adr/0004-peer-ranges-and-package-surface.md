# 0004: Peer ranges and package surface

- Status: Accepted
- Date: 2026-12-09

## Context

`react-wiz` is published on npm. The old peer range `react < 16` contradicted the React 16 the code was built with, and `rxjs` was listed as a peer
but never imported (PR #1).

## Decision

- `peerDependencies`: `react >= 0.11.2 < 20.0.0` and `lodash ^4.17.4`. The upper bound was widened to 20 and `rxjs` was dropped. The test suite runs on React 19; the older
  React versions in the range were not verified.
- `files` whitelists `dist-es6` and `dist-modules` (replacing `.npmignore`); `sideEffects` is `false`.
- No `exports` field, because it would block deep imports for existing consumers.
- No version bump was made; the version choice stays with the owner.

## Consequences

- Adding `exports` or tightening the peer ranges would be a breaking change and needs a new ADR and a version decision.
