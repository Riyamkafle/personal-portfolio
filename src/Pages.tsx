import { articles, domains, projects, interests, future, hr } from './content'
import { profile } from './data'

const out = (u: string) => u.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {}
const Tags = ({ list }: { list: string[] }) => <div className="flex flex-wrap gap-2">{list.map(t => <span key={t} className="tag">{t}</span>)}</div>
const names: Record<string, string> = { domain: 'Domain Knowledge', research: 'Research', blog: 'Blog & Insights' }

export default function Pages({ page }: { page: string }) {
  const current = names[page] ? page : 'domain'
  const items = current === 'domain' ? [...hr.map(h => [h.id, h.title]), ['other', 'Other domains']]
    : current === 'research' ? [...projects.map(p => [p.id, p.id === 'visa' ? 'Visa grant rates' : 'NEA energy data']), ['interests', 'Interests']]
    : articles.map((a, i) => [`post${i}`, a.title])
  const go = (id: string) => document.getElementById(id)?.scrollIntoView()

  return (
    <div className="wrap page">
      <aside className="side">
        <a href="#top" className="font-bold">← {profile.name}</a>
        <nav aria-label="Pages">{Object.entries(names).map(([k, v]) => <a key={k} href={`#/${k}`} aria-current={k === current ? 'page' : undefined}>{v}</a>)}</nav>
        <div className="toc">{items.map(([id, label]) => <button key={id} onClick={() => go(id)}>{label}</button>)}</div>
        <a className="btn" href="#contact">Contact me</a>
      </aside>
      <main className="grid gap-5 content-start">
        <h1>{names[current]}</h1>
        {current === 'domain' && <>
          <p className="mute">My notes on the field I work around, in my own words.</p>
          {hr.map(h => <article key={h.id} id={h.id} className="paper"><h3>{h.title}</h3><p>{h.text}</p><Tags list={h.points} /></article>)}
          <h2 id="other">Other domains</h2>
          {domains.map(d => (
            <article key={d.title} className="paper">
              <span className="tag">{d.level}</span><h3>{d.title}</h3><p>{d.text}</p><Tags list={d.topics} />
              {d.link && <a className="underline" href={d.link.startsWith('#') ? '#/research' : d.link} {...out(d.link)}>{d.linkText}</a>}
            </article>
          ))}
        </>}
        {current === 'research' && <>
          {projects.map(p => (
            <article key={p.id} id={p.id} className="paper">
              <span className="tag">{p.status}</span><h3>{p.title}</h3><p>{p.text}</p>
              {p.details.map(([k, v]) => <p key={k}><strong>{k}:</strong> {v}</p>)}
              <div className="flex flex-wrap gap-3">
                {p.links.map(([l, u]) => <a key={u} className="btn" href={u} {...out(u)}>{l}</a>)}
                {p.manuscript && <a className="btn solid" href={`mailto:${profile.email}?subject=Manuscript%20request`}>Manuscript available on request</a>}
              </div>
            </article>
          ))}
          <div id="interests" className="paper"><h3>Research interests</h3><Tags list={interests} /><h3>Areas I want to explore</h3><Tags list={future} /></div>
        </>}
        {current === 'blog' && articles.map((a, i) => (
          <article key={a.title} id={`post${i}`} className="paper">
            <small className="mute">{[a.category, a.date, a.readingTime].filter(Boolean).join(' | ')}</small>
            {a.cover && <img src={a.cover} alt="" />}
            <h3>{a.title}</h3><p>{a.description}</p><Tags list={a.tags} />
            {a.content ? a.content.map(t => <p key={t}>{t}</p>) : <span className="tag">Coming Soon</span>}
            {a.references?.map(r => <a key={r.url} className="underline" href={r.url} {...out(r.url)}>{r.label}</a>)}
          </article>
        ))}
      </main>
    </div>
  )
}
