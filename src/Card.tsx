import { useState, type PointerEvent } from 'react'
import type { Project } from './data'

const ext = { target: '_blank', rel: 'noopener noreferrer' }

function Art({ i }: { i: number }) {
  return (
    <svg viewBox="0 0 200 100" aria-hidden="true" fill="currentColor">
      {i % 4 === 0 && <><path d="M10 80 L45 62 L75 70 L110 36 L145 52 L190 14 V95 H10 Z" opacity=".15" /><path className="draw" d="M10 80 L45 62 L75 70 L110 36 L145 52 L190 14" fill="none" stroke="currentColor" strokeWidth="5" /></>}
      {i % 4 === 1 && [35, 52, 44, 68, 60, 84].map((h, n) => <rect key={n} className="grow" x={14 + n * 31} y={95 - h} width="20" height={h} rx="5" />)}
      {i % 4 === 2 && Array.from({ length: 32 }, (_, n) => <rect key={n} className="grow" x={14 + (n % 8) * 22} y={8 + Math.floor(n / 8) * 22} width="17" height="17" rx="4" opacity={n % 3 ? 1 : .3} />)}
      {i % 4 === 3 && Array.from({ length: 16 }, (_, n) => <circle key={n} className="grow" cx={100 + 40 * Math.cos(n * Math.PI / 8)} cy={50 + 40 * Math.sin(n * Math.PI / 8)} r="7" opacity={.25 + n / 21} />)}
    </svg>
  )
}

export default function Card({ p, art, skill }: { p: Project; art: number; skill: string }) {
  const [noImage, setNoImage] = useState(false)
  const src = `/projects/${p.code.split('/').pop()}.png`

  const move = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse' || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const el = e.currentTarget, r = el.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height
    el.style.setProperty('--x', `${x * 100}%`)
    el.style.setProperty('--y', `${y * 100}%`)
    el.style.transform = `perspective(900px) rotateX(${(.5 - y) * 5}deg) rotateY(${(x - .5) * 5}deg) translateY(-6px)`
  }

  return (
    <article className={`proj ${skill && !p.tags.includes(skill) ? 'dim' : ''}`} onPointerMove={move} onPointerLeave={e => e.currentTarget.style.transform = ''}>
      <div className="shot">
        {noImage ? <><Art i={art} /><small>Illustration</small></> : <img src={src} alt={`${p.title} screenshot`} loading="lazy" onError={() => setNoImage(true)} />}
      </div>
      <div className="body">
        <h3>{p.title}</h3>
        <p className="mute">{p.text}</p>
        <div className="flex gap-2 flex-wrap">{p.tags.map(t => <span key={t} className="tag">{t}</span>)}</div>
        <div className="flex gap-2 flex-wrap mt-auto pt-3">
          {p.live && <a className="btn solid" href={p.live} {...ext}>Live demo</a>}
          <a className="btn" href={p.code} {...ext}>View code</a>
        </div>
      </div>
    </article>
  )
}
