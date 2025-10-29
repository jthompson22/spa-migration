import "./App.css";

function App() {
  // In development, Next.js runs on port 3001
  // In production, Vercel handles the routing automatically
  const isDev = import.meta.env.DEV;
  const productsUrl = isDev ? "http://localhost:3001/products" : "/products";

  return (
    <div className="app">
      <header className="header">
        <h1>🎯 Legacy SPA Application</h1>
        <nav className="nav">
          <a href="/">Home</a>
          <a href="/about">About</a>
          <a href={productsUrl}>Products (Next.js)</a>
        </nav>
      </header>

      <main className="main">
        <div className="hero">
          <h2>Welcome to the Main SPA :)</h2>
          <p>
            This is the <strong>default application</strong> built with Vite +
            React
          </p>
        </div>

        <div className="info-cards">
          <div className="card">
            <h3>🏠 Legacy App</h3>
            <p>This is your existing React SPA that continues to work as-is.</p>
          </div>

          <div className="card highlight">
            <h3>🚀 Incremental Migration</h3>
            <p>
              Click on "Products" to see the Next.js microfrontend in action!
            </p>
            {isDev ? (
              <>
                <p
                  style={{
                    fontSize: "0.9rem",
                    opacity: 0.9,
                    marginTop: "1rem",
                  }}
                >
                  🔧 <strong>Dev Mode:</strong> Next.js runs on port 3001
                </p>
                <a href="http://localhost:3001/products" className="cta-button">
                  View Products →
                </a>
              </>
            ) : (
              <a href="/products" className="cta-button">
                View Products →
              </a>
            )}
          </div>

          <div className="card">
            <h3>⚡ Benefits</h3>
            <ul>
              <li>Migrate one route at a time</li>
              <li>Independent deployments</li>
              <li>Different tech stacks</li>
            </ul>
          </div>
        </div>

        <div className="tech-stack">
          <h3>Current Page Tech:</h3>
          <div className="badges">
            <span className="badge">Vite</span>
            <span className="badge">React</span>
            <span className="badge">Default App</span>
            <span className="badge">Port 7970</span>
          </div>
          {isDev && (
            <p style={{ marginTop: "1rem", fontSize: "0.9rem" }}>
              ℹ️ In development, apps run on separate ports. Vercel handles
              routing in production!
            </p>
          )}
        </div>
      </main>
    </div>
  );
}

export default App;
