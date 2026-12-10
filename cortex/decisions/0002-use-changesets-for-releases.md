---
summary: Versioning and changelogs run on Changesets, so each PR declares its release impact.
status: proposed
date: 2023-09-05
decided-by: owner, on a recommendation
updated: 2026-12-10
links: ["#10", ".changeset/config.json"]
---

# 0002: Use Changesets for versioning and releases

**Decision:** Package versions and changelogs are produced by Changesets (`.changeset/config.json`, `yarn release` runs `changeset publish`).

**Why:** Reason not recorded. Added in PR #10, right before the first release (2023-09-04).

**Weighed:** Not recorded.

**Consequences:** Releases of `@workday/canvas-tokens-web` are cut by CI commits titled "chore: Release ... [ci skip]". PR descriptions carry a release category and note that feed the changelog (see `MAINTAINING.md`).
