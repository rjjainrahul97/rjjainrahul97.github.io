# Site evolution chain

Read this before changing anything in this repository. It records every version of the site, where each one lives, and how to move from one to the next. Claude Code reads it through `CLAUDE.md`, Codex through `AGENTS.md`.

## Versions

| # | Name | Lives at | Status | Source |
|---|---|---|---|---|
| 1 | Original website | `/review/main/` | Archived | main at `ac982e1` |
| 2 | Growth diagnostic | `/review/test/` | Archived | branch `preview-diagnostic` at `91f06cc` |
| 3 | Grenade redesign | `/review/v3/` | Archived | main at `433c921` |
| 4 | Commercial engine | `/` (root) | **Live** | branches `v4-commercial-engine`, `v4-newsletter-name`, `promote-v4` |

Archives are frozen. Only fix archive navigation or metadata, never their content.

## Version 4: what it is (live since 29 Nov 2026)

- **Story:** "I've carried a number, fixed the machine, and now I take AI to market." Commercial strategy and operations for enterprise AI.
- **Six pages, one story:** `index.html` (hook, three acts, "View me as" lens map), `ai-gtm.html` (the turn: where to play, how to price, how to get adoption, first 90 days), `work.html` (8 cases, lens filters), `case-partner-incentives.html` (deep case), `capabilities.html` (three-layer clickable map, heatmap, evidence funnel), `builds.html` (personal AI operating system), `about.html` (dated career arc, honest edges, awards, contact).
- **Lenses** match the November 2026 resume families: AI GTM, GTM & RevOps, Partner & Alliances, Strategy & BizOps.
- **Stack:** static HTML and CSS plus `assets/dc-lite.js`, a small renderer for the interactive sections. Each interactive section sits in a `<template data-dc>` and the page's `Component.renderVals()` supplies its data. No build step, no dependencies. Without JavaScript, everything except the interactive sections still works.
- **Design source:** the mockups live in a Claude design canvas (https://claude.ai/artifact/BKuoaBtm9g8YfKgkSDou66). The HTML here was converted from those `.dc.html` artboards. If you edit the site directly, the canvas goes stale. Say which one is now the source of truth when you hand over.
- **Checked:** at 1440px, 400px and 320px for horizontal overflow, console errors and click-through of every interactive section (lens map, work filters, capability modes and nodes, builds map).

## Content rules (all versions from 4 on)

- **Facts come from** the November 2026 resumes on Google Drive (`Rahul_Jain_General_Master_Nov2026.pdf` and its variants) and the Experience & Evidence tab of the "GPT Application Tracker, Resume Reference and Builder" sheet. Never invent a number, date, client or title.
- **Calibrated verbs:** "helped", "contributed to", "linked to" where the resumes use them. Bold framing is fine; inflated facts are not.
- **Anonymise every client** (for example, "$70B+ hi-tech OEM", "$8.4B cloud consulting division"). Converge Sales may be named: it is Deloitte's own offering and the resumes name it.
- **Illustrative visuals** (AI GTM funnel, sector heatmap, gainshare curve) must keep their "illustrative" or "concept" labels.
- **Writing style:** plain UK English. No em dashes. Use curly quotes in display text.

## How version 4 went live (29 Nov 2026, approved by Rahul)

1. Version 3 archived to `/review/v3/` (its `index.html`, `styles.css`, `app.js`, `Profile.jpg`, `README.md`), with `noindex,follow`, the archive banner and its "Website versions" link pointed at `../`.
2. Version 4 pages moved from `/review/v4/` to the root, with `assets/dc-lite.js`. Preview banner removed; `noindex` replaced by a canonical URL and Open Graph tags; footer "Versions" link now `./review/`.
3. Root `styles.css` and `app.js` (version 3 only) removed from the root. `review/index.html` now loads `./v3/styles.css`.
4. `/review/v4/` now holds only redirects to the matching root pages, so old preview links keep working.
5. `review/index.html` lists versions 1 to 4, with version 4 current.
6. Checked at 1440px, 400px and 320px across the root pages, the version 3 archive and the versions page.

The live LinkedIn newsletter is **Thinking Out Loud**. Its URL still contains the old slug `following-the-sun`; do not "fix" the slug or revert the name.

## Next redesign

Repeat the pattern: build version 5 under `/review/v5/` as a preview and add it to `review/index.html`. After Rahul approves, archive the root to `/review/v4/` (replacing the redirects there), promote, and add a row to the table above. Note that `review/index.html` borrows `./v3/styles.css`; keep that file in place or give the versions page its own stylesheet.
