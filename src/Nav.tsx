import { useEffect, useState } from 'react'
import { profile } from './data'

const links = [['about', 'About'], ['projects', 'Projects'], ['experience', 'Experience'], ['domain', 'Domain'], ['research', 'Research'], ['blog', 'Blog'], ['contact', 'Contact']]

export default function Nav({ onSearch, onTheme }: { onSearch: () => void; onTheme: () => void }) {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')

  useEffect(() => {
    // highlight the section currently being read
    const scroll = () => {
      const end = innerHeight + scrollY >= document.documentElement.scrollHeight - 4
      let id = '', best = -Infinity
      for (const [key] of links) {
        const top = document.getElementById(key)?.getBoundingClientRect().top
        if (top !== undefined && top < innerHeight * (end ? 1 : .35) && top > best) { id = key; best = top }
      }
      setActive(id)
    }
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false) }
    scroll()
    addEventListener('scroll', scroll, { passive: true })
    addEventListener('resize', scroll)
    addEventListener('keydown', key)
    return () => { removeEventListener('scroll', scroll); removeEventListener('resize', scroll); removeEventListener('keydown', key) }
  }, [])

  return (
    <header className="bar nb-bar">
      <nav className="wrap nb" aria-label="Primary">
        <a href="#top" className="nb-brand" onClick={() => setOpen(false)}>
          <span aria-hidden="true">RK</span>{profile.name}
        </a>
        <div id="menu" className={`nb-links ${open ? 'open' : ''}`}>
          {links.map(([id, label]) => (
            <a key={id} href={`#${id}`} aria-current={active === id ? 'location' : undefined} onClick={() => setOpen(false)}>{label}</a>
          ))}
        </div>
        <button className="nb-btn" onClick={() => { setOpen(false); onSearch() }} aria-label="Search projects" title="Search (Ctrl+K)">⌕</button>
        <button className="nb-btn" onClick={onTheme} aria-label="Toggle theme" title="Light or dark">◐</button>
        <button className="nb-btn nb-burger" aria-label="Menu" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>{open ? '✕' : '☰'}</button>
      </nav>
    </header>
  )
}
