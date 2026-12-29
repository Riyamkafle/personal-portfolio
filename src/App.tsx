import SkillsEducation from './SkillsEducation'
import Experience from './Experience'
import Footer from './Footer'
import SkillFilter from './SkillFilter'
import Beyond from './Beyond'
import Extra from './Extra'
import Nav from './Nav'
import Card from './Card'
import { useEffect, useRef, useState } from 'react'
import Hero from './Hero'
import { profile, featured, more, type Project } from './data'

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
      <Nav onSearch={openSearch} onTheme={toggle} />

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
          <SkillFilter projects={all} skill={skill} onPick={setSkill} />
          <div className="cards">{featured.map((p, i) => <Card key={p.title} p={p} art={i} skill={skill} />)}</div>
          <h2 className="mt-14">More projects</h2>
          <div className="cards">{more.map((p, i) => <Card key={p.title} p={p} art={i} skill={skill} />)}</div>
        </section>

        <Experience />

        <SkillsEducation />

        <Extra />
        <Beyond />
      </main>
      <Footer />
    </>
  )
}
