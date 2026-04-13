"use client"

import { useEffect, useState } from "react"

type RDV = {
  id: number
  patient: string
  date: string
  time: string
}

type Rx = {
  id: number
  patient: string
  medication: string
  dosage: string
  instructions: string
  date: string
}

export default function PortailPatient() {
  const [name, setName] = useState("")
  const [logged, setLogged] = useState(false)

  const [rdv, setRdv] = useState<RDV[]>([])
  const [rxs, setRxs] = useState<Rx[]>([])

  useEffect(() => {
    setRdv(JSON.parse(localStorage.getItem("rdvs") || "[]"))
    setRxs(JSON.parse(localStorage.getItem("rxs") || "[]"))
  }, [])

  function login() {
    if (!name) return
    setLogged(true)
  }

  const myRDV = rdv.filter((r) => r.patient === name)
  const myRx = rxs.filter((r) => r.patient === name)

  if (!logged) {
    return (
      <div style={container}>
        <h1>👤 Portail Patient</h1>

        <input
          placeholder="Entrez votre nom"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={input}
        />

        <button onClick={login} style={btn}>
          Se connecter
        </button>
      </div>
    )
  }

  return (
    <div style={container}>
      <h1>🦷 Bienvenue {name}</h1>

      {/* RDV */}
      <div style={card}>
        <h2>📅 Mes Rendez-vous</h2>

        {myRDV.length === 0 && <p>Aucun RDV</p>}

        {myRDV.map((r) => (
          <div key={r.id} style={item}>
            📅 {r.date} - 🕒 {r.time}
          </div>
        ))}
      </div>

      {/* ORDONNANCES */}
      <div style={card}>
        <h2>💊 Mes Ordonnances</h2>

        {myRx.length === 0 && <p>Aucune ordonnance</p>}

        {myRx.map((r) => (
          <div key={r.id} style={item}>
            💊 {r.medication} ({r.dosage})<br />
            📝 {r.instructions}
          </div>
        ))}
      </div>
    </div>
  )
}

/* 🎨 STYLES */

const container = {
  padding: 30,
  fontFamily: "Arial",
}

const input = {
  display: "block",
  padding: 10,
  width: 250,
  marginTop: 10,
}

const btn = {
  marginTop: 10,
  padding: 10,
  background: "#111",
  color: "white",
  border: "none",
  cursor: "pointer",
}

const card = {
  marginTop: 20,
  padding: 20,
  border: "1px solid #ddd",
  borderRadius: 10,
}

const item = {
  marginTop: 10,
  padding: 10,
  background: "#f5f5f5",
}