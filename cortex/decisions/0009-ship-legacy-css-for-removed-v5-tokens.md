---
summary: Tokens removed in v5 are still published as separate legacy CSS files for older Canvas Kit consumers.
status: proposed
date: 2026-12-04
decided-by: owner, on a recommendation
updated: 2026-12-10
links: ["#399"]
---

# 0009: Publish legacy CSS for tokens removed in v5

**Decision:** The CSS variables removed in v5 are kept in a separate `legacy` folder of CSS files (`base`, `brand`, `system`).

**Why:** To support Canvas Kit consumers on versions before v14, per the PR's release note.

**Weighed:** Not recorded. Backporting to an older major conflicts with the latest-major-only support policy (README), so a separate folder was the route taken.

**Consequences:** v5 can remove tokens without stranding older Canvas Kit consumers. The legacy files can be dropped once the platform drops support for older Canvas Kit versions (see open-questions.md).
