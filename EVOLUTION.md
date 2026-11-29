# Site evolution chain

Read this before changing anything in this repository. It records every version of the site, where each one lives, and how to move from one to the next. Claude Code reads it through `CLAUDE.md`, Codex through `AGENTS.md`.

## Versions

| # | Name | Lives at | Status | Source |
|---|---|---|---|---|
| 1 | Original website | `/review/main/` | Archived | main at `ac982e1` |
| 2 | Growth diagnostic | `/review/test/` | Archived | branch `preview-diagnostic` at `91f06cc` |
| 3 | Grenade redesign | `/` (root) | **Live** | main at `433c921` |
| 4 | Commercial engine | `/review/v4/` | **Preview, under review** | branch `v4-commercial-engine` |

Archives are frozen. Only fix archive navigation or metadata, never their content.

## Version 4: what it is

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

## Promoting version 4 to live (only after Rahul approves)

1. Archive version 3. Copy the root `index.html`, `styles.css`, `app.js`, `Profile.jpg` and `README.md` into `/review/v3/`. Add `noindex,follow` and the same archive navigation the other archives carry.
2. Move version 4 to the root. Copy `/review/v4/*` (including `assets/` and `Profile.jpg`) to `/`, then:
   - remove the `data-preview-bar` banner from every page;
   - change `robots` to `index,follow` and add a canonical URL to each page;
   - change the footer "Versions" link from `../` to `./review/`.
3. Delete `/review/v4/` or turn it into a redirect to `/`.
4. Update `review/index.html`: version 3 becomes "Archived", version 4 becomes "Current".
5. Update the version table above and the README.
6. Re-run the checks at 1440px, 400px and 320px.

## Next redesign

Repeat the pattern: build the new version under `/review/vN/` as a preview, add it to `review/index.html`, then archive the current root to `/review/v(N-1)/` before promoting. Add a row to the table above.
