import { useState, useEffect, useCallback } from 'react'

// Theme has three modes the user can cycle through:
//   'light'  -> always light
//   'dark'   -> always dark
//   'system' -> follow the device setting (auto)
//
// We store the raw choice under the key 'ctx-theme' as a plain string so it
// matches the small script in index.html (which applies the theme before the
// page paints, avoiding a flash of the wrong colours).

const KEY = 'ctx-theme'
const MODES = ['light', 'dark', 'system']

function readSaved() {
  try {
    const v = localStorage.getItem(KEY)
    return MODES.includes(v) ? v : 'system'
  } catch {
    return 'system'
  }
}

function systemPrefersDark() {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-color-scheme: dark)').matches
  )
}

export function useTheme() {
  const [mode, setMode] = useState(readSaved) // 'light' | 'dark' | 'system'

  // Work out the real theme to paint ('light' or 'dark').
  const resolve = useCallback(
    (m) => (m === 'system' ? (systemPrefersDark() ? 'dark' : 'light') : m),
    []
  )

  const [resolved, setResolved] = useState(() => resolve(readSaved()))

  // Apply the choice to <html> and save it.
  useEffect(() => {
    const actual = resolve(mode)
    setResolved(actual)
    const html = document.documentElement
    html.setAttribute('data-theme', mode)
    html.setAttribute('data-resolved-theme', actual)
    try {
      localStorage.setItem(KEY, mode)
    } catch {
      // ignore
    }
  }, [mode, resolve])

  // If on 'system', react live when the device switches light/dark.
  useEffect(() => {
    if (mode !== 'system' || !window.matchMedia) return
    const mq = window.matchMedia('(prefers-color-scheme: dark)')
    const onChange = () => {
      const actual = systemPrefersDark() ? 'dark' : 'light'
      setResolved(actual)
      document.documentElement.setAttribute('data-resolved-theme', actual)
    }
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [mode])

  // Cycle light -> dark -> system -> light ...
  const cycle = useCallback(() => {
    setMode((m) => MODES[(MODES.indexOf(m) + 1) % MODES.length])
  }, [])

  return { mode, resolved, setMode, cycle }
}
