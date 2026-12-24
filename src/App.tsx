import { useEffect, useRef, useState } from 'react'
import Hero from './Hero'
import { profile, featured, more, services, duties, skills, education, type Project } from './data'

const all = [...featured, ...more]
const tags = [...new Set(all.flatMap(p => p.tags))]
const ext = { target: '_blank', rel: 'noopener noreferrer' }

function Art({ i }: { i: number }) {
  return (
    <div className="art">
      <svg viewBox="0 0 200 90" aria-hidden="true" fill="currentColor">
        {i === 0 && <path className="draw" d="M10 70 L45 55 L75 62 L110 30 L145 45 L190 12" fill="none" stroke="currentColor" strokeWidth="5" />}
        {i === 1 && [30, 45, 38, 60, 52, 75].map((h, n) => <rect key={n} className="grow" x={15 + n * 30} y={85 - h} width="18" height={h} rx="4" />)}
        {i === 2 && Array.from({ length: 24 }, (_, n) => <rect key={n} className="grow" x={20 + (n % 8) * 21} y={12 + Math.floor(n / 8) * 26} width="15" height="18" rx="4" opacity={n % 3 ? 1 : .35} />)}
        {i === 3 && Array.from({ length: 16 }, (_, n) => <circle key={n} className="grow" cx={100 + 36 * Math.cos(n * Math.PI / 8)} cy={45 + 36 * Math.sin(n * Math.PI / 8)} r="6" opacity={.3 + n / 23} />)}
      </svg>
      Illustration
    </div>
  )
}

function Card({ p, art, skill }: { p: Project; art?: number; skill: string }) {
  const [open, setOpen] = useState(false)
  return (
    <article className={`proj ${skill && !p.tags.includes(skill) ? 'dim' : ''}`}>
      {art !== undefined && <Art i={art} />}
      <h3>{p.title}</h3>
      <div className="flex gap-2 flex-wrap">{p.tags.map(t => <span key={t} className="tag">{t}</span>)}</div>
      <button className="text-left font-bold text-(--accent)" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? 'Hide details' : 'Show details'}</button>
      {open && <p className="mute">{p.text}</p>}
      <div className="flex gap-2 flex-wrap mt-auto">
        {p.live && <a className="btn solid" href={p.live} {...ext}>Live demo</a>}
        <a className="btn" href={p.code} {...ext}>View code</a>
      </div>
    </article>
  )
}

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
    const dark = root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches
    root.dataset.theme = dark ? 'light' : 'dark'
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
          <div className="bento">{featured.map((p, i) => <Card key={p.title} p={p} art={i} skill={skill} />)}</div>
          <h2 className="mt-14">More projects</h2>
          <div className="grid md:grid-cols-2 gap-5">{more.map(p => <Card key={p.title} p={p} skill={skill} />)}</div>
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
