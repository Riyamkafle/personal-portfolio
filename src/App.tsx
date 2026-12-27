import Card from './Card'
import { useEffect, useRef, useState } from 'react'
import Hero from './Hero'
import { profile, featured, more, services, duties, skills, education, type Project } from './data'

const all = [...featured, ...more]
const tags = [...new Set(all.flatMap(p => p.tags))]
const ext = { target: '_blank', rel: 'noopener noreferrer' }

export default function App() {
  const [skill, setSkill] = useState('')
  const [query, setQuery] = useState('')
  const [progress, setProgress] = useState(0)
  const search = useRef<HTMLDialogElement>(null)
  const openSearch = () => { if (!search.current?.open) search.current?.showModal() }

  useEffect(() => {
    const scroll = () => setProgress(scrollY / Math.max(1, document.body.scrollHeight - innerHeight) * 100)
    const key = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); openSearch() }
    }
    addEventListener('scroll', scroll)
    addEventListener('keydown', key)
    return () => { removeEventListener('scroll', scroll); removeEventListener('keydown', key) }
  }, [])

  const toggle = () => {
    const root = document.documentElement
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark'
  }
  const found = all.filter(p => `${p.title} ${p.tags.join(' ')}`.toLowerCase().includes(query.toLowerCase()))

  return (
    <>
      <div className="progress" style={{ width: `${progress}%` }} />
      <header className="bar">
        <nav className="wrap flex flex-wrap items-center gap-4 py-4">
          <a href="#top" className="font-bold mr-auto">{profile.name}</a>
          <a href="#projects">Projects</a>
          <a href="#experience">Experience</a>
          <a href="#contact">Contact</a>
          <button onClick={openSearch}>Search</button>
          <button onClick={toggle} aria-label="Toggle theme">◐</button>
        </nav>
      </header>

      <dialog ref={search}>
        <input autoFocus className="w-full p-3 bg-transparent" placeholder="Search projects or skills" aria-label="Search projects" value={query} onChange={e => setQuery(e.target.value)} />
        {found.map(p => <a key={p.title} className="block p-2" href={p.code} {...ext}>{p.title}</a>)}
        {!found.length && <p className="p-2">No match. Try Python or SQL.</p>}
        <button className="btn mt-3" onClick={() => search.current?.close()}>Close</button>
      </dialog>

      <main id="top">
        <Hero />
        <section id="projects" className="wrap sec">
          <h2>Selected work</h2>
          <p className="mb-3 font-bold">Pick a skill to see where I used it</p>
          <div className="flex gap-2 flex-wrap mb-3">
            {tags.map(t => <button key={t} className="btn" aria-pressed={skill === t} onClick={() => setSkill(skill === t ? '' : t)}>{t}</button>)}
          </div>
          <p className="mute mb-6" aria-live="polite">{skill ? `${skill}: ${all.filter(p => p.tags.includes(skill)).map(p => p.title).join(', ')}` : 'Showing all projects.'}</p>
          <div className="cards">{featured.map((p, i) => <Card key={p.title} p={p} art={i} skill={skill} />)}</div>
          <h2 className="mt-14">More projects</h2>
          <div className="cards">{more.map((p, i) => <Card key={p.title} p={p} art={i} skill={skill} />)}</div>
        </section>

        <section id="experience" className="wrap sec">
          <h2>Experience</h2>
          <div className="row">
            <div><h3>Business Development Officer</h3><a href="https://nimble.com.np" {...ext}>Nimble Infosys</a></div>
            <ul className="list-disc pl-5">{duties.map(d => <li key={d}>{d}</li>)}</ul>
          </div>
          {services.map(([t, d]) => <div key={t} className="row"><h3>{t}</h3><p className="mute">{d}</p></div>)}
        </section>

        <section className="wrap sec">
          <h2>Skills and education</h2>
          {Object.entries(skills).map(([k, v]) => <div key={k} className="row"><h3>{k}</h3><p className="mute">{v}</p></div>)}
          <ul className="list-disc pl-5 mt-6">{education.map(e => <li key={e}>{e}</li>)}</ul>
        </section>

        <section id="contact" className="hero">
          <div className="wrap">
            <h2>Let’s talk</h2>
            <div className="flex gap-3 flex-wrap">
              {profile.email && <a className="btn solid" href={`mailto:${profile.email}`}>Email me</a>}
              <a className="btn" href={profile.linkedin} {...ext}>LinkedIn</a>
              <a className="btn" href={profile.github} {...ext}>GitHub</a>
            </div>
          </div>
        </section>
      </main>
    </>
  )
}
