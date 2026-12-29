import { useState } from 'react'
import Work from './Work'
import { profile } from './data'

const topics = ['A job or project', 'Research', 'Just saying hello']

export default function Extra() {
  const [topic, setTopic] = useState(topics[0])
  const [name, setName] = useState('')
  const [msg, setMsg] = useState('')
  const [copied, setCopied] = useState(false)
  const mail = `mailto:${profile.email}?subject=${encodeURIComponent(topic + (name ? ` from ${name}` : ''))}&body=${encodeURIComponent(msg)}`

  return (
    <>
      <Work />
      <section id="contact" className="wrap sec">
        <div className="post">
          <div className="post-card">
            <p className="post-small">Kathmandu, Nepal</p>
            <h2>Let’s talk</h2>
            <p>Good ideas often start with a simple hello. Tell me what you’re working on.</p>
            <a className="post-mail" href={`mailto:${profile.email}`}>{profile.email}</a>
            <div className="post-links">
              <button onClick={() => navigator.clipboard.writeText(profile.email).then(() => setCopied(true))}>{copied ? 'Copied' : 'Copy email'}</button>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
              <a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a>
            </div>
          </div>
          <div className="letter">
            <span className="stamp-mark" aria-hidden="true">✉️</span>
            <p className="letter-hi">Dear Riyam,</p>
            <div className="post-topics" role="group" aria-label="Reason for writing">
              {topics.map(t => <button key={t} aria-pressed={topic === t} onClick={() => setTopic(t)}>{t}</button>)}
            </div>
            <textarea aria-label="Your message" rows={5} placeholder="Write your message here." value={msg} onChange={e => setMsg(e.target.value)} />
            <label>With regards,<input placeholder="Your name" value={name} onChange={e => setName(e.target.value)} /></label>
            <a className="btn solid" href={mail}>Send with email app</a>
          </div>
        </div>
      </section>
    </>
  )
}
