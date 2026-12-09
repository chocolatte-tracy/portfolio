import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { selectedWork, writing, writingMore } from '../content.js'
import { isDev, writingReady } from '../ready.js'

// The menu is built from content.js, so a new project or essay shows up here
// without touching this file. Groups with children open and close on click.
function buildItems() {
  return [
    {
      label: 'Selected Work',
      children: selectedWork.map((p) => ({ label: p.shortTitle ?? p.title, to: `/work/${p.slug}` })),
    },
    { label: 'More Work', to: '/more' },
    {
      label: 'Writing',
      children: writing
        .filter((w) => isDev || writingReady(w))
        .map((w) => ({ label: w.title.split(':')[0], to: `/writing/${w.slug}` }))
        .concat(writingMore.length > 0 ? [{ label: 'More', to: '/story#writing-more' }] : []),
    },
    { label: 'Drawing', to: '/story#drawing' },
    { label: 'Skills', to: '/skills' },
    { label: 'About', to: '/#about' },
    { label: 'Contact', to: '/#contact' },
  ]
}

export default function Menu({ open, onClose }) {
  const [expanded, setExpanded] = useState(null)
  const items = buildItems()

  // Escape closes the menu.
  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  return (
    <div id="site-menu" className={`menu ${open ? 'open' : ''}`} aria-hidden={!open}>
      <ul>
        {items.map((item, i) => (
          <li key={item.label} style={{ '--i': i }}>
            {item.children ? (
              <>
                <button
                  className="menu-item"
                  aria-expanded={expanded === item.label}
                  onClick={() => setExpanded(expanded === item.label ? null : item.label)}
                  tabIndex={open ? 0 : -1}
                >
                  {item.label}
                  <span className="menu-plus" aria-hidden="true">+</span>
                </button>
                <div className={`submenu ${expanded === item.label ? 'show' : ''}`}>
                  <ul>
                  {item.children.map((c) => (
                    <li key={c.to}>
                      <Link to={c.to} onClick={onClose} tabIndex={open && expanded === item.label ? 0 : -1}>
                        {c.label}
                      </Link>
                    </li>
                  ))}
                  </ul>
                </div>
              </>
            ) : (
              <Link className="menu-item" to={item.to} onClick={onClose} tabIndex={open ? 0 : -1}>
                {item.label}
              </Link>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}
