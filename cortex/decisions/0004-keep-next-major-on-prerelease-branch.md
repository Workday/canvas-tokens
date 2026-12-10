---
summary: Current major lives on main; next major (and minor) work lives on long-lived prerelease branches that main is merged into.
status: proposed
date: 2025-09-10
decided-by: owner
updated: 2026-12-10
links: ["CONTRIBUTING.md", ".github/workflows/forward-merge.yml"]
---

# 0004: Develop the next major on `prerelease/major`

**Decision:** Contributors working on the current major target `main`. Work for the next major targets `prerelease/major`; there is also a `prerelease/minor` branch. A forward-merge workflow fast-forwards `prerelease/major` from `main` when it can, and `main` is merged in by hand otherwise.

**Why:** One branch keeps all changes for a new version in one place, with CI set up for alpha releases.

**Weighed:** Not recorded.

**Consequences:** Every fix on `main` has to reach `prerelease/major`, which is why history is full of "Merge branch 'main' into prerelease/major". Only the latest major gets patches (README, "Version Support").
