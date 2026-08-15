# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Status

This repository currently contains only planning docs (`docs/SCRIPT.md`, `docs/ARCHITECTURE.md`, `docs/PLAN.md`) — no `index.html`, CSS, or JS exist yet. When building the site, follow the structure and conventions defined in `docs/ARCHITECTURE.md` exactly, and implement in the 5 phases defined in `docs/PLAN.md` (Scaffold → Content → Design & Styling → Interactivity & Polish → Deploy), checking each phase's test criteria before moving to the next.

`docs/` is gitignored — these are local planning references, not part of the tracked repo or the deployed site. Still read and maintain them; just don't expect `git status`/`git add` to pick them up.

## Phase Workflow

Do not start writing code for any phase by default — always ask for explicit permission before beginning a phase's implementation, even if the previous phase just finished and the next phase seems like the obvious next step.

The first time a given phase is taken up, propose whether it should be built in a single step or broken into multiple smaller steps (e.g. one section/component at a time, checked in the browser after each), and ask for confirmation on that approach before writing any code.

When a phase's work is done, ask for confirmation before updating `docs/PLAN.md` to mark it complete. The `docs/PLAN.md` update itself should include any issues or risks identified while working the phase, and note for each whether it was fixed or is being held for now (matching the `Status` / `Issue found & fixed` / `Held for now` format already used for completed phases in that file).

## What This Is

A single-page personal/professional website for Kapil Shrestha (intro, work history, education, skills, contact). Read `docs/SCRIPT.md` before writing or editing any copy — it is the source of truth for all content (name, headline, job bullets, dates, education, skills, contact links) and for what's deliberately excluded (no certs/awards section, no phone/address, no real photo — use a placeholder avatar).

## Stack & Commands

Plain HTML/CSS/JS. No framework, no bundler, no npm dependencies, no package.json.

- **Preview locally:** open `index.html` directly in a browser, or serve the directory with any static file server (e.g. `python3 -m http.server`).
- **Build:** none — the repo contents are the deployed contents.
- **Lint/test:** none configured. There is no test suite or linter to run.
- **Deploy:** GitHub Pages from `main` branch root (Settings → Pages → Source: `main`, `/root`). No CI/build step unless one is added later.

## Architecture

Full details in `docs/ARCHITECTURE.md`; the essentials:

- Everything lives in one `index.html`, structured as sections with IDs that double as nav anchors: `#intro`, `#experience`, `#education`, `#skills`, `#contact`. Keep this section order and ID naming — it's referenced by nav links and by the correspondence to `docs/SCRIPT.md` §4.
- Work history entries are a repeated component (e.g. `<article class="job">`) — style/markup all roles consistently rather than one-off per entry.
- CSS is split three ways: `css/reset.css` (normalize), `css/variables.css` (design tokens — colors, type scale, spacing, radii as `:root` custom properties), `css/main.css` (layout/components/responsive rules). Design tokens belong in `variables.css`, not hardcoded in `main.css`.
- `js/main.js` is intentionally small: nav scroll behavior, scroll-reveal animation, avatar init. No dependencies.
- The avatar is an inline SVG or CSS-styled initials badge, not an image file — there is no headshot.
- Mobile-first responsive CSS with two breakpoints (~640px, ~960px per `docs/ARCHITECTURE.md` §4).

## Content Change Workflow

When a fact changes (a new role, updated dates, different skills, etc.), update `docs/SCRIPT.md` first, then mirror the change into `index.html`. Don't let the two drift — `docs/SCRIPT.md` is what future edits should be checked against.
