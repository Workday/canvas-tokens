# Maintaining

## Up & Running

Follow the [README Quick Start](README.md#quick-start).

## Building Tokens

All tokens are built from the `@workday/canvas-tokens` package. To build tokens, run:

```sh
yarn build:tokens
```

## Storybook

> To ensure you're seeing the latest token updates, run `yarn build:tokens` first.

Our token documentation and visual tests are rendered in Storybook. To start Storybook locally, run:

```sh
yarn storybook
```

Building and serving a static Storybook locally can be useful to debug issues. To do so, run:

```sh
# build static Storybook
yarn build-storybook
# serve locally
yarn serve-storybook
```

## Syncing Tokens from Figma

Figma variables are the source of truth for token values. The
[Tokens Sync automation](https://github.com/Workday/canvas-tokens/actions/workflows/figma-sync.yml)
workflow (`figma-sync.yml`) pulls them into `packages/canvas-tokens/src/tokens/dtcg`. The earlier
Tokens Studio sync is retired.

### Syncing with GitHub Actions

1. Run the
   [Tokens Sync automation](https://github.com/Workday/canvas-tokens/actions/workflows/figma-sync.yml)
   workflow and choose the branch to sync to: `main` (default), `prerelease/minor` or
   `prerelease/major`.
2. The workflow runs `yarn fetch-tokens` (downloads Figma variables into the git-ignored
   `figma-raw-tokens/` folder) and `yarn parse-tokens` (regenerates the DTCG JSON files).
3. If any token changed, it pushes a `sync-tokens-from-figma-<branch>` branch and opens a
   `feat: Sync tokens from Figma` pull request. If nothing changed, it stops without a pull request.
4. Fill in the pull request description before merging. The release notes come from it:

```md
## Issue

Resolves #1234

## Summary

Description of the changes

## Release Category

Tokens
```

The workflow uses the `FIGMA_ACCESS_TOKEN`, `FIGMA_BASE_FILE_KEY`, `FIGMA_MAIN_FILE_KEY` and
`GH_RW_TOKEN` repository secrets.

### Syncing Manually

To inspect a sync before opening a pull request, run the same scripts locally with your own Figma
personal access token and the two Figma file keys. Export them in your shell rather than writing
them to a file in the repo.

```sh
export FIGMA_ACCESS_TOKEN=<your token>
export FIGMA_BASE_FILE_KEY=<base file key>
export FIGMA_MAIN_FILE_KEY=<main file key>
yarn fetch-tokens
yarn parse-tokens
```

`yarn parse-tokens` clears and rewrites `packages/canvas-tokens/src/tokens/dtcg`, so review the diff
before you commit. It accepts `--ignore-dark-mode` and `--rgba` (output sRGB colors instead of the
default OKLCH).

## Testing

### Unit Tests

We use [Vitest](https://vitest.dev/guide/) to unit test internal logic. To run these tests locally:

```sh
yarn test
```

Vitest picks up every `*.spec.ts` file and runs in a Node environment (`vitest.config.ts`). Today
the specs cover the Figma token parser in `scripts/utils/token-parser/spec`, with shared fixtures in
`fixtures.ts`. Add a spec beside the code you change. The Style Dictionary build in
`packages/canvas-tokens` has no unit tests; `yarn build:tokens` and the visual tests cover it.

### Visual Regression Tests

We use [Chromatic](https://www.chromatic.com/builds?appId=64fb84ee156f858ef9126097) for visual
regression tests. Chromatic runs automatically on every pull request and requires changes to be
verified before merging. When branch is merged to `main`, the baseline is updated.

The visual test stories live in `packages/canvas-tokens-docs/stories/*/visual-testing`.

## Code Style

- ESLint (`.eslintrc.js`) and Prettier (`.prettierrc.js`) cover `ts` and `js` files. Run
  `yarn lint`; CI runs it in the `check` job.
- Markdown and MDX are formatted with Prettier (`printWidth` 100, `proseWrap: always`). Run
  `yarn format:docs`. YAML files are excluded in `.prettierignore`.
- Husky runs only the commitlint `commit-msg` hook. `lint-staged` is configured in `package.json`
  but no pre-commit hook calls it; run `yarn precommit` to apply it to staged files.
- Judgement rules for writing and reviewing code live in [CODING_STANDARDS.md](CODING_STANDARDS.md).

## CI Workflows

| Workflow                  | Runs on                                   | What it does                                                                                     |
| ------------------------- | ----------------------------------------- | ------------------------------------------------------------------------------------------------ |
| `pull-request.yml`        | Every pull request                        | Required checks: `install`, `build`, `check`, `visual-test` (Chromatic)                          |
| `merge.yml`               | Push to `main`                            | Builds tokens and Storybook, publishes Storybook to GitHub Pages, updates the Chromatic baseline |
| `release.yml`             | Push to `main` or `prerelease/*`, manual  | Publishes `@workday/canvas-tokens-web` (see [Publishing](#publishing))                           |
| `forward-merge.yml`       | Push to `main`, manual                    | Merges `main` into `prerelease/major`, or opens a merge pull request                             |
| `figma-sync.yml`          | Manual                                    | Syncs tokens from Figma (see [Syncing Tokens from Figma](#syncing-tokens-from-figma))            |
| `enable-automerge.yml`    | Pull request labeled `automerge`          | Turns on auto-merge                                                                              |
| `project-automations.yml` | Issue opened, reopened, closed or labeled | Moves the issue on the [Canvas Kit project board](https://github.com/orgs/Workday/projects/4)    |

Workflows that use repository secrets (`GH_RW_TOKEN`, `CANVAS_BOARD_TOKEN`, the Figma secrets, npm
OIDC) don't have them on pull requests from forks. `pull-request.yml` uses only `GITHUB_TOKEN`, so
it runs on forks.

## Publishing

Publishing is automated by the
[Release workflow](https://github.com/Workday/canvas-tokens/actions/workflows/release.yml)
(`release.yml`). Only `@workday/canvas-tokens-web` is published.

1. A push to `main`, `prerelease/minor` or `prerelease/major` runs the workflow when the head commit
   message starts with `feat` or `fix`. Because feature and fix pull requests are squash-merged,
   that is the pull request title.
2. The version bump depends on the branch:

| Branch             | Commit  | Release                          |
| ------------------ | ------- | -------------------------------- |
| `main`             | `feat:` | minor                            |
| `main`             | `fix:`  | patch                            |
| `prerelease/minor` | either  | minor prerelease, tagged `beta`  |
| `prerelease/major` | either  | major prerelease, tagged `alpha` |

3. The workflow uses `Workday/canvas-kit-actions/do-release` to bump the version, update the
   changelog from the pull request's Summary, Release Category and Release Note sections, commit
   `chore: Release @workday/canvas-tokens-web vX.Y.Z [ci skip]`, push the tag, and run
   `yarn release` (`changeset publish`). npm authenticates through OIDC, so no npm token is needed.
   Prereleases skip the GitHub release.
4. A commit message containing `[skip release]` or `[ci skip]` skips publishing.

To publish without a qualifying commit, run the workflow manually and choose the version override:
`patch`, `minor` or `major`. `minor` and `major` first pull the matching `prerelease/*` branch.

The workflow sets up Node 26.x but its install step passes `node_version: 24.x`; the rest of CI uses
Node 26, the documented version.
