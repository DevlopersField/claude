import CodeBlock from './CodeBlock.jsx'
import Tip from './Tip.jsx'

// Renders one chapter by walking its list of blocks and drawing each one.

function Block({ block, ai }) {
  switch (block.type) {
    case 'text':
      return <p className="chapter__text">{block.value}</p>

    case 'analogy':
      return (
        <div className="analogy">
          <div className="analogy__title">{block.title}</div>
          <p className="analogy__text">{block.value}</p>
        </div>
      )

    case 'list':
      return block.ordered ? (
        <ol className="chapter__list chapter__list--ordered">
          {block.items.map((it, i) => (
            <li key={i}>{it}</li>
          ))}
        </ol>
      ) : (
        <ul className="chapter__list">
          {block.items.map((it, i) => (
            <li key={i}>{it}</li>
          ))}
        </ul>
      )

    case 'table':
      return (
        <div className="table-wrap">
          <table className="chapter__table">
            <thead>
              <tr>
                {block.head.map((h, i) => (
                  <th key={i}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, i) => (
                <tr key={i}>
                  {row.map((cell, j) => (
                    <td key={j}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )

    case 'code':
      return <CodeBlock lang={block.lang} value={block.value} />

    case 'tip':
      return <Tip ai={ai} tips={block.tips} />

    case 'remember':
      return (
        <div className="remember">
          <span className="remember__star" aria-hidden="true">
            ★
          </span>
          <p className="remember__text">{block.value}</p>
        </div>
      )

    default:
      return null
  }
}

export default function Chapter({ chapter, ai }) {
  return (
    <article className="chapter">
      <header className="chapter__header">
        <div className="chapter__eyebrow">
          {chapter.num} · {chapter.file}
        </div>
        <h1 className="chapter__title">
          {chapter.title}
          <span className="cursor" aria-hidden="true" />
        </h1>
        <p className="chapter__subtitle">{chapter.subtitle}</p>
      </header>

      <div className="chapter__body">
        {chapter.blocks.map((block, i) => (
          <Block key={i} block={block} ai={ai} />
        ))}
      </div>
    </article>
  )
}
