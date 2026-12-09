import { Link } from 'react-router-dom'
import { person, about, skills, selectedWork } from '../content.js'
import { hasText } from '../ready.js'
import Marquee from '../components/Marquee.jsx'
import Draft from '../components/Draft.jsx'

function Intro() {
  return (
    <section className="intro" aria-label="Introduction">
      <h1 className="intro-name">{person.name}</h1>
      <p className="intro-role">{person.role}</p>
      <p className="intro-contact">
        <a href={`mailto:${person.email}`}>{person.email}</a>
        <span aria-hidden="true">·</span>
        <a href={person.github} target="_blank" rel="noreferrer">
          GitHub
        </a>
      </p>
      <a href="#about" className="intro-scroll" aria-label="Scroll to About">
        ↓
      </a>
    </section>
  )
}

function About() {
  const skillLine = skills
    .filter((s) => s.group !== 'Languages')
    .map((s) => s.group)
    .join(' · ')

  return (
    <section id="about" className="section about">
      <h2 className="section-label">About</h2>
      <div className="about-grid">
        <div className="about-text">
          {hasText(about.paragraphs) ? (
            about.paragraphs.map((p, i) => <p key={i}>{p}</p>)
          ) : (
            <Draft>About, at least three sentences, in content.js → about.paragraphs</Draft>
          )}
          <p className="about-skills">
            <Link to="/skills">Skills</Link>: {skillLine}
          </p>
          {hasText(about.honors) && (
            <div className="honors">
              <h3>Honors</h3>
              <ul>
                {about.honors.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
        {about.photo ? (
          <img className="about-photo" src={about.photo} alt={about.photoAlt} />
        ) : (
          <Draft>photo, in content.js → about.photo</Draft>
        )}
      </div>
    </section>
  )
}

function ProjectCard({ project, index }) {
  return (
    <Link to={`/work/${project.slug}`} className="card">
      <span className="card-number">{String(index + 1).padStart(2, '0')}</span>
      {project.image && <img className="card-image" src={project.image} alt="" />}
      <h3 className="card-title">{project.title}</h3>
      <p className="card-summary">{project.summary}</p>
      <ul className="tags">
        {project.tags.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
      <span className="card-arrow" aria-hidden="true">
        →
      </span>
    </Link>
  )
}

function SelectedWork() {
  return (
    <section id="work" className="section work">
      <h2 className="section-label">Selected Work</h2>
      <div className="cards">
        {selectedWork.map((p, i) => (
          <ProjectCard key={p.slug} project={p} index={i} />
        ))}
      </div>
      <Link to="/more" className="more-link">
        More work →
      </Link>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <Intro />
      <About />
      <Marquee words={selectedWork.map((p) => p.shortTitle ?? p.title)} />
      <SelectedWork />
    </>
  )
}
