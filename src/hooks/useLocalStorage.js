import { useState, useEffect } from 'react'

// A tiny helper: like useState, but it also saves to localStorage so the
// choice survives a page refresh. No database needed.
export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const stored = localStorage.getItem(key)
      return stored !== null ? JSON.parse(stored) : initialValue
    } catch {
      return initialValue
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // Ignore write errors (e.g. private mode). App still works in memory.
    }
  }, [key, value])

  return [value, setValue]
}
