import { useState, useRef, useEffect } from 'react'
import { AIS } from '../data/ais.js'

// The AI picker. Choosing an AI re-themes the whole app (accent colour) and
// changes the tip text inside every chapter. It is a small dropdown menu.

export default function AISwitcher({ selectedId, onSelect }) {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)
  const current = AIS.find((a) => a.id === selectedId) || AIS[0]

  // Close the menu when clicking outside it.
  useEffect(() => {
    if (!open) return
    const onClick = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false)
    }
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('mousedown', onClick)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onClick)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <div className="ai-switcher" ref={ref}>
      <button
        className="ai-switcher__button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        <span className="ai-switcher__emblem" aria-hidden="true">
          {current.emblem}
        </span>
        <span className="ai-switcher__name">{current.name}</span>
        <span className="ai-switcher__caret" aria-hidden="true">
          ▾
        </span>
      </button>

      {open && (
        <ul className="ai-switcher__menu" role="listbox">
          {AIS.map((ai) => (
            <li key={ai.id} role="option" aria-selected={ai.id === selectedId}>
              <button
                className={
                  'ai-switcher__item' +
                  (ai.id === selectedId ? ' is-selected' : '')
                }
                onClick={() => {
                  onSelect(ai.id)
                  setOpen(false)
                }}
              >
                <span
                  className="ai-switcher__dot"
                  style={{ background: ai.accent }}
                  aria-hidden="true"
                />
                <span className="ai-switcher__item-text">
                  <span className="ai-switcher__item-name">
                    {ai.emblem} {ai.name}
                  </span>
                  <span className="ai-switcher__item-blurb">{ai.blurb}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
