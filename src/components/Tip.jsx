// A callout that speaks in the voice of the currently selected AI.
// The text changes when you switch AI in the top-right switcher.

export default function Tip({ ai, tips }) {
  const text = tips[ai.id] || tips.claude
  return (
    <div className="tip">
      <div className="tip__head">
        <span className="tip__emblem" aria-hidden="true">
          {ai.emblem}
        </span>
        <span className="tip__label">{ai.name} tip</span>
      </div>
      <p className="tip__text">{text}</p>
    </div>
  )
}
