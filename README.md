# react-wiz

A style-free wizard (multi-step form) component for React. It owns the wizard logic (current step, validation, which steps are active, collected state) and delegates all markup to a pluggable **renderer**, so it ships no CSS. The default renderer is deliberately bare; [react-wiz-bootstrap3-renderer](https://github.com/pcmnac/react-wiz-bootstrap3-renderer) is a Bootstrap 3 renderer.

## Requirements

- React and lodash as peer dependencies (`react >= 0.11.2 < 20`, `lodash ^4.17.4`; the test suite runs against React 19).
- Node 22 or newer to develop or build this repository.

## Install

```sh
npm install react-wiz lodash react
```

## Usage

```jsx
import Wizard from 'react-wiz';

const Name = ({ errors }) => (
  <input placeholder="Name" aria-invalid={!!errors.name} />
);
const Done = () => <p>All set.</p>;

const steps = [
  {
    title: 'Name',
    label: 'name', // optional: also exposes the state under this key
    component: Name,
    props: {}, // passed to the step component
    state: {}, // returned by onFinish under steps index and label
    valid: () => ({}), // boolean, or a function returning a boolean or an errors object
  },
  { title: 'Done', component: Done },
];

<Wizard steps={steps} start={0} onFinish={(state) => console.log(state)} />;
```

Props of `Wizard`:

| Prop                           | Meaning                                                                 |
| ------------------------------ | ----------------------------------------------------------------------- |
| `steps`                        | Array of step definitions (below).                                      |
| `start`                        | Index of the initial step (default `0`).                                |
| `onFinish(state)`              | Called on the last step when it is valid, with the state of every step. |
| `renderer`                     | Object with the render functions below (default: the bundled renderer). |
| `customNumbers`, `hideNumbers` | Tab numbering options, forwarded to the renderer's `tab`.               |

A step is `{ title, component, label?, props?, state?, valid?, active? }`. `title` and `active` may be functions of the state of all steps; an inactive step is skipped. `valid` may be a boolean, or a function returning a boolean or an object of errors (non-empty means invalid), which is passed to the step component as `errors`.

### Custom renderer

A renderer is an object with `wiz`, `tabsContainer`, `tab`, `stepsContainer`, `step` and `nav` functions; see [`src/defaultRenderer.jsx`](./src/defaultRenderer.jsx) for the exact arguments.

## Scripts

| Script                            | What it does                                                      |
| --------------------------------- | ----------------------------------------------------------------- |
| `npm run lint`                    | ESLint 9 (flat config) with the React plugin.                     |
| `npm run format` / `format:check` | Prettier, write or check.                                         |
| `npm test`                        | Vitest with jsdom and React Testing Library.                      |
| `npm run build`                   | Babel to `dist-es6/` (ES modules) and `dist-modules/` (CommonJS). |
| `npm run check`                   | lint, format check, tests and build. CI runs this.                |

## Project layout

- `src/index.jsx`: the `Wizard` component and its state handling.
- `src/WizardTabs.jsx`, `WizardContent.jsx`, `WizardNavigation.jsx`: the three parts, each calling a renderer function.
- `src/defaultRenderer.jsx`: the minimal default renderer.
- `test/`: Vitest tests. Output goes to `dist-es6/` and `dist-modules/` (git-ignored, published through `files`).

## Supply-chain protections

- **No dependency install scripts.** `ignore-scripts=true` in `.npmrc`; nothing here needs one.
- **Exact versions, no ranges.** `save-exact=true`; every `dependencies`/`devDependencies` entry is exact (`peerDependencies` are compatibility ranges). The lockfile is committed and CI installs with `npm ci`.
- **3-day quarantine.** `min-release-age=3` (days) in `.npmrc`: npm refuses versions published less than 3 days ago.
- **Engines enforced.** `engine-strict=true` with `"engines": {"node": ">=22.0.0"}`; `packageManager` pins the npm version.
- **GitHub Actions pinned by SHA** (`uses: owner/repo@<sha> # vX.Y.Z`), `contents: read` permissions, CodeQL and dependency review on pull requests.
- **Dependabot** (`.github/dependabot.yml`) bumps everything weekly with a 3-day cooldown.
- `npm audit` runs in CI and fails on high or critical advisories (`audit-level=high`).

## Documentation

[AGENTS.md](./AGENTS.md) (for coding agents), [docs/adr](./docs/adr/README.md) (decisions), [CONTRIBUTING.md](./CONTRIBUTING.md).

## Security

See [SECURITY.md](./SECURITY.md).

## License

MIT, see [LICENSE](./LICENSE).
