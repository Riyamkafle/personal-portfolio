import { articles, domains, projects, hr } from './content'

const blocks = [
  { id: 'domain', title: 'Domain Knowledge', text: 'How HR, asset and workflow systems serve real organizations, and the other areas I explore with data.', items: [hr[0].title, hr[2].title, hr[3].title, `${domains.length} domains in total`] },
  { id: 'research', title: 'Research & Publications', text: 'Independent research and applied projects using public data.', items: projects.map(p => p.title) },
  { id: 'blog', title: 'Blog & Insights', text: 'Planned writing on data, information systems and business operations.', items: articles.slice(0, 3).map(a => a.title) },
]

export default function Work() {
  return (
    <>
      {blocks.map(b => (
        <section key={b.id} id={b.id} className="wrap sec over">
          <div>
            <h2>{b.title}</h2>
            <p className="mute mb-4">{b.text}</p>
            <a className="btn solid" href={`#/${b.id}`}>Explore →</a>
          </div>
          <ul>{b.items.map(t => <li key={t}><a href={`#/${b.id}`}>{t}</a></li>)}</ul>
        </section>
      ))}
    </>
  )
}
