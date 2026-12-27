import { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import Pages from './Pages'
import './index.css'

function Root() {
  const [hash, setHash] = useState(location.hash)
  useEffect(() => {
    const change = () => setHash(location.hash)
    addEventListener('hashchange', change)
    return () => removeEventListener('hashchange', change)
  }, [])
  useEffect(() => {
    if (hash.startsWith('#/')) scrollTo({ top: 0, behavior: 'instant' })
    else if (hash) document.getElementById(hash.slice(1))?.scrollIntoView()
  }, [hash])
  return hash.startsWith('#/') ? <Pages page={hash.slice(2)} /> : <App />
}

createRoot(document.getElementById('root')!).render(<Root />)
