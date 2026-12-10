# Contributing

Whether you're a first-time contributor or need a refresher, this guide will walk you through the process of making a contribution.

## First-Time Contributions

If you're a first-time contributor, welcome! We use the
["good first issue" label](https://github.com/workday/canvas-tokens/labels/good%20first%20issue)
to identify issues that you can pick up any time. If the issue is unclear, feel free to reach out in
our #canvas-kit-contrib Slack channel. We're happy to help you get started! If there are no
`good first issue`s, we always appreciate documentation updates. If our docs are unclear,
incomplete, or incorrect, you can submit a pull request to make an update. If you'd like to work on
something else, please reach out in our #canvas-kit-contrib Slack channel, and we'll help you find
something. Please read our contribution guidelines below for more detailed information on making a
contribution.

## How to Contribute

To make a contribution, you'll need to find or create an issue, fork the repo, make updates, and submit a PR. That can feel like a lot, but this guide will give you step-by-step directions.

### Finding an Issue

You can find all the issues for this repository in our
[GitHub Issues](https://github.com/workday/canvas-tokens/issues).

### Creating an Issue

If you find something you'd like added, feel free to
[create an issue](https://github.com/workday/canvas-tokens/issues/new/choose), but please be
sure to [review existing issues](https://github.com/workday/canvas-tokens/issues) first to
reduce duplicates. See [Issues](#issues) for the issue types.

### Forking the Repo

Once you have an issue, you're ready to start working your contribution! If this is your first contribution, you'll need to fork this repo. You can either do this through GitHub's UI or the [`gh` CLI](https://cli.github.com/manual/gh_repo_fork).

```sh
gh repo fork Workday/canvas-tokens
```

Once forked, you can clone it locally, and set upstream and set your remotes

```sh
# clone the repo
gh repo clone Workday/canvas-tokens
# change the directory
cd canvas-tokens
# rename the origin remote to upstream
git remote rename origin upstream
# set the origin remote to your fork
git remote add origin git@github.com:[your-username]/canvas-tokens.git
```

### Making Updates

Before making updates, be sure you're up to date with the latest base branch and have updated your dependencies. Pick the base branch from [Branching](#branching). Below, we're pulling from the latest upstream `main` and updating dependencies. The [README Quick Start](https://github.com/Workday/canvas-tokens/blob/main/README.md#quick-start) covers the Node version and the build and test commands.

```sh
# pull the latest updates from the main branch
git pull upstream main
# install dependencies
yarn install
```

Now you're ready to create a new branch with a short, descriptive kebab-case name.

```sh
git checkout -b fix-root-tokens
```

Now you're ready to make your updates! Please keep changes relevant to the issue being resolved. This streamlines the review process and creates fewer opportunities for error. As you're making changes, consider whether you should include updates to documentation and tests.

### Committing Changes

Once you complete your changes, you're ready to commit! Follow the message format in [Commits](#commits). In the example below, we're committing a non-breaking patch update.

```sh
# stage your changes
git add .
# create a commit
git commit -m "fix: Fix root tokens to be default in JS"
# push your changes
git push
```

### Submitting a Pull Request

After committing your changes, you can push them up and create a pull request. You can either create a PR in [GitHub's UI](https://github.com/Workday/canvas-tokens/pulls) or [the `gh` CLI](https://cli.github.com/manual/gh_pr_create). When creating a PR, please allow edits by maintainers, so we can add small nits and suggestions as we review.

```sh
gh pr create
```

If you'd like early feedback, please create a draft PR. And when you're ready for review, add a `ready for review` label. We triage open pull requests daily and assign owners to ensure they move along in a timely manner. Once the CI checks pass and changes are approved, we'll merge your branch and create a new release, if needed. [Pull Requests](#pull-requests) lists the checks and labels.

### Thank You!

We know contributions can feel intimidating, especially first one, and really appreciate your support.

## Branching

- Use a short, descriptive kebab-case branch name, for example `legacy-css-files` or `fix-tokens`.
- Pick the base branch by the release the change belongs in:

| Base branch        | Use for                                              | Pushes publish     |
| ------------------ | ---------------------------------------------------- | ------------------ |
| `main`             | Fixes and features for the current major version     | `latest` release   |
| `prerelease/minor` | Work staged for the next minor version               | `beta` prerelease  |
| `prerelease/major` | Breaking changes and work for the next major version | `alpha` prerelease |

- `main` is protected: a pull request needs one approval from `@workday/canvas-engineering` and
  passing required checks (`build`, `check`, `visual-test` and `UI Tests`). Regular pull requests
  are squash-merged by convention (merge commits remain enabled for forward-merge pull requests).
- After each push to `main`, the
  [forward-merge workflow](https://github.com/Workday/canvas-tokens/blob/main/.github/workflows/forward-merge.yml)
  merges `main` into `prerelease/major`. When it can't merge cleanly, it opens a
  `merge/main-into-prerelease/major` pull request with instructions. That pull request merges with a
  merge commit, not a squash.

## Commits

- Use [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/) with a sentence-case
  subject and no scope: `feat: Add system duration motion tokens`,
  `fix: Fix root tokens to be default in JS`, `docs: Add upgrade guide v5`,
  `chore: Upgrade packages`.
- A commitlint `commit-msg` hook checks every commit. `yarn commit` opens a guided prompt if you
  prefer.
- Regular pull requests are squash-merged, so the pull request title becomes the commit on the base
  branch. Give the title the same format. A `feat:` or `fix:` title publishes a release when it
  merges (see [Releases](#releases)); use `docs:` or `chore:` for changes that should not publish.

## Pull Requests

- Fill in the
  [pull request template](https://github.com/Workday/canvas-tokens/blob/main/.github/PULL_REQUEST_TEMPLATE.md).
  Its Summary, Release Category and Release Note sections become the release notes. Don't add
  changeset files.
- Required checks on `main` come from the
  [Pull Request workflow](https://github.com/Workday/canvas-tokens/blob/main/.github/workflows/pull-request.yml)
  and Chromatic: `build` (`yarn build:tokens` and `yarn build-storybook`), `check` (`yarn lint`,
  `yarn build:tokens`, `yarn typecheck`, `yarn test`), `visual-test` and `UI Tests`. Review visual
  changes in the Chromatic build linked from the pull request.
- CODEOWNERS requests a review from `@workday/canvas-engineering`; one approval is required.
- Labels:
  - `ready for review` starts the CodeRabbit review. Draft pull requests and pull requests without
    the label are skipped.
  - `automerge` turns on auto-merge, so the pull request merges once checks pass and it is approved.
- Before writing or reviewing code, read
  [CODING_STANDARDS.md](https://github.com/Workday/canvas-tokens/blob/main/CODING_STANDARDS.md).

## Issues

Use one of the [issue templates](https://github.com/workday/canvas-tokens/issues/new/choose):

| Template      | Use for                                  | Label         |
| ------------- | ---------------------------------------- | ------------- |
| 🐛 Bug report | Something isn't working                  | `bug`         |
| 🚀 Feature    | A new token, output format or capability | `enhancement` |
| 💡 Suggestion | An idea or improvement to discuss        | `enhancement` |
| 🤔 Question   | A question about using the tokens        | `question`    |
| 🔍 Spike      | A technical exploration                  | `spike`       |

New and reopened issues are added to the
[Canvas Kit project board](https://github.com/orgs/Workday/projects/4) with the status 🆕 New, and
closed issues move to ✅ Done
([project automations](https://github.com/Workday/canvas-tokens/blob/main/.github/workflows/project-automations.yml)).
Issues labeled `good first issue` are open for first-time contributors.

## Releases

Releases are automated. When a pull request with a `feat:` or `fix:` title merges to `main` or a
`prerelease/*` branch, `@workday/canvas-tokens-web` is published to npm. Maintainers can find the
details in
[MAINTAINING.md](https://github.com/Workday/canvas-tokens/blob/main/MAINTAINING.md#publishing).
