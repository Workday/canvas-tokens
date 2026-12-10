---
summary: Tokens are authored as DTCG JSON synced from Figma variables, as part of an infrastructure rework.
status: proposed
date: 2026-09-11
decided-by: owner
updated: 2026-12-10
links: ["#350", "#353", "MAINTAINING.md"]
---

# 0006: DTCG tokens synced from Figma are the source

**Decision:** Token definitions live in `packages/canvas-tokens/src/tokens/dtcg/`, synced from Figma by the `figma-sync.yml` workflow (`fetch-tokens`, `parse-tokens` scripts) and built into CSS and JS.

**Why:** To unify token structure across all design system rules. Keeping the Tokens Studio sync took too many steps, so the team dropped Tokens Studio. PR #350 calls this an infrastructure rework (issue #353).

**Weighed:** The earlier Tokens Studio sync. It lost on the number of steps it needed.

**Consequences:** Issue #356 asks to document the new sync process further.
