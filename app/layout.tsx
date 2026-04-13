import "./globals.css"
import Link from "next/link"

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr">
      <body style={body}>

        {/* SIDEBAR */}
        <aside style={sidebar}>
          <div style={logo}>
            🦷 Dental SaaS
          </div>

          <nav style={nav}>
            <Link href="/dashboard" style={link}>📊 Dashboard</Link>
            <Link href="/patients" style={link}>👤 Patients</Link>
            <Link href="/rdv" style={link}>📅 RDV</Link>
            <Link href="/clinique" style={link}>🧾 Clinique</Link>
            <Link href="/imagerie" style={link}>🩻 Imagerie</Link>
            <Link href="/ordonnances" style={link}>💊 Ordonnances</Link>
            <Link href="/facturation" style={link}>💰 Facturation</Link>
            <Link href="/devis" style={link}>📋 Devis</Link>
            <Link href="/protheses" style={link}>🧪 Prothèses</Link>
            <Link href="/statistiques" style={link}>📊 Stats</Link>
            <Link href="/stocks" style={link}>📦 Stocks</Link>
          </nav>

          <div style={footer}>
            <p>v1.0 SaaS Cabinet</p>
          </div>
        </aside>

        {/* MAIN */}
        <main style={main}>

          {/* TOP BAR */}
          <header style={header}>
            <h2>🦷 Cabinet Dentaire Digital</h2>
            <div style={user}>
              👨‍⚕️ Dr. Admin
            </div>
          </header>

          {/* CONTENT */}
          <div style={content}>
            {children}
          </div>

        </main>

      </body>
    </html>
  )
}

/* 🎨 STYLES */

const body = {
  margin: 0,
  fontFamily: "Arial",
  display: "flex",
  background: "#f5f7fb",
}

/* SIDEBAR */
const sidebar = {
  width: "260px",
  height: "100vh",
  background: "linear-gradient(180deg, #0f172a, #111827)",
  color: "white",
  position: "fixed" as const,
  padding: "20px",
  display: "flex",
  flexDirection: "column" as const,
  justifyContent: "space-between",
}

const logo = {
  fontSize: 22,
  fontWeight: "bold",
  marginBottom: 20,
}

const nav = {
  display: "flex",
  flexDirection: "column" as const,
  gap: 10,
}

const link = {
  color: "white",
  textDecoration: "none",
  padding: "10px",
  borderRadius: 8,
  background: "#1f2937",
  fontSize: 14,
}

/* MAIN */
const main = {
  marginLeft: "260px",
  width: "100%",
}

/* HEADER */
const header = {
  background: "white",
  padding: "15px 25px",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  borderBottom: "1px solid #ddd",
}

const user = {
  background: "#111",
  color: "white",
  padding: "8px 12px",
  borderRadius: 8,
}

/* CONTENT */
const content = {
  padding: 30,
}

/* FOOTER */
const footer = {
  fontSize: 12,
  opacity: 0.6,
}