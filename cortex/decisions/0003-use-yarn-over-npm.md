---
summary: The repo moved from npm to yarn (with a committed yarn.lock) in October 2023.
status: proposed
date: 2023-10-10
decided-by: owner, on a recommendation
updated: 2026-12-10
links: ["#40"]
---

# 0003: Use yarn, not npm

**Decision:** Dependencies are installed and scripts run with yarn; `yarn.lock` is committed. npm is not used for installs.

**Why:** Reason not recorded. Migrated in PR #40, about five weeks after the first release.

**Weighed:** npm, the previous setup. Other reasons not recorded.

**Consequences:** `MAINTAINING.md` and `package.json` scripts assume yarn. Open issue #295 notes the release script pins npm separately.
