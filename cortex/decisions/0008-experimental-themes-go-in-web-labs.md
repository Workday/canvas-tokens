---
summary: Experimental themes ship in canvas-tokens-web-labs; the first, wdt, uses shorter variable names and a `wd` prefix.
status: proposed
date: 2026-11-04
decided-by: owner
updated: 2026-12-10
links: ["#385", "#362"]
---

# 0008: Ship experimental themes in the labs package

**Decision:** Experimental work goes in `@workday/canvas-tokens-web-labs`, apart from the stable web package. Its first theme, `wdt`, shortens CSS variable names and moves from the `cnvs` prefix to the less specific `wd`.

**Why:** To provide a new experience without tying it to the current package. PR #385 adds that the names are shorter and the prefix less specific.

**Weighed:** Not recorded.

**Consequences:** `wdt` variable names can change without a major release of the web package (assumed from the "experimental" label; confirm with the owner).
