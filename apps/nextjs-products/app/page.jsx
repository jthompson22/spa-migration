import Link from "next/link";

export default function Home() {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
        fontFamily: "system-ui, sans-serif",
      }}
    >
      <div
        style={{
          background: "white",
          padding: "3rem",
          borderRadius: "12px",
          boxShadow: "0 4px 20px rgba(0,0,0,0.15)",
          textAlign: "center",
          maxWidth: "600px",
        }}
      >
        <h1 style={{ color: "#f5576c", marginTop: 0 }}>
          ⚡ Next.js Microfrontend
        </h1>
        <p style={{ fontSize: "1.1rem", color: "#666", marginBottom: "2rem" }}>
          This Next.js app is running on <strong>port 3001</strong>
        </p>

        <div
          style={{
            background: "#f5f5f5",
            padding: "1.5rem",
            borderRadius: "8px",
            marginBottom: "2rem",
            textAlign: "left",
          }}
        >
          <h3 style={{ marginTop: 0, color: "#333" }}>
            📍 Routes in this app:
          </h3>
          <ul style={{ color: "#666" }}>
            <li>
              <code>/products</code> - Products page
            </li>
          </ul>
        </div>

        <Link
          href="/products"
          style={{
            display: "inline-block",
            padding: "0.75rem 2rem",
            background: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
            color: "white",
            textDecoration: "none",
            borderRadius: "6px",
            fontWeight: 600,
            transition: "transform 0.2s",
          }}
        >
          View Products →
        </Link>

        <div
          style={{
            marginTop: "2rem",
            padding: "1rem",
            background: "#fff3cd",
            borderRadius: "6px",
            color: "#856404",
            fontSize: "0.9rem",
          }}
        >
          <strong>💡 In Production:</strong> Vercel routes{" "}
          <code>/products</code> here automatically!
        </div>
      </div>
    </div>
  );
}
