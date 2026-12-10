---
summary: Deprecated tokens keep resolving to their old values so upgrading is not a visual break.
status: proposed
date: 2026-01-28
decided-by: owner, on a recommendation
updated: 2026-12-10
links: ["#259", "#264"]
---

# 0005: Deprecated values map to the old value

**Decision:** When a token is deprecated, its deprecated entry resolves to the value it had before, not to the new token's value.

**Why:** Per the PR title (#259), to avoid visual breaking changes for consumers who haven't migrated yet. No fuller reason recorded.

**Weighed:** Not recorded.

**Consequences:** Deprecation is a type-and-docs signal, not a visual change. #264 later removed the deprecated-value transform from the web group.
