# ctx — Context Engineering Handbook

A small, friendly tutorial site that teaches **context engineering** for AI
tools in very simple English — explained like a calm teacher, with everyday
Indian analogies (thali, tiffin, classroom chart, study table).

It has a **warm code-editor look**, an **AI switcher** (Claude, ChatGPT,
Antigravity, Gemini) that re-themes the app and shows tips for the chosen model,
and a **light / dark / system** theme toggle. Fully static — **no database, no
backend, no API keys**.

![sections: basics · practical · best-practices](docs/screenshot.png)

---

## What it teaches

The guide flows **beginner → practical → best practice**, so a total newcomer
can read top-to-bottom and come out able to prompt well and use skills & agents.

### basics/
1. **What is AI?** — model, prompt, token, context window in plain words.
2. **Writing Good Prompts** — the 5-part recipe (Role · Context · Task · Example · Output).
3. **What is a Skill?** — the gentle concept before building one.

### practical/
4. **Prompt Caching** — the 90% discount, the 5-minute window, the 3 rules.
5. **Project Rules (CLAUDE.md)** — one rules chart everyone reads once.
6. **Making Skills** — build your own one-job helper in 3 steps.
7. **Agents, Subagents & Co-working** — when the AI acts, not just chats.
8. **Cheat Sheet** — `[TERSE]` / `[STANDALONE]` / `[COMPACT]` / `[VERIFY]`.

### best-practices/
9. **Using AI Well** — seven daily habits + a Do/Don't table.
10. **Good Skills, Done Right** — a checklist for skills that actually work.
11. **Setting Up a Project** — an AI-friendly folder layout + workflow.

---

## Run it

```bash
npm install
npm run dev      # start the dev server (http://localhost:5173)
npm run build    # build for production into /dist
npm run preview  # preview the production build
```

> **Note:** if `npm install` fails with a cache permission error, use a clean
> cache dir: `npm install --cache ./.npmcache`.

---

## Features

- **AI switcher** — pick Claude / ChatGPT / Antigravity / Gemini. Changes the
  accent colour of the whole app *and* swaps every tip to that model's advice.
- **Theme toggle** — Light → Dark → System, saved to `localStorage`, no flash on
  reload (theme is applied by a small inline script before paint).
- **Grouped sidebar** — a file-tree "explorer" with `basics/`, `practical/` and
  `best-practices/` folders.
- **Keyboard nav** — `↑`/`↓` (or `j`/`k`) move between chapters.
- **Copy buttons** — every code block has copy-to-clipboard.
- **Responsive** — the sidebar becomes a slide-in drawer on small screens.

---

## Tech

- **Vite + React** (plain JavaScript, no TypeScript).
- State via React hooks only — no router, no Redux.
- Theming via CSS custom properties; choices persisted in `localStorage`.

See [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) for how it is built and how to
extend it, and [`CLAUDE.md`](CLAUDE.md) for project context & progress.

---

## Add or edit content

All teaching content lives in [`src/data/chapters.js`](src/data/chapters.js) as
simple **blocks**. To add a chapter, add one object to the `CHAPTERS` list with
a `section`, `num`, `file`, `title`, `subtitle`, and a list of `blocks`.

Block types: `text`, `analogy`, `list` (`ordered: true` for numbers), `table`,
`code`, `tip` (per-AI), and `remember`. Full details in
[`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md).

The four AIs (names, accent colours, emblems) live in
[`src/data/ais.js`](src/data/ais.js).
