import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <main>
      <div>
        <a href="https://vite.dev" target="_blank" rel="noreferrer">
          <img src={viteLogo} className="logo" alt="Vite" />
        </a>
        <a href="https://react.dev" target="_blank" rel="noreferrer">
          <img src={reactLogo} className="logo react" alt="React" />
        </a>
      </div>
      <h1>Relatos de Papel</h1>
      <div className="card">
        <button type="button" onClick={() => setCount((value) => value + 1)}>
          Contador: {count}
        </button>
        <p>Proyecto React + Vite inicializado para el Grupo 40.</p>
      </div>
      <p className="read-the-docs">
        La arquitectura funcional se incorporará en el siguiente gate.
      </p>
    </main>
  )
}

export default App
