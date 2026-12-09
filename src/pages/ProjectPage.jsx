import { Link, useParams } from 'react-router-dom'
import { selectedWork, workPages } from '../content.js'
import { hasText } from '../ready.js'
import Draft from '../components/Draft.jsx'
import Figures from '../components/Figures.jsx'
import Photo from '../components/Photo.jsx'
import NotFound from './NotFound.jsx'

// One template for every Selected Work page. The words come from content.js.
export default function ProjectPage() {
  const { slug } = useParams()
  const index = selectedWork.findIndex((p) => p.slug === slug)
  const extra = workPages.find((p) => p.slug === slug)
  if (index === -1 && !extra) return <NotFound />

  // A More Work page links back to the list instead of to the next Selected Work.
  const project = extra ?? selectedWork[index]
  const next = extra ? null : selectedWork[(index + 1) % selectedWork.length]

  return (
    <article className="page project">
      {project.contentNote && <p className="content-note">{project.contentNote}</p>}

      <p className="page-kicker">{extra ? 'More Work' : `${String(index + 1).padStart(2, '0')} · Selected Work`}</p>
      <h1 className="page-title">{project.title}</h1>
      <p className="page-summary">{project.summary}</p>

      <dl className="meta">
        {project.meta.map(([k, v]) => (
          <div key={k}>
            <dt>{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
        {hasText(project.tags) && (
          <div>
            <dt>Methods & tools</dt>
            <dd>{project.tags.join(', ')}</dd>
          </div>
        )}
      </dl>

      {hasText(project.links) && (
        <p className="page-links">
          {project.links.map((l) => (
            <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className="button">
              {l.label} ↗
            </a>
          ))}
        </p>
      )}

      {project.hero && <Photo className="page-hero" ratio="16 / 9" {...project.hero} />}

      {project.bigNumber && (
        <figure className="big-number">
          <span>{project.bigNumber.value}</span>
          <figcaption>{project.bigNumber.caption}</figcaption>
        </figure>
      )}

      {project.sections.map((s) => {
        const empty = !hasText(s.paragraphs) && !hasText(s.list) && !hasText(s.images)
        if (empty) {
          return <Draft key={s.heading}>section “{s.heading}”</Draft>
        }
        return (
          <section key={s.heading} id={s.heading.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')} className="page-section">
            <h2>{s.heading}</h2>
            {s.paragraphs?.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
            {hasText(s.images) && <Figures images={s.images} />}
            {hasText(s.list) && (
              <ul>
                {s.list.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            )}
          </section>
        )
      })}

      {next ? (
        <Link to={`/work/${next.slug}`} className="next-link">
          <span>Next</span>
          {next.shortTitle ?? next.title} →
        </Link>
      ) : (
        <Link to={`/more#${project.slug}`} className="next-link">
          <span>Back to</span>
          More Work →
        </Link>
      )}
    </article>
  )
}
