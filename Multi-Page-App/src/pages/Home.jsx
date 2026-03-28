import './Page.css'

export default function Home() {
  return (
    <div className="page">
      <div className="page-hero">
        <h1>Welcome to MyApp</h1>
        <p>This is a multi-page React SPA built with React Router.</p>
      </div>
      <div className="cards-grid">
        <div className="card">
          <h3>⚡ Fast</h3>
          <p>Built with Vite for blazing fast development and builds.</p>
        </div>
        <div className="card">
          <h3>📦 Modular</h3>
          <p>Pages and components are cleanly separated for easy maintenance.</p>
        </div>
        <div className="card">
          <h3>🔗 Routed</h3>
          <p>React Router powers seamless navigation between pages.</p>
        </div>
      </div>
    </div>
  )
}
