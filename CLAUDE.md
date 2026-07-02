# CLAUDE.md — project context for AI sessions

This file gives any future AI (or developer) the context to work on this project
without re-reading everything. Keep it short and up to date.

## What this project is

**ctx — Context Engineering Handbook.** A static, single-page **Vite + React**
tutorial that teaches context engineering (prompt caching, CLAUDE.md, skills,
agents, best practices) in very simple, friendly English — the voice of a calm
Indian teacher, using everyday analogies (thali, tiffin, classroom chart, study
table). No backend, no database, no API keys.

## Tech & conventions

- **Vite + React**, plain JavaScript (no TypeScript).
- State via React hooks only. No router, no state library.
- Theming via CSS custom properties. Two systems: light/dark/system
  (`data-resolved-theme` on `<html>`) and a per-AI accent (`--accent`).
- Persistence: `localStorage` only (`ctx-theme`, `ctx-ai`, `ctx-chapter`).
- All teaching content is data in `src/data/chapters.js` (+ `ais.js`). Prefer
  editing data over components.

## Writing style (important)

- Very simple English, short sentences, warm teacher tone.
- Explain any technical word in brackets right away.
- Use everyday Indian analogies to anchor each idea.
- Every chapter ends with a one-line **"Yaad rakho"** (remember) summary.
- Do NOT use shouting words like "CRITICAL"/"NEVER" in content.

## Where things live

- Content: `src/data/chapters.js` — `SECTIONS` + `CHAPTERS` (blocks).
- AIs: `src/data/ais.js` — 4 AIs with accent colours + emblems.
- Architecture & how-to-extend: `docs/ARCHITECTURE.md`.
- Design spec: `docs/superpowers/specs/2026-07-02-ctx-handbook-design.md`.

## How to verify a change

1. `npm run build` must pass clean.
2. Run the app (`npm run dev`) and check with headless Playwright: sections and
   chapters render, AI switch changes accent + tip, theme toggle cycles
   light/dark/system, **zero console errors**.

## Progress log

Newest first. Update this when you make meaningful changes.

- **2026-07-02 — v3: best-practices section.** Added a 3rd sidebar folder
  `best-practices/` with 3 chapters: 09 Using AI Well, 10 Good Skills Done Right,
  11 Setting Up a Project. Total now **11 chapters in 3 sections**.
- **2026-07-02 — v2: basics section + grouped sidebar.** Added `basics/`
  (01 What is AI?, 02 Writing Good Prompts, 03 What is a Skill?), expanded the
  subagents chapter into 07 Agents/Subagents/Co-working, renamed Skills →
  Making Skills, and grouped the sidebar into section folders.
- **2026-07-02 — v1: initial build.** Vite + React app with warm code-editor UI,
  AI switcher (Claude/ChatGPT/Antigravity/Gemini), light/dark/system theme
  toggle, and 5 chapters (caching, project rules, skills, subagents, cheat
  sheet). Verified with Playwright; build clean.

## Known open items / ideas (not yet done)

- No intro/welcome screen (guide opens straight on chapter 01).
- No search box across chapters.
- Nothing committed to git as a feature branch yet — currently on `main`.
- `docs/screenshot.png` referenced by README is not yet added.
