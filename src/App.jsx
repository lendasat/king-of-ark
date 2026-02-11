import './App.css'

function App() {
  return (
    <div className="app">
      <header className="hero">
        <div className="hero-overlay" />
        <div className="hero-content">
          <h1 className="title">Game of Ark</h1>
          <p className="tagline">Build. Survive. Conquer.</p>
          <button className="cta-button">Enter the Ark</button>
        </div>
      </header>

      <section className="features">
        <div className="feature-card">
          <div className="feature-icon">&#9876;</div>
          <h3>Build</h3>
          <p>Construct your fortress and expand your territory across uncharted lands.</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">&#9764;</div>
          <h3>Survive</h3>
          <p>Gather resources, craft weapons, and withstand the dangers of the wild.</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">&#9813;</div>
          <h3>Conquer</h3>
          <p>Lead your army into battle and claim dominion over rival kingdoms.</p>
        </div>
      </section>

      <footer className="footer">
        <p>&copy; 2026 Game of Ark. All rights reserved.</p>
      </footer>
    </div>
  )
}

export default App
