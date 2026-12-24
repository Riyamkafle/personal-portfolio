import { useEffect, useState } from 'react'

const words = ['Hello', 'Namaste', 'Hi there', 'Hey', 'Greetings', 'Welcome']

export default function Greet() {
  const [i, setI] = useState(0)
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = setInterval(() => setI(n => (n + 1) % words.length), 2200)
    return () => clearInterval(t)
  }, [])
  return <span key={i} className="greet">{words[i]}</span>
}
