# Workday Canvas Tokens

_Canvas design token infrastructure_

## Overview

This repository builds design tokens for various platforms and formats.

| Package                                                                | Purpose                                                                                                          |
| ---------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| [`@workday/canvas-tokens-web`](./packages/canvas-tokens-web)           | Published to npm. CSS variables and JS tokens for web.                                                           |
| [`@workday/canvas-tokens`](./packages/canvas-tokens)                   | Private. DTCG token sources (`src/tokens/dtcg`) and the Style Dictionary build.                                  |
| [`@workday/canvas-tokens-docs`](./packages/canvas-tokens-docs)         | Private. Storybook docs and visual tests, published to [GitHub Pages](https://workday.github.io/canvas-tokens/). |
| [`@workday/canvas-tokens-web-labs`](./packages/canvas-tokens-web-labs) | Private. Experimental web tokens.                                                                                |

## Quick Start

Use the Node version in [`.nvmrc`](./.nvmrc) (Node 26) and Yarn 1.

```sh
# installs the .nvmrc version if needed, then switches to it
nvm install
yarn install
# build all token outputs
yarn build:tokens
# lint, type check and unit test
yarn lint
yarn typecheck
yarn test
# run the docs Storybook (builds tokens first)
yarn storybook
```

## Version Support

At this time, we only support the latest major version of our Canvas Tokens Web package. This means
we will not provide patches or new features to previous major versions. If you need assistance with
a previous version, please reach out to the team. We're happy to help.

If you find an issue and would like support, please follow [our guidelines](CONTRIBUTING.md#issues)
to create an issue in our Contributing Guidelines doc.

## Contributing

Contributions are welcome! Please read our [Contributing Guidelines doc](CONTRIBUTING.md) to learn
more.

## Maintaining

If you're a maintainer, you'll want to read our [Maintainer Guidelines doc](MAINTAINING.md) to learn
more about this repository and our processes.

## License

Workday Canvas Token packages are licensed under the
[Attribution-NoDerivatives 4.0 International License](./LICENSE).
