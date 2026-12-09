import { Link } from 'react-router-dom'
import { skills } from '../content.js'

export default function Skills() {
  return (
    <div className="page skills">
      <p className="page-kicker">Skills</p>
      <h1 className="page-title">What I work with</h1>
      <div className="skill-groups">
        {skills.map((s) => (
          <section key={s.group} className="skill-group">
            <h2>{s.group}</h2>
            <ul className="tags">
              {s.items.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
            {s.usedIn.length > 0 && (
              <p className="skill-evidence">
                Used in:{' '}
                {s.usedIn.map((u, i) => (
                  <span key={u.to}>
                    {i > 0 && ', '}
                    <Link to={u.to}>{u.label}</Link>
                  </span>
                ))}
              </p>
            )}
          </section>
        ))}
      </div>
    </div>
  )
}
