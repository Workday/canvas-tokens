# Maintaining

## Up & Running

```sh
# clone the repo
git clone https://github.com/workday/canvas-tokens.git
# install dependencies
yarn install
```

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

## Syncing tokens from Figma

Tokens are synced from Figma variables by the [Figma sync workflow](https://github.com/Workday/canvas-tokens/actions/workflows/figma-sync.yml). When you trigger it, choose the branch to sync to (`main`, `prerelease/minor` or `prerelease/major`). Locally, `yarn fetch-tokens` and `yarn parse-tokens` run the same steps.

## Testing

### Unit Tests

We use [Vitest](https://vitest.dev/guide/) to unit test internal logic. To run these
tests locally:

```sh
yarn test
```

### Visual Regression Tests

We use [Chromatic](https://www.chromatic.com/builds?appId=64fb84ee156f858ef9126097) for visual regression tests. Chromatic runs automatically on every pull request and requires changes to be verified before merging. When branch is merged to `main`, the baseline is updated.

## Publishing

Publishing is currently a manual process. But it's relatively straightforward.

1. Run the [Web Release GitHub Action workflow](https://github.com/Workday/canvas-tokens/actions/workflows/release-web.yml) and choose your version override: `patch`, `minor`, or `major`.
2. Once the action is complete, pull down the latest `main` locally.
3. Run `yarn release` to publish to npm
   a. You'll need a npm token to publish
