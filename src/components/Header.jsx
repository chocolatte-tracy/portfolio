import { useEffect, useRef, useState } from 'react'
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
  const zone = useRef(null)
  const closeTimer = useRef(null)

  // With a mouse, the menu closes by itself once the pointer leaves the button
  // and the panel. A short delay forgives a quick slip past the edge.
  const onLeave = (e) => {
    if (e.pointerType !== 'mouse') return
    closeTimer.current = setTimeout(() => setMenuOpen(false), 250)
  }
  const onEnter = () => clearTimeout(closeTimer.current)

  // A click or tap anywhere outside the menu also closes it (useful on phones).
  useEffect(() => {
    if (!menuOpen) return
    const onDown = (e) => {
      if (!zone.current.contains(e.target)) setMenuOpen(false)
    }
    document.addEventListener('pointerdown', onDown)
    return () => document.removeEventListener('pointerdown', onDown)
  }, [menuOpen])

  useEffect(() => () => clearTimeout(closeTimer.current), [])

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

      <div ref={zone} className="menu-zone" onPointerLeave={onLeave} onPointerEnter={onEnter}>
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
      </div>
    </header>
  )
}
