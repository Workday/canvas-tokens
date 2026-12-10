---
summary: Start here. What the cortex holds, where everything else lives, and how to keep it current.
updated: 2026-12-10
---

# The cortex

The cortex holds the **why** behind canvas-tokens: why it's built this way, why the work is in this order, and what's still undecided. It's for a session that needs to plan or discuss the project, not change code. Read this page, then open only the files you need. Don't grep the repo first.

## Where things live

| You need                                 | Look in                                                                  |
| ---------------------------------------- | ------------------------------------------------------------------------ |
| What we're building, goals and non-goals | Not written down yet (see [open-questions.md](open-questions.md)) |
| What's planned, in progress or done      | GitHub issues and pull requests, read live (below)                       |
| How to change the code, commands, layout | AGENTS.md, which points to MAINTAINING.md |
| How to write an issue, commit or PR      | CONTRIBUTING.md, "Creating an Issue" and the sections after "Making Updates" |
| Which versions are supported             | README.md, "Version Support"                                             |
| What shipped in each release             | `packages/canvas-tokens-web/CHANGELOG.md`                                |
| Why something is the way it is           | [decisions/](decisions/) in this folder; list them with `npx repo-cortex@0.2 list --decisions` |
| What's undecided or deferred             | [open-questions.md](open-questions.md)      |
| Where things stand right now             | [now.md](now.md)                            |
| The project's own jargon                 | [glossary.md](glossary.md)                  |
| Other projects, and what's private       | [related-projects.md](related-projects.md)  |

## Reading live status

The cortex never copies a status (open, closed, in progress, who's on it), so it can't go stale here. Read statuses where they live.

```bash
gh issue list --repo Workday/canvas-tokens --state open --limit 50
gh pr list --repo Workday/canvas-tokens --state merged --limit 20
```

## Files

| File                                       | Holds                                                                                                     |
| ------------------------------------------ | --------------------------------------------------------------------------------------------------------- |
| [now.md](now.md)                           | The current focus and why it's the focus. Rewritten often, so check its `updated:` date before trusting it. |
| [open-questions.md](open-questions.md)     | Undecided and deferred questions, each with what would reopen it.                                         |
| [decisions/](decisions/)                   | One file per decision: what was chosen, what else was weighed, and why.                                   |
| [glossary.md](glossary.md)                 | The project's jargon.                                                                                     |
| [related-projects.md](related-projects.md) | The projects around this one, which are private, and what's fine to say about each in public.             |

To see every decision at once, read each one's summary and status instead of opening the files:

```bash
npx repo-cortex@0.2 list
```

## Keeping it current

- **A decision's text is never edited.** Record a change of mind as a new decision with `supersedes:` (`npx repo-cortex@0.2 decision "<title>" --supersedes <number>`). Only two things on an old decision may change: typo fixes, and its front matter, where it gets `status: superseded` and `superseded-by:` once the new decision is accepted.
- **Every other file is rewritten in place.** Update its `updated:` date. Git history is its record of changes.
- **Undecided goes in open-questions.md.** When a question is settled, write the decision and delete the entry.
- **Never invent a reason.** If nobody knows why something was chosen, the decision says so, or the question goes in open-questions.md.
- **At the end of a session**, update `now.md` if the focus moved, add a line to the milestone's log, and write any decision you made as `status: proposed`. Only the owner sets `accepted`.
- **Keep files short.** Link to the issue, PR or doc that has the detail instead of repeating it.
- **This repo is public.** Write nothing here you wouldn't put in a PR description. Check [related-projects.md](related-projects.md) before you describe another project.
- **Check it.** `npx repo-cortex@0.2 check` finds broken links, moved paths, missing front matter and a stale `now.md`.

### Front matter

Every file starts with `summary:` (one line, so a session can choose a file without opening it) and `updated:` (YYYY-MM-DD). A decision also has:

- `status:` `proposed`, `accepted`, `superseded` or `rejected`. A session that writes a decision leaves it `proposed`; the owner accepts or rejects it.
- `date:` the day it was decided.
- `decided-by:` `owner` when the owner chose and gave the reason, or `owner, on a recommendation` when the owner accepted another person's recommendation and reason.
- Where they apply: `supersedes:` and `superseded-by:`, quoted (`"0007"`) so the number keeps its zeros, and `links:`.
