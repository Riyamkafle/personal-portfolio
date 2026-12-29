import { duties, services } from './data'

// simple line icons, one per area
const icons = [
  'M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h7',
  'M4 5h16v11H9l-5 4zM8 10h8',
  'M4 20V4M4 20h16M8 17v-5M12 17V8M16 17v-8',
  'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM16 16l5 5',
]

export default function Experience() {
  return (
    <section id="experience" className="wrap sec">
      <h2>Experience</h2>

      <article className="xp-role">
        <div className="xp-who">
          <span className="xp-now">Current role</span>
          <h3>Business Development Officer</h3>
          <a href="https://nimble.com.np" target="_blank" rel="noopener noreferrer">Nimble Infosys ↗</a>
          <p>Kathmandu, Nepal</p>
        </div>
        <ul>{duties.map(d => <li key={d}>{d}</li>)}</ul>
      </article>

      <div className="xp-grid">
        {services.map(([title, text], i) => (
          <article key={title} className="xp-card">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d={icons[i % icons.length]} /></svg>
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
