import { CHAPTERS, SECTIONS } from '../data/chapters.js'

// The left "explorer" — a file-tree style list, like a code editor.
// Chapters are grouped into folders by their "section" (basics / practical).
// Clicking a chapter opens it. The active one is highlighted.

export default function Sidebar({ activeId, onSelect, open, onClose }) {
  return (
    <aside className={'sidebar' + (open ? ' is-open' : '')}>
      <div className="sidebar__header">
        <span className="sidebar__title">EXPLORER</span>
        <button
          className="sidebar__close"
          onClick={onClose}
          aria-label="Close menu"
        >
          ✕
        </button>
      </div>

      <nav className="sidebar__nav">
        {SECTIONS.map((section) => {
          const items = CHAPTERS.filter((c) => c.section === section.id)
          if (items.length === 0) return null
          return (
            <div key={section.id} className="sidebar__group">
              <div className="sidebar__folder">
                <span className="sidebar__folder-icon" aria-hidden="true">
                  ▾
                </span>
                <span>{section.label.replace(/-/g, ' ')}/</span>
              </div>

              {items.map((c) => (
                <button
                  key={c.id}
                  className={
                    'sidebar__item' + (c.id === activeId ? ' is-active' : '')
                  }
                  onClick={() => onSelect(c.id)}
                  aria-current={c.id === activeId ? 'page' : undefined}
                >
                  <span className="sidebar__item-num">{c.num}</span>
                  <span className="sidebar__item-file">
                    {c.file.replace(/\.md$/, '').replace(/-/g, ' ')}
                  </span>
                </button>
              ))}
            </div>
          )
        })}
      </nav>

      <div className="sidebar__hint">
        <kbd>↑</kbd> <kbd>↓</kbd> to move between chapters
      </div>
    </aside>
  )
}
