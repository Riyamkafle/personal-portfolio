import { useState } from 'react'
import type { Project } from './data'

const ext = { target: '_blank', rel: 'noopener noreferrer' }

const kinds: Record<string, string> = {
  'australia-nepal-visa-analytics': 'Dashboard',
  'nea-nepal-flood-dashboard': 'Baseline',
  'Aarambha_hospital_analysis': 'Healthcare',
  'DHS-Family-Planning-Analysis-Python': 'Survey data',
}

export default function Card({ p, skill }: { p: Project; art: number; skill: string }) {
  const [noImage, setNoImage] = useState(false)
  if (skill && !p.tags.includes(skill)) return null

  return (
    <article className="pj">
      <div className="pj-shot">
        {noImage ? <small>Screenshot coming soon</small> : <img src={`/projects/${p.code.split('/').pop()}.webp`} alt={`${p.title} screenshot`} loading="eager" fetchPriority="low" decoding="async" width="1000" height="563" onError={() => setNoImage(true)} />}
      </div>
      <div className="pj-body">
        <div className="pj-meta">
          <span><span className="pj-num" aria-hidden="true" /><span className="pj-kind">{kinds[p.code.split('/').pop()!]}</span></span>
          {p.live && <span className="pj-live">Live</span>}
        </div>
        <h3>{p.title}</h3>
        <p>{p.text}</p>
        <ul>{p.tags.map(t => <li key={t}>{t}</li>)}</ul>
        <div className="pj-actions">
          {p.live && <a className="pj-main" href={p.live} {...ext}>Live demo ↗</a>}
          <a href={p.code} {...ext}>View code ↗</a>
        </div>
      </div>
    </article>
  )
}
