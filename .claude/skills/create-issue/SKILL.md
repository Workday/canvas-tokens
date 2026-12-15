---
name: create-issue
description:
  Draft and file an issue in Workday/canvas-tokens and add it to the Canvas Kit project board. Use
  when the user asks to create, file or log an issue, bug, feature, suggestion, question or spike.
---

# create-issue

Host: `github.com` Repo: `Workday/canvas-tokens` Board:
[Canvas Kit](https://github.com/orgs/Workday/projects/4), project `4` (owner `Workday`)

Preflight: `gh auth status --hostname github.com` must list the `repo` and `project` scopes. If not,
run `gh auth refresh --hostname github.com --scopes repo,project`.

1. Pick the type and draft the title and body from its template in `.github/ISSUE_TEMPLATE/`:

| Type       | Template        | Label         |
| ---------- | --------------- | ------------- |
| bug        | `bug.md`        | `bug`         |
| feature    | `feature.md`    | `enhancement` |
| suggestion | `suggestion.md` | `enhancement` |
| question   | `question.md`   | `question`    |
| spike      | `spike.md`      | `spike`       |

Keep the template's headings and drop its HTML comments. The title is a short sentence; it doesn't
need a type prefix.

2. Show the draft and wait for approval. Do not post before approval.
3. Write the approved body to a temporary file and run:

```bash
bash .claude/skills/create-issue/create-issue.sh \
  --host github.com --repo Workday/canvas-tokens \
  --project 4 --project-owner Workday \
  --title "<title>" --body-file <file> \
  --label "<label>" \
  --field "Project=Canvas Tokens" \
  --field "Status=🆕 New"
```

Field defaults by type: every type gets `Project=Canvas Tokens` and `Status=🆕 New`. Leave Priority,
Triage and Sprint for the team's triage. Add `--field "Priority=<option>"` only when the user gives
a priority (`🌋 Urgent`, `🏔 High`, `🏕 Medium`, `🏝 Low`).

The script warns and skips a field or option that doesn't exist on the board, and still prints the
issue URL if the board step fails.

4. Return the issue URL.
