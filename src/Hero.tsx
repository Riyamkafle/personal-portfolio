import Greet from "./Greet"
import { useEffect, useState } from 'react'

const flow = [
  ['Client need', 'I gather and analyze what the client actually needs.'],
  ['BRD', 'I turn it into a document the technical team can build from.'],
  ['Data', 'I clean and query data with SQL and Python.'],
  ['Dashboard', 'I build dashboards that make the answer easy to see.'],
]
const sizes = [6, 8, 11, 15]

function spot(i: number, step: number) {
  let g = 0, n = i
  while (n >= sizes[g]) n -= sizes[g++]
  if (step === 0) return [(i * 137) % 290 + 15, (i * 89) % 170 + 15]
  if (step === 1) return [55 + (i % 8) * 30, 40 + Math.floor(i / 8) * 30]
  if (step === 2) return [45 + g * 77 + (n % 4) * 15 - 22, 60 + g % 2 * 50 + Math.floor(n / 4) * 15]
  return [35 + g * 75 + (n % 3) * 17, 185 - Math.floor(n / 3) * 17]
}

export default function Hero() {
  const [step, setStep] = useState(0)
  const [auto, setAuto] = useState(() => !matchMedia('(prefers-reduced-motion: reduce)').matches)

  useEffect(() => {
    if (!auto || step === 3) return
    const t = setTimeout(() => setStep(step + 1), 1800)
    return () => clearTimeout(t)
  }, [auto, step])

  return (
    <div className="hero">
      <div className="wrap">
        <div className="hero-grid">
          <div>
            <h1><Greet />, I’m Riyam.</h1><p className="lead">I turn business needs into working insight.</p>
            <p className="mute text-lg mt-5">I’m a Business Development Officer in Kathmandu, working between clients, technical teams and data.</p>
            <div className="flex gap-3 flex-wrap mt-8">
              <a className="btn solid" href="#projects">See my projects</a>
              <a className="btn" href="#contact">Contact me</a>
            </div>
          </div>
          <img className="photo" src="/photo.jpg" alt="Riyam Kafle" onError={e => e.currentTarget.style.display = 'none'} />
        </div>
        <div className="panel">
          <div>
            <div className="steps">
              {flow.map(([name], i) => (
                <button key={name} className={`step ${i === step ? 'on' : ''}`} aria-pressed={i === step} onClick={() => { setAuto(false); setStep(i) }}>{name}</button>
              ))}
            </div>
            <p className="mute mt-4 min-h-14">{flow[step][1]}</p>
          </div>
          <svg viewBox="0 0 320 200" className="w-full" aria-hidden="true">
            {Array.from({ length: 40 }, (_, i) => {
              const [x, y] = spot(i, step)
              return <circle key={i} className="dot" r="6" style={{ transform: `translate(${x}px, ${y}px)`, transitionDelay: `${i * 12}ms` }} />
            })}
          </svg>
        </div>
      </div>
    </div>
  )
}
