# canvas-tokens

## Before you finish

Run these in order, the same order as the `check` job in `.github/workflows/pull-request.yml`:

1. `yarn lint`
2. `yarn build:tokens`
3. `yarn typecheck`
4. `yarn test`
5. If you changed `packages/canvas-tokens`: `npx tsc -p packages/canvas-tokens --noEmit`
6. If you changed `packages/canvas-tokens-docs`: `yarn build-storybook`

Done when every command you ran exits 0.

## Guardrails

- Give a pull request a `feat:` or `fix:` title only when it should publish, because merging one
  publishes `@workday/canvas-tokens-web` to npm. Format: CONTRIBUTING.md#commits.

## Gotchas

- `yarn typecheck` includes only `packages/**/*.json` (root `tsconfig.json`), so it checks no
  TypeScript source. That is why step 5 exists. `packages/canvas-tokens-docs` has existing `tsc`
  errors, so `yarn build-storybook` is its check instead.
- `yarn lint` covers `.ts` and `.js` only; `.tsx` files are not linted. It also lints the
  git-ignored `docs/` folder that `yarn build-storybook` writes, so run `rm -rf docs` before linting
  again after a Storybook build.
- `yarn install` runs `husky install`, which sets `core.hooksPath` in the shared git config. Every
  worktree of the clone then uses this checkout's `.husky` hooks.
- `yarn format:docs` rewrites every Markdown and MDX file in the repo. To format only what you
  changed, run `npx prettier --write <files>`.

## Read more

- Before writing or reviewing code: [CODING_STANDARDS.md](CODING_STANDARDS.md).
- Before naming a branch or picking a base branch:
  [CONTRIBUTING.md#branching](CONTRIBUTING.md#branching).
- Before committing or titling a pull request: [CONTRIBUTING.md#commits](CONTRIBUTING.md#commits).
- Before opening a pull request: [CONTRIBUTING.md#pull-requests](CONTRIBUTING.md#pull-requests).
- Before syncing tokens from Figma or touching release automation: [MAINTAINING.md](MAINTAINING.md).
- Before writing tests: [MAINTAINING.md#testing](MAINTAINING.md#testing).
- Before filing an issue: use the `create-issue` skill in `.claude/skills/create-issue`.
