import { useState } from 'react'
import logo from './assets/logo.png'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <nav>
        <a href="/">
          <img src={logo} className="logo" alt="cricket logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={viteLogo} className="logo react" alt="React logo" />
        </a>
      </nav>
      <h1>BPL Dreamer</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )
}

export default App
