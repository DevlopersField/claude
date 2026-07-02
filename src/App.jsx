import { useState, useEffect, useCallback } from 'react'
import { CHAPTERS, getChapter, DEFAULT_CHAPTER_ID } from './data/chapters.js'
import { getAi, DEFAULT_AI_ID } from './data/ais.js'
import { useTheme } from './hooks/useTheme.js'
import { useLocalStorage } from './hooks/useLocalStorage.js'
import Sidebar from './components/Sidebar.jsx'
import AISwitcher from './components/AISwitcher.jsx'
import ThemeToggle from './components/ThemeToggle.jsx'
import Chapter from './components/Chapter.jsx'

export default function App() {
  const { mode, cycle } = useTheme()
  const [aiId, setAiId] = useLocalStorage('ctx-ai', DEFAULT_AI_ID)
  const [chapterId, setChapterId] = useLocalStorage(
    'ctx-chapter',
    DEFAULT_CHAPTER_ID
  )
  const [menuOpen, setMenuOpen] = useState(false)

  const ai = getAi(aiId)
  const chapter = getChapter(chapterId)

  // Paint the whole app in the selected AI's accent colour.
  useEffect(() => {
    const root = document.documentElement
    root.style.setProperty('--accent', ai.accent)
    root.style.setProperty('--accent-soft', ai.accentSoft)
  }, [ai])

  const goToChapter = useCallback((id) => {
    setChapterId(id)
    setMenuOpen(false)
    // Jump the reading pane back to the top on chapter change.
    const main = document.querySelector('.main')
    if (main) main.scrollTo({ top: 0, behavior: 'smooth' })
  }, [setChapterId])

  // Keyboard navigation: ↑/↓ or j/k move between chapters.
  useEffect(() => {
    const onKey = (e) => {
      const tag = e.target.tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA') return
      const idx = CHAPTERS.findIndex((c) => c.id === chapterId)
      if (e.key === 'ArrowDown' || e.key === 'j') {
        e.preventDefault()
        goToChapter(CHAPTERS[Math.min(idx + 1, CHAPTERS.length - 1)].id)
      } else if (e.key === 'ArrowUp' || e.key === 'k') {
        e.preventDefault()
        goToChapter(CHAPTERS[Math.max(idx - 1, 0)].id)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [chapterId, goToChapter])

  const idx = CHAPTERS.findIndex((c) => c.id === chapterId)

  return (
    <div className="app">
      <div className="window">
        {/* Title bar — looks like a code editor window */}
        <header className="titlebar">
          <div className="titlebar__left">
            <button
              className="titlebar__menu-btn"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
            >
              ☰
            </button>
            <span className="titlebar__dots" aria-hidden="true">
              <i /> <i /> <i />
            </span>
            <span className="titlebar__name">
              ctx — context-engineering-handbook
            </span>
          </div>
          <div className="titlebar__right">
            <ThemeToggle mode={mode} onCycle={cycle} />
            <AISwitcher selectedId={aiId} onSelect={setAiId} />
          </div>
        </header>

        <div className="body">
          <Sidebar
            activeId={chapterId}
            onSelect={goToChapter}
            open={menuOpen}
            onClose={() => setMenuOpen(false)}
          />
          {menuOpen && (
            <div className="scrim" onClick={() => setMenuOpen(false)} />
          )}

          <main className="main">
            <div className="boot" aria-hidden="true">
              <span className="boot__prompt">$</span> reading {chapter.file} …
              <span className="boot__ok">ready</span>
            </div>

            <Chapter chapter={chapter} ai={ai} />

            {/* Prev / Next footer */}
            <nav className="pager">
              <button
                className="pager__btn"
                disabled={idx === 0}
                onClick={() => goToChapter(CHAPTERS[idx - 1].id)}
              >
                ← {idx > 0 ? CHAPTERS[idx - 1].title : ''}
              </button>
              <button
                className="pager__btn pager__btn--next"
                disabled={idx === CHAPTERS.length - 1}
                onClick={() => goToChapter(CHAPTERS[idx + 1].id)}
              >
                {idx < CHAPTERS.length - 1 ? CHAPTERS[idx + 1].title : ''} →
              </button>
            </nav>

            <footer className="foot">
              A calm, simple guide to context engineering · switch the AI
              (top-right) to see tips for {ai.name}.
            </footer>
          </main>
        </div>
      </div>
    </div>
  )
}
