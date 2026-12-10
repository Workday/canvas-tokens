---
summary: The categorical chart color scale has 12 colors for the Sana theme; consumers loop it when they need more.
status: proposed
date: 2026-12-09
decided-by: owner
updated: 2026-12-10
links: ["#401"]
---

# 0010: Categorical chart scale reduced from 16 to 12 colors

**Decision:** The chart color tokens follow a new Sana-theme scale of 12 colors, down from 16. When a chart needs more series, it loops the scale.

**Why:** The chart tokens were newly added and had never been properly reviewed. This time the scale was aligned with Sana and its structure reviewed to match. The looping guidance is from PR #401's release note.

**Weighed:** Not recorded.

**Consequences:** Consumers using the last four colors lose them in v5.2.
