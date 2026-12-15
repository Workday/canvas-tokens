# Coding Standards

Read before writing code and during code review. Mechanical checks (`yarn lint`,
`yarn build:tokens`, `yarn typecheck`, `yarn test` and Chromatic) run in CI, and commitlint runs on
every commit; focus judgement on the rules below.

## canvas-tokens rules

### Token sources

- Token values in `packages/canvas-tokens/src/tokens/dtcg` come from Figma. Change the value in
  Figma and run the sync ([MAINTAINING.md](MAINTAINING.md#syncing-tokens-from-figma)), because
  `yarn parse-tokens` clears and rewrites that folder and drops hand edits Figma doesn't have.
- Follow the DTCG structure in
  [Token JSON Structure](packages/canvas-tokens-docs/stories/TokensJSONs.mdx): `$`-prefixed keys
  (`$value`, `$type`, `$description`) and `{group.token}` references.
- Every `{reference}` must resolve to a token that exists. Reviewers repeatedly catch references
  with an extra prefix (`{base.opacity.80}` instead of `{opacity.80}`) or to tokens that were never
  added.

### Published output

- Treat these as breaking changes for `@workday/canvas-tokens-web`: renaming or removing a token or
  namespace, changing a CSS variable name, and changing the shape or access path of the generated JS
  exports. Target `prerelease/major`, mark the token deprecated in the current major where you can,
  add a `⚠️ BREAKING CHANGES:` release note, and update the current upgrade guide in
  `packages/canvas-tokens-docs/stories/migration`.
- A change to a transform, filter or format in `packages/canvas-tokens` changes every output. Run
  `yarn build:tokens` before and after, diff `packages/canvas-tokens-web/css` and `dist`, and
  describe the diff in the pull request.
- Keep legacy CSS in `packages/canvas-tokens/src/tokens/css/legacy` hand-formatted, with each token
  and its comment on one line. Prettier ignores that folder on purpose.

### Figma sync and CI secrets

- Read `FIGMA_ACCESS_TOKEN` and the Figma file keys only from the environment. NEVER write them to a
  file, a log line or an error message.
- Raw Figma responses stay in the git-ignored `figma-raw-tokens/` folder. Commit only the generated
  DTCG files.
- `enable-automerge.yml` runs on `pull_request_target` with `GH_RW_TOKEN`. Workflows on that event
  MUST NOT check out or run code from the pull request.

## Security

### Secrets and configuration

- Never commit secrets, tokens or credentials, including in `.env*` files, fixtures, snapshots or
  docs. CI secrets live in GitHub repository secrets.
- Don't log request headers or bodies from the Figma API; they carry the access token.

### Infrastructure and CI

- Pin third-party actions by commit SHA with a version comment, as the existing workflows do.
- Workflows that run on pull requests use only `GITHUB_TOKEN`. Keep write tokens (`GH_RW_TOKEN`, npm
  OIDC) in workflows that run on pushes to protected branches or on manual dispatch.

### Subprocesses

- In Node scripts, use `spawn` or `execFile` with an argv array. Don't build shell commands from
  file names, branch names or commit messages. `scripts/utils/forward-merge.js` still uses `exec`
  with template strings; switch it when you touch it.

### Untrusted content

- Token descriptions come from Figma. Render them as text in the docs; don't add
  `dangerouslySetInnerHTML` or raw-HTML markdown plugins for them.

### Dependencies

- Prefer existing dependencies. Justify each new one (maintenance, size, license, install scripts)
  in the pull request.
- Use Yarn 1 and commit `yarn.lock`.
- Triage Dependabot findings; don't suppress them.

## Design system

These apply to the docs and visual-test components in `packages/canvas-tokens-docs`.

- Use Canvas Kit components before writing custom UI. Compose them; don't fork or restyle around
  them.
- Style with `createStyles` or `createStencil` and the `cs` prop. Use `cssVar()` for token values
  and `createVars` for runtime values. Many docs components still use inline `style={{}}`; migrate
  the ones you touch.
- Use tokens from `@workday/canvas-tokens-web`: `system` tokens by default, `brand` tokens for
  theming, `base` tokens only when no system token fits, and never hard-coded hex or pixel values.
  Swatches that display a token's own value are the exception.
- Use complete type levels (`...system.type.body.md`) rather than mixing individual font properties.
- Don't add style props (`padding=`, `background=`), Emotion `styled()` or `@emotion/react` `css`,
  or JS tokens from `@workday/canvas-kit-react/tokens`. All are deprecated since Canvas Kit v14.1.
- Support light and dark themes; never assume a white background.

## Accessibility

- Prefer semantic HTML and visible labels over ARIA. Use `button` for actions and `a` for
  navigation.
- Every interactive control in the docs, such as the theme control, works by keyboard and shows
  visible focus.

## Code shape

- Make the smallest change that satisfies the intent. Flag dead code, speculative abstractions and
  unrequested machinery.
- Keep types beside their consumers. Prefer inferred types over redundant annotations. Avoid `any`,
  `@ts-ignore` and non-null `!` without a reason, even though lint allows them; use
  `@ts-expect-error` with a short explanation.
- Prefer pure functions over hidden state. Use `switch` when branching on one value; at most two
  levels of nested ternaries.
- Match the surrounding file's style; don't reformat unrelated code.
- Before renaming or removing an export or a token, search every usage, including the docs stories
  and MDX.

## Comments

- Comment only what the code can't say: a non-obvious why, a constraint, a gotcha. Never restate the
  next line.
- Comments don't explain your reasoning, apologize, or reference pull requests, issues or specs,
  except in a `TODO`.

## Tests

- Test the parser and build logic that can break (naming, references, color conversion, deprecation
  marking) against real fixtures; don't mock the unit under test.
- Extend an existing spec in `scripts/utils/token-parser/spec` before adding a new file, and reuse
  `fixtures.ts`.
- Skip ceremony tests: don't string-match static copy or add tests when no behavior changed.
- Keep tests deterministic and isolated so the suite passes in any order.
- Visual changes to tokens are covered by the Chromatic stories in
  `packages/canvas-tokens-docs/stories/*/visual-testing`; add a story when you add a token group.
