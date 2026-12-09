import { person } from '../content.js'

const year = new Date().getFullYear()

export default function Footer() {
  return (
    <footer id="contact" className="footer">
      <p className="footer-label">Contact</p>
      <a className="footer-email" href={`mailto:${person.email}`}>
        {person.email}
      </a>
      <ul className="footer-links">
        <li>
          <a href={person.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
        </li>
        {person.links.map((l) => (
          <li key={l.href}>
            <a href={l.href} target="_blank" rel="noreferrer">
              {l.label}
            </a>
          </li>
        ))}
      </ul>
      <p className="footer-small">© {year} {person.name}</p>
    </footer>
  )
}
