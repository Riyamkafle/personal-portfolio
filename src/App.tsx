import { useState } from 'react'
import { profile, featured, more, services, duties, skills, education, type Project } from './data'

const flow = [
  ['Listen', 'I gather and analyze what the client actually needs.'],
  ['Document', 'I turn it into a BRD the technical team can build from.'],
  ['Analyze', 'I clean and query data with SQL and Python.'],
  ['Show', 'I build dashboards that make the answer easy to see.'],
]

const ext = { target: '_blank', rel: 'noopener noreferrer' }

const Links = ({ p }: { p: Project }) => (
  <div className="flex gap-3 flex-wrap mt-4">
    {p.live && <a className="btn solid" href={p.live} {...ext}>Live demo</a>}
    <a className="btn" href={p.code} {...ext}>View code</a>
  </div>
)

const Tags = ({ p }: { p: Project }) => (
  <div className="flex gap-2 flex-wrap mt-3">{p.tags.map(t => <span key={t} className="tag">{t}</span>)}</div>
)

export default function App() {
  const [step, setStep] = useState(0)
  const [filter, setFilter] = useState('All')
  const toggle = () => {
    const root = document.documentElement
    const dark = root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches
    root.dataset.theme = dark ? 'light' : 'dark'
  }

  return (
    <>
      <header className="bar">
        <nav className="wrap flex flex-wrap items-center gap-5 py-4">
          <a href="#top" className="font-semibold mr-auto">{profile.name}</a>
          <a href="#projects">Projects</a>
          <a href="#experience">Experience</a>
          <a href="#contact">Contact</a>
          <button onClick={toggle} aria-label="Toggle theme">◐</button>
        </nav>
      </header>

      <main id="top">
        <div className="hero">
          <div className="wrap hero-grid">
            <div>
              <h1>I turn business needs into working insight.</h1>
              <p className="text-lg mt-5 opacity-85">Business Development Officer in Kathmandu, working between clients, technical teams and data.</p>
              <div className="flex gap-3 flex-wrap mt-8">
                <a className="btn solid" href="#projects">See my projects</a>
                <a className="btn" href="#contact">Contact me</a>
              </div>
            </div>
            <div className="panel">
              <div className="steps">
                {flow.map(([name], i) => (
                  <button key={name} className={`step ${i <= step ? 'on' : ''}`} aria-pressed={i === step} onClick={() => setStep(i)}>{name}</button>
                ))}
              </div>
              <h3>{flow[step][0]}</h3>
              <p className="mt-2 min-h-20">{flow[step][1]}</p>
            </div>
          </div>
        </div>

        <section id="projects" className="wrap sec">
          <h2>Selected work</h2>
          {featured.map(p => (
            <article key={p.title} className="row">
              <h3>{p.title}</h3>
              <div><p className="mute">{p.text}</p><Tags p={p} /><Links p={p} /></div>
            </article>
          ))}
          <h2 className="mt-12">More projects</h2>
          <div className="flex gap-2 flex-wrap mb-6">
            {['All', 'Python', 'SQL', 'Power BI'].map(f => (
              <button key={f} className="btn" aria-pressed={filter === f} onClick={() => setFilter(f)}>{f}</button>
            ))}
          </div>
          <div className="grid md:grid-cols-2 gap-5">
            {more.filter(p => filter === 'All' || p.tags.includes(filter)).map(p => (
              <article key={p.title} className="card"><h3>{p.title}</h3><p className="mute mt-2">{p.text}</p><Tags p={p} /><Links p={p} /></article>
            ))}
          </div>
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
