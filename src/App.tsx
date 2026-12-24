import { useState, type ReactNode } from 'react'
import { profile, featured, more, services, duties, skills, education, type Project } from './data'

const Link = ({ href, children }: { href: string; children: ReactNode }) => (
  <a className="btn" href={href} {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{children}</a>
)

const Section = ({ id, title, children }: { id: string; title: string; children: ReactNode }) => (
  <section id={id} className="wrap py-14 border-t border-(--line)">
    <h2 className="text-3xl mb-8">{title}</h2>
    {children}
  </section>
)

const Card = ({ p }: { p: Project }) => (
  <article className="card flex flex-col gap-3">
    <h3 className="text-xl">{p.title}</h3>
    <p className="mute">{p.text}</p>
    <p className="text-sm text-(--accent)">{p.tags.join(' · ')}</p>
    <div className="flex gap-2 mt-auto pt-2">
      {p.live && <Link href={p.live}>Live demo</Link>}
      <Link href={p.code}>Code</Link>
    </div>
  </article>
)

export default function App() {
  const [filter, setFilter] = useState('All')
  const toggle = () => {
    const root = document.documentElement
    const dark = root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches
    root.dataset.theme = dark ? 'light' : 'dark'
  }
  const shown = more.filter(p => filter === 'All' || p.tags.includes(filter))

  return (
    <>
      <header className="sticky top-0 z-10 bg-(--bg) border-b border-(--line)">
        <nav className="wrap flex flex-wrap items-center gap-4 py-4 text-sm">
          <a href="#top" className="font-semibold mr-auto">{profile.name}</a>
          <a href="#projects">Projects</a>
          <a href="#experience">Experience</a>
          <a href="#contact">Contact</a>
          <button onClick={toggle} aria-label="Toggle theme">◐</button>
        </nav>
      </header>

      <main id="top">
        <div className="wrap py-20">
          <p className="text-(--accent) font-semibold mb-3">Business Development Officer · Kathmandu</p>
          <h1 className="text-4xl md:text-6xl max-w-3xl leading-tight">From business requirements to working insight.</h1>
          <p className="mute text-lg max-w-2xl mt-6">I work between clients and technical teams, write BRDs and technical documents, and build analytics projects from data cleaning to dashboards.</p>
          <div className="flex flex-wrap gap-3 mt-8">
            <Link href="#projects">View projects</Link>
            <Link href="#contact">Contact me</Link>
            {profile.resume && <Link href={profile.resume}>Resume</Link>}
          </div>
        </div>

        <Section id="services" title="What I do">
          <div className="grid sm:grid-cols-2 gap-4">
            {services.map(([t, d]) => <div key={t} className="card"><h3 className="text-lg mb-2">{t}</h3><p className="mute">{d}</p></div>)}
          </div>
        </Section>

        <Section id="experience" title="Experience">
          <h3 className="text-xl">Business Development Officer, <a className="text-(--accent)" href="https://nimble.com.np" target="_blank" rel="noopener noreferrer">Nimble Infosys</a></h3>
          <p className="mute mb-4">Enterprise software: HRMS, payroll, inventory, fixed assets and workflow.</p>
          <ul className="list-disc pl-5 space-y-1">{duties.map(d => <li key={d}>{d}</li>)}</ul>
        </Section>

        <Section id="projects" title="Featured projects">
          <div className="grid md:grid-cols-2 gap-5">{featured.map(p => <Card key={p.title} p={p} />)}</div>
          <h2 className="text-2xl mt-14 mb-4">More projects</h2>
          <div className="flex flex-wrap gap-2 mb-5">
            {['All', 'Python', 'SQL', 'Power BI'].map(f => (
              <button key={f} className={`btn ${filter === f ? 'underline' : ''}`} aria-pressed={filter === f} onClick={() => setFilter(f)}>{f}</button>
            ))}
          </div>
          <div className="grid md:grid-cols-2 gap-5">{shown.map(p => <Card key={p.title} p={p} />)}</div>
        </Section>

        <Section id="about" title="Skills and education">
          {Object.entries(skills).map(([k, v]) => <p key={k} className="mb-3"><strong>{k}:</strong> <span className="mute">{v}</span></p>)}
          <ul className="list-disc pl-5 mt-6 space-y-1">{education.map(e => <li key={e}>{e}</li>)}</ul>
        </Section>

        <Section id="contact" title="Let's talk">
          <div className="flex flex-wrap gap-3">
            {profile.email && <Link href={`mailto:${profile.email}`}>Email me</Link>}
            {profile.email && <button className="btn" onClick={() => navigator.clipboard.writeText(profile.email)}>Copy email</button>}
            <Link href={profile.linkedin}>LinkedIn</Link>
            <Link href={profile.github}>GitHub</Link>
          </div>
        </Section>
      </main>
      <footer className="wrap py-8 text-sm mute">© 2026 {profile.name}</footer>
    </>
  )
}
