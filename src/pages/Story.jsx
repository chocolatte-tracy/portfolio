import { Link } from 'react-router-dom'
import { about, writing, writingMore, timeline, questions, storyPhotos, drawing } from '../content.js'
import Figures from '../components/Figures.jsx'
import Photo from '../components/Photo.jsx'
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

      <Figures images={storyPhotos} />

      <section className="page-section">
        <h2>Questions I keep returning to</h2>
        <ul className="questions">
          {questions.map((item) => (
            <li key={item.q}>
              <blockquote>{item.q}</blockquote>
              <Link to={item.from.to}>from {item.from.label} →</Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="page-section">
        <h2>How I got here</h2>
        <ol className="timeline">
          {timeline.map((t) => (
            <li key={t.when + t.where}>
              <p className="timeline-when">{t.when}</p>
              <p className="timeline-where">{t.where}</p>
              <ul>
                {t.items.map((item, i) => (
                  <li key={i}>
                    {typeof item === 'string' ? item : item.to ? (
                      <Link className="timeline-link" to={item.to}>{item.text} →</Link>
                    ) : (
                      <>
                        {item.text}{' '}
                        <a href={item.href} target="_blank" rel="noreferrer">{item.label} ↗</a>
                      </>
                    )}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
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

        {writingMore.length > 0 ? (
          <div id="writing-more" className="writing-more">
            <h3>More</h3>
            {writingMore.map((m) => (
              <details key={m.title} className="writing-more-item" lang={m.lang}>
                <summary>
                  <span className="writing-kind">{[m.kind, m.date].filter(Boolean).join(' · ')}</span>
                  <span className="writing-more-title">{m.title}</span>
                </summary>
                <div className="writing-more-body">
                  {(m.text || []).map((t, i) => <p key={i}>{t}</p>)}
                  {m.to && <Link className="timeline-link" to={m.to}>{m.linkLabel || 'Read more'} →</Link>}
                  {m.href && <a href={m.href} target="_blank" rel="noreferrer">{m.linkLabel || 'Read more'} ↗</a>}
                </div>
              </details>
            ))}
          </div>
        ) : (
          <Draft>Writing → More: add short pieces in content.js → writingMore</Draft>
        )}
      </section>

      <section id="drawing" className="page-section wide">
        <h2>Drawing & design</h2>
        {drawing.map((group) => (
          <div key={group.title} className="drawing-group">
            <h3>{group.title}</h3>
            <p className="drawing-note">{group.note}</p>
            <div className={`gallery count-${group.images.length}`}>
              {group.images.map((img) => (
                <Photo key={img.src} {...img} />
              ))}
            </div>
          </div>
        ))}
      </section>
    </div>
  )
}
