// A single button that cycles light -> dark -> system.
// It shows the icon for the CURRENT mode and a small label.

const ICONS = {
  light: '☀',
  dark: '☾',
  system: '◐',
}

const LABELS = {
  light: 'Light',
  dark: 'Dark',
  system: 'System',
}

export default function ThemeToggle({ mode, onCycle }) {
  return (
    <button
      className="theme-toggle"
      onClick={onCycle}
      title={`Theme: ${LABELS[mode]} (click to change)`}
      aria-label={`Theme: ${LABELS[mode]}. Click to change.`}
    >
      <span className="theme-toggle__icon" aria-hidden="true">
        {ICONS[mode]}
      </span>
      <span className="theme-toggle__label">{LABELS[mode]}</span>
    </button>
  )
}
