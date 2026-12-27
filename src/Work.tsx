import { useState } from 'react'
import { articles, categories, domains, projects, interests, future } from './content'
import { profile } from './data'

const out = (url: string) => url.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {}
const Tags = ({ list }: { list: string[] }) => <div className="flex flex-wrap gap-2">{list.map(t => <span key={t} className="tag">{t}</span>)}</div>

export default function Work() {
  const [cat, setCat] = useState('All')
  return (
    <>
      <section id="research" className="wrap sec">
        <h2>Research & Publications</h2>
        <p className="mute intro">I use quantitative methods and public data to investigate real-world patterns, at the intersection of information technology, public policy, business intelligence and statistics.</p>
        <div className="grid gap-5">
          {projects.map(p => (
            <article key={p.id} id={p.id} className="paper">
              <span className="tag">{p.status}</span>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
              <details><summary>Project details</summary>{p.details.map(([k, v]) => <p key={k}><strong>{k}:</strong> {v}</p>)}</details>
              <div className="flex flex-wrap gap-3">
                {p.links.map(([label, url]) => <a key={url} className="btn" href={url} {...out(url)}>{label}</a>)}
                {p.manuscript && <a className="btn" href={`mailto:${profile.email}?subject=Manuscript%20request`}>Manuscript on request</a>}
              </div>
            </article>
          ))}
        </div>
        <h3 className="mt-8 mb-3">Research interests</h3><Tags list={interests} />
        <h3 className="mt-6 mb-3">Areas I am interested in exploring</h3><Tags list={future} />
      </section>

      <section id="domain" className="wrap sec">
        <h2>Domain Knowledge</h2>
        <p className="mute intro">My interest in technology extends beyond programming, to how information systems and analysis can address practical challenges in different sectors.</p>
        <div className="grid md:grid-cols-2 gap-5">
          {domains.map(d => (
            <article key={d.title} className="paper">
              <span className="tag">{d.icon} {d.level}</span>
              <h3>{d.title}</h3>
              <p className="mute">{d.text}</p>
              <Tags list={d.topics} />
              {d.link && <a className="underline mt-auto" href={d.link} {...out(d.link)}>{d.linkText}</a>}
            </article>
          ))}
        </div>
      </section>

      <section id="blog" className="wrap sec">
        <h2>Blog & Insights</h2>
        <p className="mute intro">A space for observations and practical insights on how data, information systems and technology influence operations and decisions.</p>
        <div className="flex flex-wrap gap-2 mb-5">
          {['All', ...categories].map(c => <button key={c} className="btn" aria-pressed={cat === c} onClick={() => setCat(c)}>{c}</button>)}
        </div>
        <div className="grid md:grid-cols-2 gap-5">
          {articles.filter(a => cat === 'All' || a.category === cat).map(a => (
            <article key={a.title} className="paper">
              {a.cover && <img src={a.cover} alt="" loading="lazy" />}
              <small className="mute">{a.category}</small>
              <h3>{a.title}</h3>
              <p>{a.description}</p>
              <Tags list={a.tags} />
              {a.content ? (
                <details>
                  <summary>Read article</summary>
                  <small>{[a.date, a.readingTime].filter(Boolean).join(' | ')}</small>
                  {a.content.map(t => <p key={t}>{t}</p>)}
                  {a.references?.map(r => <a key={r.url} className="underline block" href={r.url} {...out(r.url)}>{r.label}</a>)}
                </details>
              ) : <span className="tag">Coming Soon</span>}
            </article>
          ))}
        </div>
      </section>
    </>
  )
}
