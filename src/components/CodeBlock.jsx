import { useState } from 'react'

// A code / config box with a "copy" button in the corner.
// No syntax colours (keeps it simple) — just clean, readable mono text.

export default function CodeBlock({ lang, value }) {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value)
      setCopied(true)
      setTimeout(() => setCopied(false), 1500)
    } catch {
      // Clipboard blocked — quietly do nothing.
    }
  }

  return (
    <div className="code-block">
      <div className="code-block__bar">
        <span className="code-block__lang">{lang}</span>
        <button className="code-block__copy" onClick={copy}>
          {copied ? '✓ copied' : 'copy'}
        </button>
      </div>
      <pre className="code-block__pre">
        <code>{value}</code>
      </pre>
    </div>
  )
}
