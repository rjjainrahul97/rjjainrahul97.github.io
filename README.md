# Rahul Jain — Personal website

Personal site, published from the `main` branch at https://rjjainrahul97.github.io/.

## Maintained versions

- Current website (version 4, commercial engine): https://rjjainrahul97.github.io/
- Version directory: https://rjjainrahul97.github.io/review/
- Version 1 archive (original): https://rjjainrahul97.github.io/review/main/
- Version 2 archive (growth diagnostic): https://rjjainrahul97.github.io/review/test/
- Version 3 archive (Grenade redesign): https://rjjainrahul97.github.io/review/v3/

The full version chain, content rules and promotion history are in `EVOLUTION.md`. Agents: see `CLAUDE.md` (Claude Code) and `AGENTS.md` (Codex). Archives carry `noindex,follow` and stay frozen apart from navigation and metadata.

## Design (version 4)

Six pages on one story: "I've carried a number, fixed the machine, and now I take AI to market." Static HTML and CSS; `assets/dc-lite.js` renders the interactive lens map, work filters, capability map and builds map from `<template data-dc>` blocks. Without JavaScript, every page except those interactive sections still works.

## Design (version 3, archived)

Inspired by https://github.com/rubenhassid1/grenade: evidence on the first screen, fewer sections, plain headings, one primary action, serif headings, clay accent, and reduced copy. The established static HTML/CSS/JS stack remains compatible with GitHub Pages and needs no build or paid services.

- Three comparisons lead directly to the supporting cases.
- Expected quote-to-cash benefits are explicitly described as expected.
- Five challenge choices open the corresponding case; there is no diagnostic scoring or collection of visitor inputs.
- The latest newsletter name, recognition, education and side builds come from the existing test branch.
- Light/dark choice persists locally where browser storage is available. Without JavaScript, content, case disclosures, navigation and contact links work.
- The current homepage has a production canonical URL and is indexable. Only archive pages and the version directory use `noindex`.

## Local review

Run `python -m http.server 8000` in this directory. Open http://localhost:8000/review/ to compare all versions. There are no dependencies or build step.

## Validation

Browser checks cover desktop (1440px), phone (400px) and narrow phone (320px), overflow, all challenge choices, direct case links, theme persistence, internal anchors, comparison routes and no-JavaScript case access. Source claims are carried over from the supplied repository; client outcomes were not independently audited.
