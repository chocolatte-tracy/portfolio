import { useState } from 'react'
import { Link } from 'react-router-dom'
import Menu from './Menu.jsx'
import { person } from '../content.js'

function Sun() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <circle cx="8" cy="8" r="3" />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
        <line key={a} x1="8" y1="1.5" x2="8" y2="3" transform={`rotate(${a} 8 8)`} />
      ))}
    </svg>
  )
}

function Moon() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <path d="M11.5 10.5A5 5 0 0 1 5.5 4.5a5 5 0 1 0 6 6z" />
    </svg>
  )
}

export default function Header({ mode }) {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="header">
      {/* Work / Story switch: each half is a link, and the theme follows the page. */}
      <nav className="mode-switch" aria-label="Work or story">
        <Link to="/" className={mode === 'work' ? 'active' : ''} aria-current={mode === 'work' ? 'page' : undefined}>
          <Sun /> Work
        </Link>
        <Link to="/story" className={mode === 'story' ? 'active' : ''} aria-current={mode === 'story' ? 'page' : undefined}>
          <Moon /> Story
        </Link>
      </nav>

      <Link to="/" className="header-name">
        {person.name}
      </Link>

      <button
        className={`menu-button ${menuOpen ? 'open' : ''}`}
        onClick={() => setMenuOpen(!menuOpen)}
        aria-expanded={menuOpen}
        aria-controls="site-menu"
        aria-label={menuOpen ? 'Close menu' : 'Open menu'}
      >
        <span />
        <span />
        <span />
      </button>

      <Menu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </header>
  )
}
