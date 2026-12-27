import Work from './Work'
import { useState } from 'react'
import { profile } from './data'

export default function Extra() {
  const [name, setName] = useState('')
  const [msg, setMsg] = useState('')
  const [copied, setCopied] = useState(false)
  const mail = `mailto:${profile.email}?subject=${encodeURIComponent(`Portfolio enquiry from ${name}`)}&body=${encodeURIComponent(msg)}`

  return (
    <>
      <Work />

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
