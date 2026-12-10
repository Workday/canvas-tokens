---
summary: The why behind the project lives in cortex/, as plain Markdown in the repo, read on demand by planning sessions.
status: proposed
decided-by: owner, on a recommendation
date: 2026-12-10
updated: 2026-12-10
links: ["README.md"]
---

# 0001: Keep the project's why in a cortex

**Decision:** a `cortex/` folder at the repo root holds the reasons behind the project: decisions and why they were made, open questions, why each milestone exists, and where things stand. Statuses stay in the tracker, which the cortex reads live. Instructions for changing the code stay in the agent instructions file, which points here.

**Why:** a fresh planning session shouldn't need re-briefing, and the code and tracker say what and when but rarely why. A small folder read on demand costs nothing in a session that's only changing code, and plain files in git are reviewed, versioned and searched like everything else.

**Weighed:** putting the reasons in the agent instructions file, which loads in every session and would grow with every decision; and a wiki or docs site, which sits outside code review and drifts from the code.

**Consequences:** sessions that plan start at `cortex/README.md`. Each session that moves the focus or makes a decision updates the cortex before it ends, and `npx repo-cortex@0.2 check` keeps it honest.
