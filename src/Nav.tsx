import { useEffect, useState } from 'react'
import { profile } from './data'

const links = [['about', 'About'], ['projects', 'Projects'], ['experience', 'Experience'], ['domain', 'Domain'], ['research', 'Research'], ['blog', 'Blog'], ['contact', 'Contact']]

export default function Nav({ onSearch, onTheme }: { onSearch: () => void; onTheme: () => void }) {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')

  useEffect(() => {
    const scroll = () => setActive(links.filter(([id]) => {
      const el = document.getElementById(id)
      return el && el.getBoundingClientRect().top < innerHeight * .4
    }).pop()?.[0] ?? '')
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false) }
    addEventListener('scroll', scroll)
    addEventListener('keydown', key)
    return () => { removeEventListener('scroll', scroll); removeEventListener('keydown', key) }
  }, [])

  return (
    <header className="bar">
      <nav className="wrap nav" aria-label="Primary">
        <a href="#top" className="brand" onClick={() => setOpen(false)}>{profile.name}</a>
        <button className="tool" onClick={() => { setOpen(false); onSearch() }}>Search</button>
        <button className="tool" onClick={onTheme} aria-label="Toggle theme">Theme</button>
        <button className="tool burger" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}</button>
        <div id="menu" className={`menu ${open ? 'show' : ''}`}>
          {links.map(([id, label]) => (
            <a key={id} href={`#${id}`} aria-current={active === id ? 'true' : undefined} onClick={() => setOpen(false)}>{label}</a>
          ))}
        </div>
      </nav>
    </header>
  )
}
