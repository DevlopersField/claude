# Architecture

How **ctx — Context Engineering Handbook** is put together, and how to extend it.
This is the doc to read before changing anything.

## Big picture

A single-page React app. There is **no backend and no database** — every piece
of content is a plain JavaScript object in `src/data/`. The UI reads that data
and renders it. Two user choices (selected AI, theme) are saved in
`localStorage`.

```
index.html ──▶ src/main.jsx ──▶ src/App.jsx
                                   │
        ┌──────────────┬──────────┼───────────────┬──────────────┐
        ▼              ▼          ▼               ▼              ▼
   Sidebar.jsx   AISwitcher   ThemeToggle    Chapter.jsx     hooks/
   (chapters)    (data/ais)   (useTheme)     (renders blocks) useTheme,
                                                             useLocalStorage
```

## File map

```
index.html                inline script sets theme before paint (no flash)
public/favicon.svg        the ">_" mark
src/
  main.jsx                React entry
  App.jsx                 layout + top-level state (selected AI, active chapter,
                          keyboard nav, accent CSS variables)
  index.css               all styles: theme tokens, accent, components
  data/
    chapters.js           SECTIONS + CHAPTERS (all teaching content)
    ais.js                the 4 AIs (id, name, emblem, accent colours)
  hooks/
    useTheme.js           light/dark/system resolve + persist + live system watch
    useLocalStorage.js    tiny persisted-state helper
  components/
    Sidebar.jsx           grouped file-tree of chapters
    AISwitcher.jsx        dropdown to pick the AI (re-themes app)
    ThemeToggle.jsx       cycles light → dark → system
    Chapter.jsx           walks a chapter's blocks, draws each one
    CodeBlock.jsx         code box with copy-to-clipboard
    Tip.jsx               per-AI callout (text changes with selected AI)
```

## Data model

### Sections
`SECTIONS` (in `chapters.js`) is the ordered list of sidebar folders:

```js
export const SECTIONS = [
  { id: 'basics', label: 'basics' },
  { id: 'practical', label: 'practical' },
  { id: 'best-practices', label: 'best-practices' },
]
```

### Chapters
`CHAPTERS` is **one flat, ordered array** (so the pager and ↑/↓ keyboard nav can
walk it). Each chapter belongs to a section via its `section` field:

```js
{
  id: 'what-is-ai',        // stable id (used for localStorage + lookup)
  section: 'basics',       // which sidebar folder it appears in
  num: '01',               // display number
  file: 'what-is-ai.md',   // shown in the sidebar (dashes render as spaces)
  title: 'What is AI?',
  subtitle: '…',
  blocks: [ /* see below */ ],
}
```

### Blocks
A chapter's body is a list of **blocks**. `Chapter.jsx` switches on `block.type`:

| type       | shape                                             | renders as              |
|------------|---------------------------------------------------|-------------------------|
| `text`     | `{ value }`                                       | a paragraph             |
| `analogy`  | `{ title, value }`                                | a soft accent box       |
| `list`     | `{ items[], ordered? }`                           | bullet / numbered list  |
| `table`    | `{ head[], rows[][] }`                            | a table                 |
| `code`     | `{ lang, value }`                                 | code box + copy button  |
| `tip`      | `{ tips: { claude, chatgpt, antigravity, gemini } }` | per-AI callout       |
| `remember` | `{ value }`                                       | the "Yaad rakho" box    |

The `tip` block is the only one that changes with the selected AI — it picks
`tips[ai.id]`.

## Theming

Two independent theming systems, both driven by CSS custom properties:

1. **Light / dark / system** — `useTheme` sets `data-resolved-theme` on `<html>`
   to `light` or `dark`. `index.css` defines colour tokens per value. `system`
   follows `prefers-color-scheme` and updates live. The choice is saved under
   `localStorage['ctx-theme']`, and `index.html` applies it before first paint
   to avoid a flash of the wrong theme.

2. **Per-AI accent** — `App.jsx` sets `--accent` and `--accent-soft` on `:root`
   from the selected AI. Every accent-coloured element reads those variables, so
   switching AI recolours the whole app instantly. Saved under
   `localStorage['ctx-ai']`.

## How to extend

### Add a chapter
1. Open `src/data/chapters.js`.
2. Add an object to `CHAPTERS` with a `section` that matches a `SECTIONS` id.
3. Give it a `num`, `file`, `title`, `subtitle`, and `blocks`.
4. That's it — the sidebar, pager, keyboard nav and AI switcher pick it up
   automatically. No component changes needed.

### Add a section (sidebar folder)
1. Add `{ id, label }` to `SECTIONS` (order = sidebar order).
2. Give some chapters that `section` id. Empty sections are skipped.

### Add an AI to the switcher
1. Add an object to `AIS` in `src/data/ais.js` (`id`, `name`, `emblem`,
   `accent`, `accentSoft`, `blurb`).
2. Add a matching `tips.<id>` line to every `tip` block in `chapters.js`
   (falls back to the Claude tip if missing).

## Verification

The app is checked with headless Playwright (see `scripts/` history in the
session or write a small script): navigate, confirm sections/chapters render,
switch AI (accent + tip change), cycle the theme, and assert **no console
errors**. `npm run build` must also pass clean.
