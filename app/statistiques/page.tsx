"use client"

import { useEffect, useState } from "react"

export default function Statistiques() {
  const [patients, setPatients] = useState<any[]>([])
  const [rdv, setRdv] = useState<any[]>([])
  const [factures, setFactures] = useState<any[]>([])

  useEffect(() => {
    setPatients(JSON.parse(localStorage.getItem("patients") || "[]"))
    setRdv(JSON.parse(localStorage.getItem("rdvs") || "[]"))
    setFactures(JSON.parse(localStorage.getItem("factures") || "[]"))
  }, [])

  // 💰 revenus totaux
  const revenue = factures
    .filter((f) => f.status === "PAYE")
    .reduce((sum, f) => sum + Number(f.amount || 0), 0)

  // 📅 patients ce mois
  const currentMonth = new Date().getMonth()

  const patientsThisMonth = patients.filter((p: any) => {
    const date = new Date(p.id || Date.now())
    return date.getMonth() === currentMonth
  })

  // 📅 RDV ce mois
  const rdvThisMonth = rdv.filter((r: any) => {
    const date = new Date(r.date)
    return date.getMonth() === currentMonth
  })

  return (
    <div style={{ padding: 30, fontFamily: "Arial" }}>
      <h1>📊 Statistiques & Reporting</h1>

      {/* CARDS */}
      <div style={grid}>

        <div style={card}>
          <h3>💰 Revenus</h3>
          <p>{revenue} DA</p>
        </div>

        <div style={card}>
          <h3>👤 Patients total</h3>
          <p>{patients.length}</p>
        </div>

        <div style={card}>
          <h3>📅 Patients ce mois</h3>
          <p>{patientsThisMonth.length}</p>
        </div>

        <div style={card}>
          <h3>📅 RDV ce mois</h3>
          <p>{rdvThisMonth.length}</p>
        </div>

      </div>

      {/* SIMPLE CHART VISUEL */}
      <div style={{ marginTop: 40 }}>
        <h2>📈 Vue rapide</h2>

        <div style={barContainer}>
          <div style={{ ...bar, height: patients.length * 5 }}>
            Patients
          </div>

          <div style={{ ...bar2, height: rdv.length * 5 }}>
            RDV
          </div>

          <div style={{ ...bar3, height: revenue / 100 }}>
            Revenus
          </div>
        </div>
      </div>
    </div>
  )
}

/* 🎨 STYLES */

const grid = {
  display: "grid",
  gridTemplateColumns: "repeat(4, 1fr)",
  gap: 15,
  marginTop: 20,
}

const card = {
  padding: 20,
  background: "#111",
  color: "white",
  borderRadius: 10,
  textAlign: "center" as const,
}

const barContainer = {
  display: "flex",
  alignItems: "flex-end",
  gap: 20,
  height: 200,
  marginTop: 20,
}

const bar = {
  width: 80,
  background: "green",
  color: "white",
  textAlign: "center" as const,
}

const bar2 = {
  width: 80,
  background: "blue",
  color: "white",
  textAlign: "center" as const,
}

const bar3 = {
  width: 80,
  background: "orange",
  color: "white",
  textAlign: "center" as const,
}