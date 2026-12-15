# @workday/canvas-tokens-web

## 5.2.1

### Patch Changes

- ### Tokens

  - fix: Update dark tokens for better theme overriding
    ([#403](https://github.com/Workday/canvas-tokens/pull/403))
    ([@RayRedGoose](https://github.com/RayRedGoose), Raisa Primerova) has been updated by including
    all tokens that defined in Sana Canvas theme to prevent incorrect theme / modes merges.

## 5.2.0

### Minor Changes

- ### Tokens

  - feat: Update chart colors ([#401](https://github.com/Workday/canvas-tokens/pull/401))
    ([@RayRedGoose](https://github.com/RayRedGoose), Raisa Primerova) Categorical chart color tokens
    have been updated to match a new scale for Sana Canvas theme. Number of scale has been reduced
    from 16 to 12 colors, loop color scale if more color needed.

## 5.1.0

### Minor Changes

- ### Tokens

  - feat: Add legacy css files with removed in v5 tokens as separated folder
    ([#399](https://github.com/Workday/canvas-tokens/pull/399))
    ([@RayRedGoose](https://github.com/RayRedGoose), [@Copilot](https://github.com/Copilot)) Legacy
    CSS files have been added with removed CSS variables to support pre and v14 CK consumers. The
    token is added.

## 5.0.1

### Patch Changes

- ### Documentation

  - docs: Update v5 changelog ([@](https://github.com/))

  ### Tokens

  - fix: Fix tokens DTCG structure and build
    ([#397](https://github.com/Workday/canvas-tokens/pull/397))
    ([@RayRedGoose](https://github.com/RayRedGoose), Raisa Primerova) has been updated to return
    always a string, even an incorrect token is used.

## 5.0.0

# Sana Canvas Tokens v5

Dark mode is the headline. The `sana-canvas` theme now includes a dark version, and colors follow
the active theme.

## Added

- **Dark mode** for `sana-canvas` theme. Set `data-color-mode="dark"` with
  `data-theme="sana-canvas"`.
- **Motion tokens:** `duration0` base token and system duration tokens.
- **Sizes:** `base.size.275` (22px) and `base.size.325` (26px).
- **Shape:** `xs` (0.25rem).
- **Shadow colors:** numbered `color.shadow.N.key` and `color.shadow.N.ambient`.
- **Palette sets:** `dark.azure.*`, `dark.coral.*`, `dark.green.*`, and an alpha black set.
- **`token()`** returns a `var()` reference or a text-style object by token name.
- **`css/index.css`** as a single stylesheet entry.
- Slash imports for tokens groups

## Changed

- **Palette values:** neutral and slate scales, plus alpha steps across amber, azure, blue, coral,
  green, indigo, magenta, orange, purple, red and teal.
- **Brand neutral** now uses the neutral palette instead of slate.
- **Purposeful easing** (`base.easing.b.*`) uses new cubic-bezier values.
- **Opacity:** `base.opacity.100` 0.08 → 0.10, `system.opacity.accent.hover` 0.045 → 0.18,
  `system.opacity.accent.pressed` 0.118 → 0.36.
- **Full-round shape** 37.5rem → 62.5rem.
- **Shape scale:** `sm` uses `base.size.75`, `xxl` uses `base.size.250`, `xxxl` uses
  `base.size.350`.
- **Sana diverging chart colors** are flattened out of the `azure-coral` group.
- **Font family fallback** order fixed.
- **Typography composites** use `font-weight.regular`.

## Deprecated

Still available in v5 and will be removed in a future major release.

- `font.weight.normal` → `font.weight.regular`
- `breakpoints.*` -> `breakpoint.*`
- `base.letter.spacing` 50, 100, 150, 200 → `base.letter.spacing` 1 to 12
- `component.expressive.icon.*`, no replacement, as expressive icons are being retired
- `opacity.shadow.first` and `opacity.shadow.second` → shadow tokens

## Removed

Renamed or replaced in v5. Update your code to the new names.

- **Type sizes:** `body.small/medium/large` → `body.sm/md/lg`
- **Breakpoints:** `s/m/l` → `sm/md/lg`
- **Base unit:** `baseUnit` → `base.baseline`
- **Brand groups:** `brand.alert/error/success` → `brand.caution/critical/positive`
- **Shadow tokens:** `base.shadow.x.100` and `base.shadow.x.200` → `base.shadow.x.key` and
  `base.shadow.x.ambient`
- **Shadow colors:** `color.shadow.base` and `color.shadow.ambient` → `color.shadow.N.key` and
  `color.shadow.N.ambient`
- **Opacity steps:** `base.opacity` 250, 300, 500 → `base.opacity` 200, 400, 840
- **Fruit-themed palette families:** 28 families, such as `cinnamon`, `grapeSoda` and
  `berrySmoothie`, now map to standard palettes
- **Six more palette families:** `blackPepper`, `coconut`, `cappuccino`, `extendedDragonFruit`,
  `frenchVanilla`, `soap`
- **Numbered type scales:** base font-size and line-height steps, replaced by named size tokens such
  as `body-md`
- **Typescale tokens**
- **Multiplier shapes:** `x1`, `x2`, `x4`, `x6`, `x1-half`, `half`, `round`, `zero`, replaced by
  `xs` to `xxxl`, `none`, `sm` or `full`
- **Space tokens:** `x1` to `x20`, `half`, `zero`, replaced by gap and padding tokens
- **Semantic color groups:** `text` and `icon` (moved to `fg`), `static` (moved to base palette),
  and reduced `bg`, `fg` and `border` groups
- Sass and Less files, `legacy.css`
- `legacy` and `sana` JS objects

## 5.0.0-alpha.14

### Major Changes

- ### Tokens

  - feat: Add system duration motion tokens
    ([#391](https://github.com/Workday/canvas-tokens/pull/391))
    ([@sheelah](https://github.com/sheelah)) System duration tokens have been added, so that
    consumers can use semantic durations alongside the existing system easing tokens instead of
    reaching for base duration values directly.

    A base duration0 token was also added.

## 5.0.0-alpha.13

### Major Changes

- ### Components

  - Add Sana Sans and IBM Plex Mono as default fonts in Storybook
    ([#394](https://github.com/Workday/canvas-tokens/pull/394))
    ([@sheelah](https://github.com/sheelah))

  ### Tokens

  - feat: Add new tables to showcase new values and dark mode
    ([#395](https://github.com/Workday/canvas-tokens/pull/395))
    ([@RayRedGoose](https://github.com/RayRedGoose), Raisa Primerova)

## 5.0.0-alpha.12

### Major Changes

- ### Components

  - fix: Export token function globally ([@](https://github.com/))

## 5.0.0-alpha.11

### Major Changes

- ### Components

  - fix: Fix type resolutions ([@](https://github.com/))

## 5.0.0-alpha.10

### Major Changes

- ### Components

  - fix: Fix root tokens to be default in js
    ([#393](https://github.com/Workday/canvas-tokens/pull/393))
    ([@RayRedGoose](https://github.com/RayRedGoose), Raisa Primerova)

## 5.0.0-alpha.9

### Major Changes

-

## 4.5.1

### Patch Changes

- ### Tokens

  - fix: Add deprecation labels for legacy and sana utility objects
    ([#374](https://github.com/Workday/canvas-tokens/pull/374))
    ([@RayRedGoose](https://github.com/RayRedGoose), Raisa Primerova) Add deprecation labels for
    legacy and sana utility objects, as they will be removed in the next major version.

## 4.5.0

### Minor Changes

- ### Components

  - chore: Add comment ([@RayRedGoose](https://github.com/RayRedGoose))

  ### Infrastructure

  - chore: Update external GH actions to use SHA1 and Node 24
    ([#330](https://github.com/Workday/canvas-tokens/pull/330))
    ([@alanbsmith](https://github.com/alanbsmith),
    [@mannycarrera4](https://github.com/mannycarrera4))

  ### Tokens

  - feat: Add DTCG tokens synced from Figma
    ([#350](https://github.com/Workday/canvas-tokens/pull/350))
    ([@RayRedGoose](https://github.com/RayRedGoose))

## 4.4.0

### Minor Changes

-

## 4.4.0-beta.13

### Minor Changes

- ### Components

  - fix: Revert token changes ([#342](https://github.com/Workday/canvas-tokens/pull/342))
    ([@RayRedGoose](https://github.com/RayRedGoose), [@sheelah](https://github.com/sheelah))

## 4.4.0-beta.12

### Minor Changes

- ### Components

  - fix: Update non sana canvas overlay values
    ([#341](https://github.com/Workday/canvas-tokens/pull/341))
    ([@RayRedGoose](https://github.com/RayRedGoose))

## 4.4.0-beta.11

### Minor Changes

- ### Components

  - feat: Add border elevated token ([#340](https://github.com/Workday/canvas-tokens/pull/340))
    ([@RayRedGoose](https://github.com/RayRedGoose))

## 4.4.0-beta.10

### Minor Changes

- ### Components

  - fix: Refactor elevated color definition in sana.json
    ([#339](https://github.com/Workday/canvas-tokens/pull/339))
    ([@RayRedGoose](https://github.com/RayRedGoose))

## 4.4.0-beta.9

### Minor Changes

- ### Components

  - fix: Change token from gradient to elevated
    ([#337](https://github.com/Workday/canvas-tokens/pull/337))
    ([@RayRedGoose](https://github.com/RayRedGoose))

## 4.4.0-beta.8

### Minor Changes

- ### Components

  - fix: Add alt gradient for containers ([#336](https://github.com/Workday/canvas-tokens/pull/336))
    ([@RayRedGoose](https://github.com/RayRedGoose))

## 4.4.0-beta.7

### Minor Changes

- ### Components

  - feat: Add fg link tokens ([#335](https://github.com/Workday/canvas-tokens/pull/335))
    ([@RayRedGoose](https://github.com/RayRedGoose), sheelah)

## 4.4.0-beta.6

### Minor Changes

- ### Components

  - fix: Wrap shadow tokens in oklch and not rgba
    ([#334](https://github.com/Workday/canvas-tokens/pull/334))
    ([@RayRedGoose](https://github.com/RayRedGoose), manuel.carrera)

## 4.4.0-beta.5

### Minor Changes

- ### Components

  - feat: add shadow depth system to sana theme
    ([#333](https://github.com/Workday/canvas-tokens/pull/333))
    ([@RayRedGoose](https://github.com/RayRedGoose))

## 4.4.0-beta.4

### Minor Changes

- ### Components

  - feat: remove selected colors from sana.json and update focus and border brand colors
    ([#331](https://github.com/Workday/canvas-tokens/pull/331))
    ([@RayRedGoose](https://github.com/RayRedGoose),
    [@mannycarrera4](https://github.com/mannycarrera4))

## 4.4.0-beta.3

### Minor Changes

- ### Components

  - fix: Remove fallbacks from letter-spacing tokens
    ([@RayRedGoose](https://github.com/RayRedGoose))

## 4.4.0-beta.2

### Minor Changes

- ### Components

  - fix: Update sana tokens ([@RayRedGoose](https://github.com/RayRedGoose))

## 4.4.0-beta.1

### Minor Changes

- ### Components

  - chore: merge main into prerelease/minor
    ([#321](https://github.com/Workday/canvas-tokens/pull/321))
    ([@alanbsmith](https://github.com/alanbsmith),
    [@dependabot[bot]](https://github.com/dependabot[bot]))
  - chore: Fix workflows ([@RayRedGoose](https://github.com/RayRedGoose))
  - feat: Commit to initiate beta release ([@RayRedGoose](https://github.com/RayRedGoose))

  ### Tokens

  - fix: Fix legacy types ([#317](https://github.com/Workday/canvas-tokens/pull/317))
    ([@RayRedGoose](https://github.com/RayRedGoose))

## 4.4.0-beta.0

### Minor Changes

- ### Documentation

  - docs: Add missing to Deprecated Space Tokens in v4UpgradeGuideStories.mdx
    ([#310](https://github.com/Workday/canvas-tokens/pull/310))
    ([@mike-kerley](https://github.com/mike-kerley))

  ### Infrastructure

  - chore: Set up coderabbit rules ([#312](https://github.com/Workday/canvas-tokens/pull/312))
    ([@RayRedGoose](https://github.com/RayRedGoose))

  ### Tokens

  - feat: Add Sana theme token set and comparison report
    ([#311](https://github.com/Workday/canvas-tokens/pull/311))
    ([@RayRedGoose](https://github.com/RayRedGoose)) New Sana theme tokens have added as a css file
    and they can be applied to any html element by adding attribute. The new or updated tokens for
    sana can be used as in JS.

## 4.3.0

### Minor Changes

-

## 4.3.0-beta.3

### Minor Changes

- ### Components

  - feat: Add fallbacks to tokens ([#306](https://github.com/Workday/canvas-tokens/pull/306))
    ([@RayRedGoose](https://github.com/RayRedGoose))

## 4.3.0-beta.2

### Minor Changes

- ### Infrastructure

  - fix: Fix build issues ([#305](https://github.com/Workday/canvas-tokens/pull/305))
    ([@RayRedGoose](https://github.com/RayRedGoose), [@Copilot](https://github.com/Copilot),
    [@alanbsmith](https://github.com/alanbsmith))

## 4.3.0-beta.1

### Minor Changes

- ### Infrastructure

  - fix: Use deprecatedValues prop name ([#304](https://github.com/Workday/canvas-tokens/pull/304))
    ([@RayRedGoose](https://github.com/RayRedGoose), [@Copilot](https://github.com/Copilot),
    [@alanbsmith](https://github.com/alanbsmith))

## 4.3.0-beta.0

### Minor Changes

- ### Infrastructure

  - feat: Add transform to handle new token old values
    ([#303](https://github.com/Workday/canvas-tokens/pull/303))
    ([@RayRedGoose](https://github.com/RayRedGoose)) Optional release note message. Add before
    message if it's a breaking change. Changelog and release summaries will contain a pull request
    title. This section will add additional notes under that title. This section is not a summary,
    but something extra to point out in release notes. An example might be calling out breaking
    changes in a labs component or minor visual changes that need visual regression updates. Remove
    this section if no additional release notes are required.

## 4.2.0

### Minor Changes

-

## 4.2.0-beta.0

### Minor Changes

- ### Components

  - chore: Pin npm version to 11.10.1 ([#296](https://github.com/Workday/canvas-tokens/pull/296))
    ([@alanbsmith](https://github.com/alanbsmith))
  - feat: Add system + expressive icon component level tokens
    ([#294](https://github.com/Workday/canvas-tokens/pull/294))
    ([@RayRedGoose](https://github.com/RayRedGoose), [@alanbsmith](https://github.com/alanbsmith))

## 4.1.5

### Patch Changes

- ### Infrastructure

  - fix: Token file build enhancement ([#286](https://github.com/Workday/canvas-tokens/pull/286))
    ([@RayRedGoose](https://github.com/RayRedGoose), Raisa Primerova)

## 4.1.4

### Patch Changes

- ### Documentation

  - fix: Fix tokens in v4 guide ([#283](https://github.com/Workday/canvas-tokens/pull/283))
    ([@RayRedGoose](https://github.com/RayRedGoose), Raisa Primerova)

## 4.1.3

### Patch Changes

- ### Components

  - fix: Add missing descriptions to tokens
    ([#274](https://github.com/Workday/canvas-tokens/pull/274))
    ([@RayRedGoose](https://github.com/RayRedGoose),
    [@mannycarrera4](https://github.com/mannycarrera4), manuel.carrera)

  ### Documentation

  - docs: Update v4 Upgrade Guide ([#268](https://github.com/Workday/canvas-tokens/pull/268))
    ([@alanbsmith](https://github.com/alanbsmith), Alan Smith,
    [@mannycarrera4](https://github.com/mannycarrera4))

  ### Infrastructure

  - chore: Add functionality to generate info files for docs
    ([#266](https://github.com/Workday/canvas-tokens/pull/266))
    ([@RayRedGoose](https://github.com/RayRedGoose))

## 4.1.2

### Patch Changes

- ### Components

  - fix: Map dep values to their original value
    ([#265](https://github.com/Workday/canvas-tokens/pull/265))
    ([@RayRedGoose](https://github.com/RayRedGoose))

## 4.1.1

### Patch Changes

- ### Components

  - fix: Remove deprecated value transform from web group
    ([#264](https://github.com/Workday/canvas-tokens/pull/264))
    ([@mannycarrera4](https://github.com/mannycarrera4))

## 4.1.0

### Minor Changes

-

## 4.1.0-beta.0

### Minor Changes

- ### Components

  - feat: Update order to match token ([#263](https://github.com/Workday/canvas-tokens/pull/263))
    ([@RayRedGoose](https://github.com/RayRedGoose),
    [@mannycarrera4](https://github.com/mannycarrera4))

## 4.0.6

### Patch Changes

- ### Tokens

  - fix: Update jsdoc build ([#260](https://github.com/Workday/canvas-tokens/pull/260))
    ([@RayRedGoose](https://github.com/RayRedGoose))

## 4.0.5

### Patch Changes

- ### Components

  - fix: Update dep values to map to their old value to avoid visual breaking changes
    ([#259](https://github.com/Workday/canvas-tokens/pull/259))
    ([@RayRedGoose](https://github.com/RayRedGoose),
    [@mannycarrera4](https://github.com/mannycarrera4))

## 4.0.4

### Patch Changes

- ### Components

  - fix: Update caution color for brand border and fg
    ([#258](https://github.com/Workday/canvas-tokens/pull/258))
    ([@RayRedGoose](https://github.com/RayRedGoose),
    [@mannycarrera4](https://github.com/mannycarrera4))

## 4.0.3

### Patch Changes

- ### Components

  - chore: Disable CSS minification ([#253](https://github.com/Workday/canvas-tokens/pull/253))
    ([@sheelah](https://github.com/sheelah), Sheelah Brennan)
  - Docs: Update motion code example ([#256](https://github.com/Workday/canvas-tokens/pull/256))
    ([@sheelah](https://github.com/sheelah), Sheelah Brennan)
  - fix: Trigger Sync ([#257](https://github.com/Workday/canvas-tokens/pull/257))
    ([@RayRedGoose](https://github.com/RayRedGoose),
    [@mannycarrera4](https://github.com/mannycarrera4))

## 4.0.2

### Patch Changes

- ### Components

  - fix:Trigger Sync ([#252](https://github.com/Workday/canvas-tokens/pull/252))
    ([@RayRedGoose](https://github.com/RayRedGoose),
    [@mannycarrera4](https://github.com/mannycarrera4))

## 4.0.1

### Patch Changes

- ### Components

  - fix: Update doc for v4 upgrade ([#251](https://github.com/Workday/canvas-tokens/pull/251))
    ([@mannycarrera4](https://github.com/mannycarrera4), manuel.carrera)

## 4.0.0

### Major Changes

- ### Components

  - fix: Update release.yml to include permissions
    ([#228](https://github.com/Workday/canvas-tokens/pull/228))
    ([@mannycarrera4](https://github.com/mannycarrera4))
  - chore: Update main release workflow to be OIDC compliant
    ([#234](https://github.com/Workday/canvas-tokens/pull/234))
    ([@mannycarrera4](https://github.com/mannycarrera4), manuel.carrera)

  ### Dependencies

  - chore: Bump Storybook version for security
    ([#233](https://github.com/Workday/canvas-tokens/pull/233))
    ([@alanbsmith](https://github.com/alanbsmith), Alan Smith)

  ### Documentation

  - fix: Remove deprecated values from base tokens
    ([#221](https://github.com/Workday/canvas-tokens/pull/221))
    ([@mannycarrera4](https://github.com/mannycarrera4), manuel.carrera)
  - docs: Add documentation for custom Style Dictionary setup
    ([#236](https://github.com/Workday/canvas-tokens/pull/236))
    ([@RayRedGoose](https://github.com/RayRedGoose))

## 3.1.6

### Patch Changes

- ### Components

  - fix: Update release.yml to include permissions
    ([#228](https://github.com/Workday/canvas-tokens/pull/228))
    ([@mannycarrera4](https://github.com/mannycarrera4))

## 3.1.5

### Patch Changes

- ### Documentation

  - fix: Remove deprecated values from base tokens
    ([#221](https://github.com/Workday/canvas-tokens/pull/221))
    ([@mannycarrera4](https://github.com/mannycarrera4), manuel.carrera)

## 3.1.4

### Major Changes

- ### Components

  - fix: Update upgrade guide and storybook examples
    ([#249](https://github.com/Workday/canvas-tokens/pull/249))
    ([@mannycarrera4](https://github.com/mannycarrera4), manuel.carrera)

## 4.0.0-alpha.16

### Major Changes

- ### Components

  - fix: Update to use whole number values
    ([#250](https://github.com/Workday/canvas-tokens/pull/250))
    ([@RayRedGoose](https://github.com/RayRedGoose),
    [@mannycarrera4](https://github.com/mannycarrera4))

## 4.0.0-alpha.15

### Major Changes

- ### Documentation

  - docs: Add initial motion tokens docs ([#247](https://github.com/Workday/canvas-tokens/pull/247))
    ([@sheelah](https://github.com/sheelah), Copilot, Alan B Smith, Alan B Smith, Alan B Smith,
    Sheelah Brennan, Copilot, Alan B Smith)

## 4.0.0-alpha.14

### Major Changes

- ### Components

  - fix: Update breakpoints tokens and remove icon tokens
    ([#248](https://github.com/Workday/canvas-tokens/pull/248))
    ([@RayRedGoose](https://github.com/RayRedGoose),
    [@mannycarrera4](https://github.com/mannycarrera4))

## 4.0.0-alpha.13

### Major Changes

- ### Components

  - feat: Add motion tokens ([#245](https://github.com/Workday/canvas-tokens/pull/245))
    ([@RayRedGoose](https://github.com/RayRedGoose), [@sheelah](https://github.com/sheelah), Sheelah
    Brennan)

  ### Infrastructure

  - chore: Remove unused code ([#244](https://github.com/Workday/canvas-tokens/pull/244))
    ([@RayRedGoose](https://github.com/RayRedGoose))

## 4.0.0-alpha.12

### Major Changes

- ### Components

  - fix: Setup CI check to track removals
    ([#243](https://github.com/Workday/canvas-tokens/pull/243))
    ([@RayRedGoose](https://github.com/RayRedGoose),
    [@mannycarrera4](https://github.com/mannycarrera4))

## 4.0.0-alpha.11

### Major Changes

- ### Components

  - fix: Update fg info color ([#242](https://github.com/Workday/canvas-tokens/pull/242))
    ([@RayRedGoose](https://github.com/RayRedGoose),
    [@mannycarrera4](https://github.com/mannycarrera4))

## 4.0.0-alpha.10

### Major Changes

- ### Components

  - fix: Fix discrepancies ([#241](https://github.com/Workday/canvas-tokens/pull/241))
    ([@RayRedGoose](https://github.com/RayRedGoose),
    [@mannycarrera4](https://github.com/mannycarrera4), manuel.carrera,
    [@mannycarrera4](https://github.com/mannycarrera4), [@Copilot](https://github.com/Copilot))

## 4.0.0-alpha.9

### Major Changes

- ### Components

  - fix: Replace delete with unlink ([@mannycarrera4](https://github.com/mannycarrera4))

  ### Infrastructure

  - chore: Add script to verify tokens ([#240](https://github.com/Workday/canvas-tokens/pull/240))
    ([@RayRedGoose](https://github.com/RayRedGoose))

## 4.0.0-alpha.8

### Major Changes

- ### Components

  - fix: Update sys tokens to match the object structure
    ([#238](https://github.com/Workday/canvas-tokens/pull/238))
    ([@RayRedGoose](https://github.com/RayRedGoose),
    [@mannycarrera4](https://github.com/mannycarrera4), manuel.carrera)

## 4.0.0-alpha.7

### Major Changes

- ### Components

  - feat: Add alpha colors to base palette and new brand, surface, focus and shape tokens
    ([#237](https://github.com/Workday/canvas-tokens/pull/237))
    ([@RayRedGoose](https://github.com/RayRedGoose),
    [@mannycarrera4](https://github.com/mannycarrera4), manuel.carrera)

## 4.0.0-alpha.6

### Major Changes

- ### Infrastructure

  - fix: Fix deprecation label in objects
    ([#230](https://github.com/Workday/canvas-tokens/pull/230))
    ([@RayRedGoose](https://github.com/RayRedGoose))

## 4.0.0-alpha.5

### Major Changes

- ### Components

  - fix: Fix visual report to match new folder structure
    ([#235](https://github.com/Workday/canvas-tokens/pull/235))
    ([@RayRedGoose](https://github.com/RayRedGoose), [@Copilot](https://github.com/Copilot))

## 4.0.0-alpha.4

### Major Changes

- ### Components

  - fix: Update GettingStarted.mdx ([@mannycarrera4](https://github.com/mannycarrera4))
  - fix: Update GettingStarted.mdx ([@mannycarrera4](https://github.com/mannycarrera4))

## 4.0.0-alpha.3

### Major Changes

- ### Components

  - fix: Remove repository url ([@mannycarrera4](https://github.com/mannycarrera4))
  - fix: Remove provenance flag ([@mannycarrera4](https://github.com/mannycarrera4))
  - fix: Update package.json for prevenance ([@mannycarrera4](https://github.com/mannycarrera4))

## 4.0.0-alpha.2

### Major Changes

- ### Components

  - fix: Changes sizes to be xxl or xxs instead of number
    ([#225](https://github.com/Workday/canvas-tokens/pull/225))
    ([@RayRedGoose](https://github.com/RayRedGoose),
    [@mannycarrera4](https://github.com/mannycarrera4),
    [@mannycarrera4](https://github.com/mannycarrera4))
  - fix: Change contents permission from read to write
    ([#226](https://github.com/Workday/canvas-tokens/pull/226))
    ([@mannycarrera4](https://github.com/mannycarrera4))
  - fix: Remove npm registry and scope from release.yml
    ([@mannycarrera4](https://github.com/mannycarrera4))
  - fix: Test updated release ([@mannycarrera4](https://github.com/mannycarrera4))
  - fix: Update release.yml ([@mannycarrera4](https://github.com/mannycarrera4))
  - fix: Update release.yml ([@mannycarrera4](https://github.com/mannycarrera4))
  - fix: Update release.yml ([@mannycarrera4](https://github.com/mannycarrera4))
  - fix: Update release.yml ([@mannycarrera4](https://github.com/mannycarrera4))
  - fix: Update release.yml and revert to original state
    ([@mannycarrera4](https://github.com/mannycarrera4))
  - fix: Update package.json ([@mannycarrera4](https://github.com/mannycarrera4))

  ### Infrastructure

  - chore: Update release action to use OpenID Connect
    ([#223](https://github.com/Workday/canvas-tokens/pull/223))
    ([@alanbsmith](https://github.com/alanbsmith), Alan Smith)

  ### Try to add url registry and scope

  - fix: Add registry URL ([#227](https://github.com/Workday/canvas-tokens/pull/227))
    ([@mannycarrera4](https://github.com/mannycarrera4))

## 4.0.0-alpha.1

### Major Changes

- ### Components

  - fix: Add deprecated static tokens back in
    ([#202](https://github.com/Workday/canvas-tokens/pull/202))
    ([@RayRedGoose](https://github.com/RayRedGoose),
    [@mannycarrera4](https://github.com/mannycarrera4), manuel.carrera,
    [@mannycarrera4](https://github.com/mannycarrera4))
  - fix: Add value to deprecated dragon fruit to build correctly
    ([#216](https://github.com/Workday/canvas-tokens/pull/216))
    ([@RayRedGoose](https://github.com/RayRedGoose))
  - fix: Update comment ([@RayRedGoose](https://github.com/RayRedGoose))

  ### Documentation

  - docs: Token v3 announcement ([#194](https://github.com/Workday/canvas-tokens/pull/194))
    ([@RayRedGoose](https://github.com/RayRedGoose))
  - chore: Fix docs links ([#195](https://github.com/Workday/canvas-tokens/pull/195))
    ([@RayRedGoose](https://github.com/RayRedGoose))
  - docs: Fix inverse token ([#198](https://github.com/Workday/canvas-tokens/pull/198))
    ([@RayRedGoose](https://github.com/RayRedGoose))

  ### Infrastructure

  - fix: Fix value transforms ([#215](https://github.com/Workday/canvas-tokens/pull/215))
    ([@RayRedGoose](https://github.com/RayRedGoose))

  ### Tokens

  - feat: Sync tokens from canvas-tokens-studio
    ([#197](https://github.com/Workday/canvas-tokens/pull/197))
    ([@RayRedGoose](https://github.com/RayRedGoose)) The following tokens have been fixed to match a
    figma value:
    - : color alpha has been changed from to .
    - / / : base color has been changed from to .
    - / / / : base color has been changed from to .
    - / / : base color has been changed from to .
    - / / : base color has been changed from to
    - / : base color has been changed from to
  - fix: Update caution color mapping ([#200](https://github.com/Workday/canvas-tokens/pull/200))
    ([@RayRedGoose](https://github.com/RayRedGoose))
    - / : base color has been reverted from to
    - / : base color has been reverted from to

## 4.0.0-alpha.0

### Major Changes

- ### Components

  - feat: Add new base size and shape tokens
    ([#214](https://github.com/Workday/canvas-tokens/pull/214))
    ([@RayRedGoose](https://github.com/RayRedGoose))

## 3.0.0

### Major Changes

- ### Components

  - chore: Remove options ([@RayRedGoose](https://github.com/RayRedGoose))
  - chore: Set node var ([@RayRedGoose](https://github.com/RayRedGoose))
  - chore: Update release action ([@RayRedGoose](https://github.com/RayRedGoose))

## 3.0.0-alpha.21

### Major Changes

- ### Components

  - fix: Fix wording ([@RayRedGoose](https://github.com/RayRedGoose))

  ### Infrastructure

  - fix: Remove sync script ([#156](https://github.com/Workday/canvas-tokens/pull/156))
    ([@RayRedGoose](https://github.com/RayRedGoose))

## 3.0.0-alpha.20

### Major Changes

- ### Documentation

  - docs: Add js var names ([#191](https://github.com/Workday/canvas-tokens/pull/191))
    ([@RayRedGoose](https://github.com/RayRedGoose))

## 3.0.0-alpha.19

### Major Changes

- ### Components

  - feat: Sync tokens from canvas-tokens-studio
    ([#190](https://github.com/Workday/canvas-tokens/pull/190))
    ([@RayRedGoose](https://github.com/RayRedGoose))

## 3.0.0-alpha.18

### Major Changes

- ### Documentation

  - docs: Update base token section with deprecated
    ([#189](https://github.com/Workday/canvas-tokens/pull/189))
    ([@RayRedGoose](https://github.com/RayRedGoose))

## 3.0.0-alpha.17

### Major Changes

- ### Documentation

  - docs: Add llm txt file to overview page
    ([#187](https://github.com/Workday/canvas-tokens/pull/187))
    ([@RayRedGoose](https://github.com/RayRedGoose))

## 3.0.0-alpha.16

### Major Changes

- ### Documentation

  - docs: Add v3 Upgrade guide ([#184](https://github.com/Workday/canvas-tokens/pull/184))
    ([@RayRedGoose](https://github.com/RayRedGoose),
    [@mannycarrera4](https://github.com/mannycarrera4))

## 3.0.0-alpha.15

### Major Changes

- ### Components

  - feat: Sync tokens from canvas-tokens-studio
    ([#183](https://github.com/Workday/canvas-tokens/pull/183))
    ([@RayRedGoose](https://github.com/RayRedGoose))

## 3.0.0-alpha.13

### Major Changes

- ### Components

  - feat: Sync tokens from canvas-tokens-studio
    ([#181](https://github.com/Workday/canvas-tokens/pull/181))
    ([@RayRedGoose](https://github.com/RayRedGoose))

## 3.0.0-alpha.12

### Major Changes

- ### Components

  - fix: Fix transparent transform ([@RayRedGoose](https://github.com/RayRedGoose))

## 3.0.0-alpha.11

### Major Changes

- ### Components

  - chore: Sync tokens from canvas-tokens-studio
    ([#178](https://github.com/Workday/canvas-tokens/pull/178))
    ([@RayRedGoose](https://github.com/RayRedGoose))
  - fix: Update transparent descriptions ([@RayRedGoose](https://github.com/RayRedGoose))

## 3.0.0-alpha.10

### Major Changes

- ### Components

  - feat: Sync tokens from canvas-tokens-studio
    ([#176](https://github.com/Workday/canvas-tokens/pull/176))
    ([@RayRedGoose](https://github.com/RayRedGoose))

## 3.0.0-alpha.9

### Major Changes

- ### Components

  - feat: Sync tokens from canvas-tokens-studio
    ([#174](https://github.com/Workday/canvas-tokens/pull/174))
    ([@RayRedGoose](https://github.com/RayRedGoose),
    [@mannycarrera4](https://github.com/mannycarrera4))

## 3.0.0-alpha.8

### Major Changes

- ### Components

  - feat: Sync tokens from canvas-tokens-studio
    ([#173](https://github.com/Workday/canvas-tokens/pull/173))
    ([@RayRedGoose](https://github.com/RayRedGoose), manuel.carrera,
    [@mannycarrera4](https://github.com/mannycarrera4))

## 3.0.0-alpha.7

### Major Changes

- ### Web Tokens

  - fix: Filter action tokens from css files
    ([#171](https://github.com/Workday/canvas-tokens/pull/171))
    ([@mannycarrera4](https://github.com/mannycarrera4), manuel.carrera)

## 3.0.0-alpha.6

### Major Changes

- ### Components

  - feat: Deprecate old fruit based tokens and map them to new color palette value
    ([#159](https://github.com/Workday/canvas-tokens/pull/159))
    ([@mannycarrera4](https://github.com/mannycarrera4), manuel.carrera,
    [@alanbsmith](https://github.com/alanbsmith), [@RayRedGoose](https://github.com/RayRedGoose))
    We've deprecated the fruit based color tokens and provided a mapping to new base tokens for the
    new color palette. In the docs, we provide a mapping of the new CSS token and JS token.

## 3.0.0-alpha.5

### Major Changes

- ### Components

  - chore: Sync tokens from canvas-tokens-studio
    ([@mannycarrera4](https://github.com/mannycarrera4))
  - feat: Sync tokens from canvas-tokens-studio ([@mannycarrera4](https://github.com/mannycarrera4))

## 3.0.0-alpha.4

### Major Changes

- ### Components

  - fix: Update red base color to be 600 ([@mannycarrera4](https://github.com/mannycarrera4))

## 3.0.0-alpha.3

### Major Changes

- ### Components

  - feat: Sync tokens from canvas-tokens-studio
    ([#163](https://github.com/Workday/canvas-tokens/pull/163))
    ([@RayRedGoose](https://github.com/RayRedGoose))

## 3.0.0-alpha.2

### Major Changes

- ### Tokens

  - fix: Fix transparent values ([#162](https://github.com/Workday/canvas-tokens/pull/162))
    ([@RayRedGoose](https://github.com/RayRedGoose)) values with opacity 0 have been changed to
    'transparent' value in css.

## 3.0.0-alpha.1

### Major Changes

- ### Components

  - chore: Skip release on chore commits ([@RayRedGoose](https://github.com/RayRedGoose))
  - fix: Return default token for fg critical ([@RayRedGoose](https://github.com/RayRedGoose))
  - fix: Fix release script ([@RayRedGoose](https://github.com/RayRedGoose))

## 3.0.0-alpha.0

### Major Changes

- ### Components

  - chore: Fix release ([@RayRedGoose](https://github.com/RayRedGoose))
  - chore: Use npm tokens ([@RayRedGoose](https://github.com/RayRedGoose))

  ### Infrastructure

  - chore: Add updated release action ([#145](https://github.com/Workday/canvas-tokens/pull/145))
    ([@RayRedGoose](https://github.com/RayRedGoose), Raisa Primerova)

  ### Tokens

  - chore: Sync tokens from canvas-tokens-studio
    ([#151](https://github.com/Workday/canvas-tokens/pull/151))
    ([@RayRedGoose](https://github.com/RayRedGoose)) Alpha version of new color tokens.

## 2.1.1

### Patch Changes

- **Infrastructure**

  - chore: Remove parser ([#139](https://github.com/Workday/canvas-tokens/pull/139))
    ([@RayRedGoose](https://github.com/RayRedGoose))

## 2.1.0

### Minor Changes

- **Infrastructure**

  - fix: Fix issue with layer opacity presenting in json
    ([#135](https://github.com/Workday/canvas-tokens/pull/135))
    ([@RayRedGoose](https://github.com/RayRedGoose), Raisa Primerova)

  **Web Tokens**

  - chore: Sync Tokens Studio config 🤖 ([#137](https://github.com/Workday/canvas-tokens/pull/137))
    ([@RayRedGoose](https://github.com/RayRedGoose)) We've added new `action` tokens to brand. While
    these tokens are available, limit their use and in most cases the default brand tokens should be
    used for theming.

    - `brand.action.lightest`
    - `brand.action.light`
    - `brand.action.base`
    - `brand.action.dark`
    - `brand.action.darkest`
    - `brand.action.accent`

## 2.0.2

### Patch Changes

- **Documentation**

  - docs: Add Version Support SLA ([#123](https://github.com/Workday/canvas-tokens/pull/123))
    ([@alanbsmith](https://github.com/alanbsmith))

  **Web Tokens**

  - fix(web): Fix type and breakpoints tokens
    ([#124](https://github.com/Workday/canvas-tokens/pull/124))
    ([@RayRedGoose](https://github.com/RayRedGoose), Raisa Primerova) Type tokens have been fixed to
    refer to system font tokens instead of base. Breakpoints tokens have been fixed to have px value
    instead of rem.

## 2.0.1

### Patch Changes

- **Web Tokens**

  - fix: Fix type file generation to export types instead of declarations
    ([#120](https://github.com/Workday/canvas-tokens/pull/120))
    ([@RayRedGoose](https://github.com/RayRedGoose)) Type generation has been updated to fix a type
    issue happening for user who doesn't use `--skipLibCheck`. Now generated type files contains
    types (`export declare const cinnamon100: "--cnvs-base-palette-cinnamon-100";`) instead of value
    declarations
    (`export declare const cinnamon100 = "--cnvs-base-palette-cinnamon-100" as const;`).

## 2.0.0

### Major Changes

- **Web Tokens**

  - chore: Sync tokens and update SD config to handle new changes
    ([#115](https://github.com/Workday/canvas-tokens/pull/115))
    ([@alanbsmith](https://github.com/alanbsmith), [@RayRedGoose](https://github.com/RayRedGoose))
    `⚠️ BREAKING CHANGES:`

    - `color.bg.positive.soft` has been renamed to `color.bg.positive.softer` for consistency.
    - Figma specific tokens: `typescale`, `level`, `shadow` has been excluded from base web tokens.
    - Depth token values has been updated from the base token reference to raw value.

    Other Changes:

    - JSDoc has been updated to include the base token info

## 1.3.1

### Patch Changes

- **Documentation**

  - docs: Add system color stories ([#102](https://github.com/Workday/canvas-tokens/pull/102))
    ([@alanbsmith](https://github.com/alanbsmith))

  **Infrastructure**

  - chore: Add workflow for project board
    ([#104](https://github.com/Workday/canvas-tokens/pull/104))
    ([@jaclynjessup](https://github.com/jaclynjessup))
  - chore: Add Figma-only tokens to filter out
    ([#108](https://github.com/Workday/canvas-tokens/pull/108))
    ([@RayRedGoose](https://github.com/RayRedGoose)) Sync script has been updated by adding
    Figma-only token to filter. This change will exclude Figma-only tokens from the web token json.
  - chore: Update Style Dictionary transform
    ([#110](https://github.com/Workday/canvas-tokens/pull/110))
    ([@RayRedGoose](https://github.com/RayRedGoose)) Bug fixing of generating wrong value for colors
    with alpha and replacing transparent colors by `transparent` value. New transforms has been
    added to handle text values of `font-weight` and px values of `line-height`. Transforms for
    `font-family` and `letter-spacing` have been updated to support different token types, transform
    for `flatten-rgba` has been updated to handle spaces and percentage alpha.
  - chore: Sync Tokens Studio config 🤖 ([#112](https://github.com/Workday/canvas-tokens/pull/112))
    ([@alanbsmith](https://github.com/alanbsmith), [@RayRedGoose](https://github.com/RayRedGoose))
    Incorrect value of `sys.color.static.orange.default` token has been changed to the correct
    `cantaloupe.400`. Token Studio structure has been updated for Figma only (types and
    `font-weight`, `line-height` values changes).

## 1.3.0

### Minor Changes

- **Infrastructure**

  - chore: Add transform to handle opacity as percentage
    ([#100](https://github.com/Workday/canvas-tokens/pull/100))
    ([@RayRedGoose](https://github.com/RayRedGoose))

  **Other**

  - feat: Add missing system color tokens ([@alanbsmith](https://github.com/alanbsmith))

## 1.2.0

### Minor Changes

- **Infrastructure**

  - chore: Fix tokens-config sync script ([@alanbsmith](https://github.com/alanbsmith))

  **Other**

  - chore: Retry 1.1.1 release ([@alanbsmith](https://github.com/alanbsmith))
  - chore: Fix forward-merge action ([@alanbsmith](https://github.com/alanbsmith))

## 1.1.1

### Patch Changes

- **Infrastructure**

  - chore: Add Token Studio sync action ([#85](https://github.com/Workday/canvas-tokens/pull/85))
    ([@alanbsmith](https://github.com/alanbsmith))
  - chore: Bump actions/checkout to v4 ([#89](https://github.com/Workday/canvas-tokens/pull/89))
    ([@alanbsmith](https://github.com/alanbsmith))
  - chore: Update Release Automation ([#91](https://github.com/Workday/canvas-tokens/pull/91))
    ([@alanbsmith](https://github.com/alanbsmith))

## 1.1.0

### Minor Changes

- **Infrastructure**

  - chore: Update build and release scripts
    ([#72](https://github.com/Workday/canvas-tokens/pull/72))
    ([@alanbsmith](https://github.com/alanbsmith))
  - feat: Add skip condition to forward merge
    ([#74](https://github.com/Workday/canvas-tokens/pull/74))
    ([@RayRedGoose](https://github.com/RayRedGoose))

  **Other**

  - chore: Sync Tokens Studio config 🤖 ([#79](https://github.com/Workday/canvas-tokens/pull/79))
    ([@alanbsmith](https://github.com/alanbsmith), [@RayRedGoose](https://github.com/RayRedGoose),
    [@mannycarrera4](https://github.com/mannycarrera4))

## 1.0.2

### Patch Changes

- **Infrastructure**

  - fix: Fix release script ([#70](https://github.com/Workday/canvas-tokens/pull/70))
    ([@alanbsmith](https://github.com/alanbsmith))

## 1.0.1

### Patch Changes

- **Documentation**

  - docs: Fix Getting Started doc ([@alanbsmith](https://github.com/alanbsmith))
  - docs: Add consumer documentation ([#60](https://github.com/Workday/canvas-tokens/pull/60))
    ([@alanbsmith](https://github.com/alanbsmith))
  - docs: Fix broken doc link ([@alanbsmith](https://github.com/alanbsmith))
  - docs: Add contributing doc to Storybook ([@alanbsmith](https://github.com/alanbsmith))

  **Infrastructure**

  - fix: Update release action ([#59](https://github.com/Workday/canvas-tokens/pull/59))
    ([@RayRedGoose](https://github.com/RayRedGoose))
  - feat: Add forward-merge action ([#67](https://github.com/Workday/canvas-tokens/pull/67))
    ([@RayRedGoose](https://github.com/RayRedGoose))

  **Web Documentation**

  - fix: Fix JS Doc comment and value order
    ([#62](https://github.com/Workday/canvas-tokens/pull/62))
    ([@RayRedGoose](https://github.com/RayRedGoose))

## 1.0.0

### Major Changes

- **Other**

  - chore: Migrate from npm to yarn ([#40](https://github.com/Workday/canvas-tokens/pull/40))
    ([@alanbsmith](https://github.com/alanbsmith), Raisa Primerova)
  - chore: Add yarn.lock ([@alanbsmith](https://github.com/alanbsmith))
  - chore: Remove Storybook composition ([@alanbsmith](https://github.com/alanbsmith))
  - chore: Update merge workflow action ([@alanbsmith](https://github.com/alanbsmith))
  - chore: Update Storybook preview ([@alanbsmith](https://github.com/alanbsmith))
  - chore: Update merge.yml ([@alanbsmith](https://github.com/alanbsmith))
  - fix: Fix token-sync utils ([#52](https://github.com/Workday/canvas-tokens/pull/52))
    ([@alanbsmith](https://github.com/alanbsmith))

  **Documentation**

  - chore: Add Storybook and Chromatic ([#43](https://github.com/Workday/canvas-tokens/pull/43))
    ([@alanbsmith](https://github.com/alanbsmith))
  - docs: Fix computed value bug in docs ([@alanbsmith](https://github.com/alanbsmith))
  - docs: Update Contributing guidelines ([#49](https://github.com/Workday/canvas-tokens/pull/49))
    ([@alanbsmith](https://github.com/alanbsmith))

  **Infrastructure**

  - chore: Sync Tokens Studio config 🤖 ([#50](https://github.com/Workday/canvas-tokens/pull/50))
    ([@alanbsmith](https://github.com/alanbsmith), [@RayRedGoose](https://github.com/RayRedGoose))
  - feat: Update configurations to improve DX
    ([#53](https://github.com/Workday/canvas-tokens/pull/53))
    ([@RayRedGoose](https://github.com/RayRedGoose), [@alanbsmith](https://github.com/alanbsmith))
  - feat: Update changelog generator ([#54](https://github.com/Workday/canvas-tokens/pull/54))
    ([@RayRedGoose](https://github.com/RayRedGoose))

## 0.1.6

### Patch Changes

- **Other**

  - feat(web): Make type definitions of objects static
    ([#42](https://github.com/Workday/canvas-tokens/pull/42))
    ([@NicholasBoll](https://github.com/NicholasBoll), [@alanbsmith](https://github.com/alanbsmith))

  **Web Infrastructure**

  - chore(web): Remove publish on push ([#37](https://github.com/Workday/canvas-tokens/pull/37))
    ([@RayRedGoose](https://github.com/RayRedGoose))

## 0.1.5

### Patch Changes

- **Web Infrastructure**

  - feat(web): Add GH release step to release action
    ([#35](https://github.com/Workday/canvas-tokens/pull/35))
    ([@RayRedGoose](https://github.com/RayRedGoose))

## 0.1.4

### Patch Changes

- **Web Infrastructure**

  - fix(web): Update release job ([#33](https://github.com/Workday/canvas-tokens/pull/33))
    ([@RayRedGoose](https://github.com/RayRedGoose))

## 0.1.3

### Patch Changes

- **Web Infrastructure**

  - fix(web): Fix letter-spacing transformer
    ([#25](https://github.com/Workday/canvas-tokens/pull/25))
    ([@alanbsmith](https://github.com/alanbsmith))

## 0.1.2

### Patch Changes

- **Other**

  - chore: Add changesets ([#10](https://github.com/Workday/canvas-tokens/pull/10))
    ([@alanbsmith](https://github.com/alanbsmith))
  - chore: Initial release ([@alanbsmith](https://github.com/alanbsmith))
  - fix: Update canvas-tokens-web exports ([@alanbsmith](https://github.com/alanbsmith))
  - feat: Add automerge workflow ([#17](https://github.com/Workday/canvas-tokens/pull/17))
    ([@RayRedGoose](https://github.com/RayRedGoose))

  **Web Infrastructure**

  - fix(web): Fix the common-js module path
    ([#20](https://github.com/Workday/canvas-tokens/pull/20))
    ([@NicholasBoll](https://github.com/NicholasBoll))
  - feat(web): Add release action ([#32](https://github.com/Workday/canvas-tokens/pull/32))
    ([@RayRedGoose](https://github.com/RayRedGoose), [@alanbsmith](https://github.com/alanbsmith))

## 0.1.1

### Patch Changes

- Updating package exports to include our stylesheets

## 0.1.0

### Minor Changes

- Initial release of @workday/canvas-tokens-web
