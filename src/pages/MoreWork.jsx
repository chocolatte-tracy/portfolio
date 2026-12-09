import { Link } from 'react-router-dom'
import { moreWork } from '../content.js'
import { hasText } from '../ready.js'
import Figures from '../components/Figures.jsx'

const slugify = (t) => t.toLowerCase().replace(/[^a-z0-9]+/g, '-')

export default function MoreWork() {
  return (
    <div className="page more">
      <p className="page-kicker">More Work</p>
      <h1 className="page-title">Other things I’ve made</h1>
      <ol className="more-list">
        {moreWork.map((w) => (
          <li key={w.title} id={slugify(w.title)} className="more-item">
            <h2>{w.title}</h2>
            <p className="more-team">{w.team}</p>
            <p>{w.summary}</p>
            {hasText(w.details) && (
              <ul>
                {w.details.map((d, i) => (
                  <li key={i}>{d}</li>
                ))}
              </ul>
            )}
            {hasText(w.images) && <Figures images={w.images} />}
            <ul className="tags">
              {w.tags.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
            {(w.page || hasText(w.links)) && (
              <p className="page-links">
                {w.page && (
                  <Link to={w.page} className="button">
                    Read more →
                  </Link>
                )}
                {w.links.map((l) => (
                  <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className="button">
                    {l.label} ↗
                  </a>
                ))}
              </p>
            )}
          </li>
        ))}
      </ol>
    </div>
  )
}
