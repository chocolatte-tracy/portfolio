import { Link, useParams } from 'react-router-dom'
import { selectedWork } from '../content.js'
import { hasText } from '../ready.js'
import Draft from '../components/Draft.jsx'
import NotFound from './NotFound.jsx'

// Screenshots and photos: put files in /public/images and list them in content.js
// as images: [{ src: '/images/pathways-plan.png', alt: '...', caption: '...' }]
export function Figures({ images }) {
  return (
    <div className="figures">
      {images.map((img) => (
        <figure key={img.src}>
          <img src={img.src} alt={img.alt} loading="lazy" />
          {img.caption && <figcaption>{img.caption}</figcaption>}
        </figure>
      ))}
    </div>
  )
}

// One template for every Selected Work page. The words come from content.js.
export default function ProjectPage() {
  const { slug } = useParams()
  const index = selectedWork.findIndex((p) => p.slug === slug)
  if (index === -1) return <NotFound />

  const project = selectedWork[index]
  const next = selectedWork[(index + 1) % selectedWork.length]

  return (
    <article className="page project">
      {project.contentNote && <p className="content-note">{project.contentNote}</p>}

      <p className="page-kicker">{String(index + 1).padStart(2, '0')} · Selected Work</p>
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

      {project.bigNumber && (
        <figure className="big-number">
          <span>{project.bigNumber.value}</span>
          <figcaption>{project.bigNumber.caption}</figcaption>
        </figure>
      )}

      {project.sections.map((s) => {
        const empty = !hasText(s.paragraphs) && !hasText(s.list)
        if (empty) {
          return <Draft key={s.heading}>section “{s.heading}”</Draft>
        }
        return (
          <section key={s.heading} className="page-section">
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

      <Link to={`/work/${next.slug}`} className="next-link">
        <span>Next</span>
        {next.shortTitle ?? next.title} →
      </Link>
    </article>
  )
}
