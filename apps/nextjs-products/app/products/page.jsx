import styles from "./page.module.css";

const products = [
  { id: 1, name: "Premium Widget", price: "$99", desc: "High-quality widget" },
  { id: 2, name: "Pro Gadget", price: "$149", desc: "Professional gadget" },
  { id: 3, name: "Elite Tool", price: "$199", desc: "Top-tier tool" },
];

export default function ProductsPage() {
  // In production, go back to root. In dev, go to localhost:7970
  const isDev = process.env.NODE_ENV === "development";
  const backUrl = isDev ? "http://localhost:7970" : "/";

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1>⚡ Products - Next.js Microfrontend</h1>
        <nav className={styles.nav}>
          <a href={backUrl}>
            ← Back to Main SPA
          </a>
          <a href="/products">Products</a>
        </nav>
        {isDev && (
          <div
            style={{
              background: "#fff3cd",
              padding: "0.75rem",
              marginTop: "1rem",
              borderRadius: "6px",
              fontSize: "0.9rem",
              color: "#856404",
            }}
          >
            🔧 <strong>Dev Mode:</strong> This is running on{" "}
            <strong>port 3001</strong>. In production, Vercel routes{" "}
            <code>/products</code> here automatically!
          </div>
        )}
      </header>

      <main className={styles.main}>
        <div className={styles.hero}>
          <h2>Welcome to the Products Section</h2>
          <p>
            This page is powered by <strong>Next.js</strong> as a microfrontend!
          </p>
        </div>

        <div className={styles.highlight}>
          <h3>🎉 You've Successfully Migrated!</h3>
          <p>
            This entire /products route is now served by Next.js, while the rest
            of your app remains on the legacy SPA.
          </p>
        </div>

        <div className={styles.productsGrid}>
          {products.map((product) => (
            <div key={product.id} className={styles.productCard}>
              <h3>{product.name}</h3>
              <p className={styles.price}>{product.price}</p>
              <p>{product.desc}</p>
              <button className={styles.button}>Add to Cart</button>
            </div>
          ))}
        </div>

        <div className={styles.techStack}>
          <h3>Current Page Tech:</h3>
          <div className={styles.badges}>
            <span className={styles.badge}>Next.js 15</span>
            <span className={styles.badge}>App Router</span>
            <span className={styles.badge}>Microfrontend</span>
            <span className={styles.badge}>Server Components</span>
          </div>
        </div>

        <div className={styles.infoBox}>
          <h3>💡 Migration Benefits</h3>
          <ul>
            <li>
              ✅ Independent deployments - deploy products without touching main
              app
            </li>
            <li>
              ✅ Modern features - use latest Next.js features like Server
              Components
            </li>
            <li>✅ Better SEO - server-side rendering for product pages</li>
            <li>✅ Team autonomy - different teams can work independently</li>
            <li>
              ✅ Gradual migration - migrate one route at a time at your own
              pace
            </li>
          </ul>
        </div>
      </main>
    </div>
  );
}
