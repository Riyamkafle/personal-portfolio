import { useEffect, useState } from 'react'
import { profile, featured } from './data'

const ext = { target: '_blank', rel: 'noopener noreferrer' }
const sections = [['about', 'About'], ['projects', 'Projects'], ['experience', 'Experience'], ['research', 'Research'], ['blog', 'Blog'], ['contact', 'Contact']]
const now = () => new Date().toLocaleTimeString('en-US', { timeZone: 'Asia/Kathmandu', hour: 'numeric', minute: '2-digit' })

export default function Footer() {
  const [time, setTime] = useState(now)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    const t = setInterval(() => setTime(now()), 10000)
    return () => clearInterval(t)
  }, [])

  const copy = () => navigator.clipboard.writeText(profile.email).then(() => {
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  })

  return (
    <footer className="ft">
      <div className="wrap ft-in">
        <div className="ft-cta">
          <div>
            <h2>Have data to make sense of?</h2>
            <p>Tell me about your project or opportunity.</p>
          </div>
          <div className="ft-buttons">
            <a className="ft-main" href={`mailto:${profile.email}`}>Email me ↗</a>
            <button onClick={copy} aria-live="polite">{copied ? 'Copied ✓' : 'Copy email'}</button>
          </div>
        </div>

        <div className="ft-grid">
          <div>
            <p className="ft-name">{profile.name}</p>
            <p>I turn business needs into working insight.</p>
            <p className="ft-time"><span aria-hidden="true" />Kathmandu · {time}</p>
          </div>
          <nav aria-label="Footer">
            <h3>Explore</h3>
            <ul className="ft-two">{sections.map(([id, label]) => <li key={id}><a href={`#${id}`}>{label}</a></li>)}</ul>
          </nav>
          <div>
            <h3>Featured work</h3>
            <ul>{featured.map(p => <li key={p.title}><a href={p.live ?? p.code} {...ext}>{p.title}</a></li>)}</ul>
          </div>
          <div>
            <h3>Connect</h3>
            <ul>
              <li><a href={profile.linkedin} {...ext}>LinkedIn ↗</a></li>
              <li><a href={profile.github} {...ext}>GitHub ↗</a></li>
              {profile.resume && <li><a href={profile.resume} download>Download CV ↓</a></li>}
            </ul>
          </div>
        </div>

        <div className="ft-end">
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <a href="#top">Back to top ↑</a>
        </div>
      </div>
    </footer>
  )
}
