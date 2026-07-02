# ctx — Context Engineering Handbook (Design Spec)

**Date:** 2026-07-02
**Status:** Approved, in development

## Summary

A single-page tutorial site that teaches the "Claude & LLM Context Engineering
Handbook" in very simple, human-friendly English — like a friendly Indian
teacher explaining to a student, using everyday analogies (thali, tiffin,
classroom chart). The UI looks like a warm, softened code editor (terminal
aesthetic). A top-right **AI switcher** re-themes the app (accent colour + logo)
and swaps in tips written for that specific AI. A separate **theme toggle**
switches between **light / dark / system**. Fully static — no database, no
backend, no API keys.

## Goals

- Teach 5 chapters of the handbook in plain, teacher-style English.
- Attractive, simple, professional docs experience.
- AI switcher (Claude, ChatGPT, Antigravity, Gemini) that re-themes + swaps tips.
- Light / dark / system theme toggle (persisted to localStorage).
- Zero backend, zero database, offline-friendly.

## Non-Goals (YAGNI)

- No live AI chat / API calls.
- No accounts, no routing library, no server.
- No content management — content lives in static JS data files.

## Tech Stack

- **Vite + React** (JavaScript, no TypeScript to keep it short).
- State via React hooks only (no Redux/router).
- Theming via CSS custom properties on `:root` / `[data-theme]`.
- Persistence via `localStorage` (theme choice + selected AI).

## Architecture

```
index.html
src/
  main.jsx            App entry
  App.jsx             Layout + top-level state (selected AI, active chapter)
  index.css           Base styles, CSS variables, light/dark tokens
  data/
    chapters.js       The 5 chapters (title, body blocks, per-AI tip keys)
    ais.js            4 AIs: id, name, logo/emblem, accent, per-chapter tips
  hooks/
    useTheme.js       light/dark/system resolution + persistence
    useLocalStorage.js
  components/
    Sidebar.jsx       Explorer-style chapter list + keyboard nav
    AISwitcher.jsx    Dropdown to pick AI (re-themes app)
    ThemeToggle.jsx   light / dark / system cycle
    Chapter.jsx       Renders a chapter's blocks
    CodeBlock.jsx     Code with copy-to-clipboard
    Tip.jsx           Per-AI callout box
    Callout.jsx       Analogy / "Yaad rakho" boxes
```

### Data flow

`App` holds `selectedAiId` and `activeChapterId`. Selecting an AI updates the
accent CSS variable and which tip text renders inside each `Tip`. Theme toggle
sets `data-theme` on `<html>`; `system` follows `prefers-color-scheme`.

### Content model

Each chapter = an ordered list of "blocks": `heading`, `text`, `analogy`,
`code`, `tip` (per-AI), `remember`. `Chapter.jsx` maps block type → component.

## The Chapters (v2 — grouped into sections)

The tutorial now flows beginner → practical so someone who knows nothing can
read top-to-bottom. Chapters are grouped in the sidebar by a `section` field
(`basics` / `practical`), but `CHAPTERS` stays one ordered array so the pager
and ↑/↓ keyboard nav keep working.

**basics/**
1. **What is AI?** — model = smart auto-complete; prompt = your message; token =
   a small piece of a word (billing unit); context window = short-term memory.
   Analogy: a brilliant new assistant with a small desk.
2. **Writing Good Prompts** — the recipe for proper output: role, context, clear
   task, an example, and a set output format. Weak-vs-strong prompt + a copy-able
   template. Analogy: ordering a proper thali vs "give me food."
3. **What is a Skill?** — gentle concept before the how-to; a saved mini-
   instruction opened only when needed. Analogy: tiffin compartments.

**practical/**
4. **Prompt Caching** — 90% discount, 5-minute window, 3 rules. Analogy: thali.
5. **Project Rules (CLAUDE.md)** — structure table + blueprint. Analogy:
   classroom rules chart.
6. **Making Skills** — how to build a skill + blueprint (formerly "Skills").
7. **Agents, Subagents & Co-working** — what an agent is, what a subagent is, and
   how they co-work with a clean handoff (XML template). Analogy: side-task
   student in another room.
8. **Cheat Sheet** — `[TERSE]` / `[STANDALONE]` / `[COMPACT]` / `[VERIFY]`.

**best-practices/**
9. **Using AI Well** — seven daily habits + a do/don't table. Analogy: a good
   student asking one clear doubt at a time.
10. **Good Skills, Done Right** — checklist for good skills + weak-vs-strong
    description comparison + a tidy skill file. Analogy: a well-labelled tiffin.
11. **Setting Up a Project** — AI-friendly folder layout, the rules → skills →
    subagents workflow, and a setup checklist. Analogy: setting the study table.

### Sidebar grouping

`Sidebar.jsx` reads a `SECTIONS` order list and renders a collapsible-looking
folder per section, with its chapters nested inside. Active chapter is
highlighted as before.

## Per-AI Theming

| AI | Accent | Tip flavour |
|----|--------|-------------|
| Claude | `#D97757` | Skills, CLAUDE.md, /compact, subagents |
| ChatGPT | `#10A37F` | Custom GPTs, Projects, memory |
| Antigravity | `#4285F4` | agent workflows, artifacts |
| Gemini | `#8E75F8` | Gems, GEMINI.md, long context |

## Writing Style

- Short sentences, simple words, warm teacher voice.
- Explain any technical word in brackets immediately.
- Everyday Indian analogies to anchor each concept.
- Every chapter ends with a one-line **"Yaad rakho"** (remember this) summary.

## Unique / Attractive Touches

- Monospace headings with a soft blinking cursor.
- Copy-to-clipboard on every code block.
- Keyboard navigation (↑/↓ or j/k between chapters).
- Warm, rounded, comfortable spacing — inviting, not intimidating.

## Testing / Verification

- `npm run build` succeeds with no errors.
- `npm run dev` serves; manual check: AI switch re-themes, theme toggle cycles
  light/dark/system, copy buttons work, chapters render.
