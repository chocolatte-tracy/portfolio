import { Link } from 'react-router-dom'
import { about, writing } from '../content.js'
import { hasText, isDev, writingReady } from '../ready.js'
import Draft from '../components/Draft.jsx'

// The night side of the site: who Siyuan is, and the things she writes.
export default function Story() {
  const pieces = writing.filter((w) => isDev || writingReady(w))

  return (
    <div className="page story">
      <p className="page-kicker">Story</p>
      <h1 className="page-title">About me, and what I write</h1>

      <section className="page-section">
        {hasText(about.paragraphs) ? (
          about.paragraphs.map((p, i) => <p key={i}>{p}</p>)
        ) : (
          <Draft>About, in content.js → about.paragraphs</Draft>
        )}
      </section>

      <section className="page-section">
        <h2>Writing</h2>
        <ul className="writing-list">
          {pieces.map((w) => (
            <li key={w.slug}>
              <Link to={`/writing/${w.slug}`}>
                <span className="writing-kind">{w.kind}</span>
                <span className="writing-title">{w.title}</span>
                <span className="writing-intro">{w.intro}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
