import './App.css'

function App() {
  return (
    <main className="cockpit">
      <p className="eyebrow">Level 0</p>
      <h1>Cockpit</h1>
      <p className="lede">
        Dev server is live. Performance budget is in CLAUDE.md. Ready to ship.
      </p>
      <ul className="checks" aria-label="Level 0 status">
        <li>Vite running on localhost:5173</li>
        <li>CLAUDE.md performance budget in project root</li>
        <li>Empty starter ready for the next build</li>
      </ul>
    </main>
  )
}

export default App
