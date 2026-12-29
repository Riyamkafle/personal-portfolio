import { skills } from './data'

const studies = [
  ['2024', 'BCA', 'Nihareeka College of IT and Management, Tribhuvan University'],
  ['2019', 'Higher Secondary', 'Sukuna Multiple Campus'],
]
const certificates = [
  ['2024', 'Advanced Data Analytics'],
  ['2023', 'Tableau & Power BI'],
]

// tile order and icon for each skill group in data.ts
const look: Record<string, [string, string]> = {
  'Data and BI': ['bt-data', 'M4 20V4M4 20h16M8 17v-5M12 17V8M16 17v-8'],
  'Business': ['bt-biz', 'M4 8h16v11H4zM9 8V5h6v3M4 13h16'],
  'Web': ['bt-web', 'M8 8l-4 4 4 4M16 8l4 4-4 4M14 5l-4 14'],
}

const Icon = ({ d }: { d: string }) => <svg viewBox="0 0 24 24" aria-hidden="true"><path d={d} /></svg>

export default function SkillsEducation() {
  return (
    <section className="wrap sec">
      <h2>Skills and education</h2>
      <div className="bt">
        {Object.entries(skills).map(([group, list]) => {
          const [kind, icon] = look[group] ?? ['bt-web', look.Web[1]]
          return (
            <article key={group} className={`bt-tile ${kind}`}>
              <header><Icon d={icon} /><h3>{group}</h3></header>
              <ul className="bt-chips">{String(list).split(/,\s*/).map(s => <li key={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</li>)}</ul>
            </article>
          )
        })}

        <article className="bt-tile bt-edu">
          <header><Icon d="M2 9l10-5 10 5-10 5zM6 11.5V16c3 3 9 3 12 0v-4.5" /><h3>Education</h3></header>
          <ol>
            {studies.map(([year, title, place]) => (
              <li key={title}><time>{year}</time><b>{title}</b><span>{place}</span></li>
            ))}
          </ol>
        </article>

        <article className="bt-tile bt-cert">
          <header><Icon d="M12 3a6 6 0 1 0 0 12 6 6 0 0 0 0-12zM9 14l-2 7 5-3 5 3-2-7" /><h3>Certifications</h3></header>
          <div>
            {certificates.map(([year, title]) => (
              <p key={title}><strong>{year}</strong><span>{title}</span></p>
            ))}
          </div>
        </article>
      </div>
    </section>
  )
}
