import type { CSSProperties } from 'react'
import type { Project } from './data'

// name, colour, badge, text colour when selected
const skills = [
  ['Django', '#0c4b33', 'dj'],
  ['PostgreSQL', '#336791', 'Pg'],
  ['Python', '#3776ab', 'Py'],
  ['SQL', '#0369a1', '≡'],
  ['Power BI', '#f2c811', '▮', '#0f172a'],
  ['DAX', '#7c3aed', 'fx'],
  ['Excel', '#107c41', 'X'],
  ['Pandas', '#c2410c', 'pd'],
]

export default function SkillFilter({ projects, skill, onPick }: { projects: Project[]; skill: string; onPick: (s: string) => void }) {
  const count = (t: string) => projects.filter(p => p.tags.includes(t)).length

  return (
    <div className="sp">
      <p className="sp-sub">Pick a skill to see where I used it</p>
      <div className="sp-list">
        {skills.filter(([name]) => count(name)).map(([name, color, badge, on = '#fff']) => (
          <button key={name} className="sp-pill" style={{ '--c': color, '--on': on } as CSSProperties}
            aria-pressed={skill === name} onClick={() => onPick(skill === name ? '' : name)}>
            <i aria-hidden="true">{badge}</i>{name}
          </button>
        ))}
      </div>
      <p className="sp-status" aria-live="polite">
        <span aria-hidden="true" />
        {skill ? `${count(skill)} of ${projects.length} projects use ${skill}.` : `Showing all ${projects.length} projects.`}
        {skill && <button onClick={() => onPick('')}>Clear</button>}
      </p>
    </div>
  )
}
