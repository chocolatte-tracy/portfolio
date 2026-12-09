import { Link, useParams } from 'react-router-dom'
import { writing } from '../content.js'
import { isDev, writingReady } from '../ready.js'
import Draft from '../components/Draft.jsx'
import NotFound from './NotFound.jsx'

export default function WritingPage() {
  const { slug } = useParams()
  const piece = writing.find((w) => w.slug === slug)
  // Unfinished pieces don't exist in the built site.
  if (!piece || (!isDev && !writingReady(piece))) return <NotFound />

  return (
    <article className="page essay">
      <p className="page-kicker">{piece.kind}</p>
      <h1 className="page-title">{piece.title}</h1>
      <p className="page-summary">{piece.intro}</p>
      <div className="essay-body">
        {writingReady(piece) ? piece.paragraphs.map((p, i) => <p key={i}>{p}</p>) : <Draft>the text of this piece</Draft>}
      </div>
      <Link to="/story" className="next-link">
        <span>Back to</span>
        Story →
      </Link>
    </article>
  )
}
