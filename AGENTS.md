# Agent instructions

## The cortex

For planning or "why" questions, start at `cortex/README.md` and open only the files it points to; don't grep the repo first. At the end of a session, update `cortex/now.md` if the focus moved, add a line to the milestone's log in `cortex/milestones/` if there is one, and record any decision you made in `cortex/decisions/` as `status: proposed` (`npx repo-cortex@0.2 decision "<title>"`). Run `npx repo-cortex@0.2 check` after editing the cortex.

## Changing the code

See `MAINTAINING.md` for setup, building tokens (`yarn build:tokens`), tests (`yarn test`) and releases, and `CONTRIBUTING.md` for issues, commits and PRs.
