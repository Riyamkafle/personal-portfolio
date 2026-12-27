import { useState } from 'react'
import { research, domain, posts } from './content'
import { profile } from './data'

export default function Extra() {
  const [tab, setTab] = useState(0)
  const [name, setName] = useState('')
  const [msg, setMsg] = useState('')
  const [copied, setCopied] = useState(false)
  const mail = `mailto:${profile.email}?subject=${encodeURIComponent(`Portfolio enquiry from ${name}`)}&body=${encodeURIComponent(msg)}`

  return (
    <>
      <section id="research" className="wrap sec">
        <h2>Research</h2>
        {research.map(r => (
          <article key={r.title} className="paper">
            <span className="tag">{r.status}</span>
            <h3>{r.title}</h3>
            <p className="mute">{r.text}</p>
            {r.link && <a className="btn" href={r.link} target="_blank" rel="noopener noreferrer">Read paper</a>}
          </article>
        ))}
      </section>

      <section id="domain" className="wrap sec">
        <h2>People, property and process</h2>
        <p className="mute mb-5 max-w-2xl">I work at <a className="underline" href="https://nimble.com.np" target="_blank" rel="noopener noreferrer">Nimble Infosys</a>, which builds HR, asset and workflow software for organizations in Nepal. Good systems start with how an organization really works.</p>
        <div className="flex flex-wrap gap-2 mb-4">
          {domain.map(([n], i) => <button key={n} className="btn" aria-pressed={tab === i} onClick={() => setTab(i)}>{n}</button>)}
        </div>
        <div className="paper">
          <h3>{domain[tab][0]}</h3>
          <p>{domain[tab][1]}</p>
          <p className="mute"><strong>A question I would ask:</strong> {domain[tab][2]}</p>
        </div>
      </section>

      <section id="blog" className="wrap sec">
        <h2>Blog</h2>
        <div className="grid md:grid-cols-2 gap-5">
          {posts.map(p => (
            <details key={p.title} className="paper">
              <summary>{p.title}</summary>
              {p.body.map(t => <p key={t} className="mute">{t}</p>)}
            </details>
          ))}
        </div>
      </section>

      <section id="contact" className="wrap sec">
        <h2>Let’s talk</h2>
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <p className="mb-2">Kathmandu, Nepal</p>
            <p className="mb-4"><a href={`mailto:${profile.email}`}>{profile.email}</a></p>
            <div className="flex flex-wrap gap-3">
              <button className="btn" onClick={() => navigator.clipboard.writeText(profile.email).then(() => setCopied(true))}>{copied ? 'Copied' : 'Copy email'}</button>
              <a className="btn" href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
              <a className="btn" href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a>
            </div>
          </div>
          <div className="paper">
            <label>Your name<input className="field" value={name} onChange={e => setName(e.target.value)} /></label>
            <label>Message<textarea className="field" rows={4} value={msg} onChange={e => setMsg(e.target.value)} /></label>
            <a className="btn solid" href={mail}>Open in email app</a>
          </div>
        </div>
      </section>
    </>
  )
}
