import { useEffect, useState } from 'react'
import './App.css'

interface Health {
  status: string
  service: string
  database: string
}

interface Hello {
  message: string
  project: string
}

// In dev, Vite proxies /api to the backend (see vite.config.ts).
// In prod, the reverse proxy routes /api to the backend container.
const API_BASE = import.meta.env.VITE_API_BASE ?? ''

function App() {
  const [hello, setHello] = useState<Hello | null>(null)
  const [health, setHealth] = useState<Health | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    Promise.all([
      fetch(`${API_BASE}/api/hello`).then((r) => r.json()),
      fetch(`${API_BASE}/api/health`).then((r) => r.json()),
    ])
      .then(([h, hl]) => {
        setHello(h)
        setHealth(hl)
      })
      .catch((e) => setError(String(e)))
  }, [])

  return (
    <main className="app">
      <h1>GIEA — POC</h1>
      <p className="subtitle">Symfony · React/Vite · PostgreSQL</p>

      {error && <p className="error">Erreur API : {error}</p>}

      <section className="card">
        <h2>API</h2>
        {hello ? <p>{hello.message}</p> : <p className="muted">Connexion à l'API…</p>}
      </section>

      <section className="card">
        <h2>État du service</h2>
        {health ? (
          <ul>
            <li>
              Service : <strong>{health.service}</strong>
            </li>
            <li>
              Statut : <strong>{health.status}</strong>
            </li>
            <li>
              Base de données :{' '}
              <strong className={health.database === 'up' ? 'ok' : 'ko'}>
                {health.database}
              </strong>
            </li>
          </ul>
        ) : (
          <p className="muted">Vérification…</p>
        )}
      </section>
    </main>
  )
}

export default App
