"use client"

import { useEffect, useState } from "react"

type Patient = {
  id: number
  name: string
}

type Prothese = {
  id: number
  patient: string
  type: string
  description: string
  status: "EN_COURS" | "EN_FABRICATION" | "PRET" | "LIVRE"
  date: string
}

export default function Protheses() {
  const [patients, setPatients] = useState<Patient[]>([])
  const [items, setItems] = useState<Prothese[]>([])

  const [patient, setPatient] = useState("")
  const [type, setType] = useState("Couronne")
  const [description, setDescription] = useState("")
  const [status, setStatus] = useState<Prothese["status"]>("EN_COURS")

  useEffect(() => {
    setPatients(JSON.parse(localStorage.getItem("patients") || "[]"))
    setItems(JSON.parse(localStorage.getItem("protheses") || "[]"))
  }, [])

  useEffect(() => {
    localStorage.setItem("protheses", JSON.stringify(items))
  }, [items])

  function addProthese() {
    if (!patient || !type) return

    const newItem: Prothese = {
      id: Date.now(),
      patient,
      type,
      description,
      status,
      date: new Date().toLocaleDateString(),
    }

    setItems((prev) => [newItem, ...prev])

    setPatient("")
    setDescription("")
    setStatus("EN_COURS")
  }

  function changeStatus(id: number, newStatus: Prothese["status"]) {
    setItems(
      items.map((p) =>
        p.id === id ? { ...p, status: newStatus } : p
      )
    )
  }

  function deleteItem(id: number) {
    setItems(items.filter((p) => p.id !== id))
  }

  return (
    <div style={{ padding: 30, fontFamily: "Arial" }}>
      <h1>🧪 Prothèses & Laboratoire</h1>

      {/* FORM */}
      <div style={{ marginTop: 20 }}>

        <select
          value={patient}
          onChange={(e) => setPatient(e.target.value)}
          style={input}
        >
          <option value="">-- Patient --</option>
          {patients.map((p) => (
            <option key={p.id} value={p.name}>
              {p.name}
            </option>
          ))}
        </select>

        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
          style={input}
        >
          <option>Couronne</option>
          <option>Bridge</option>
          <option>Implant</option>
          <option>Prothèse amovible</option>
        </select>

        <input
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          style={input}
        />

        <button onClick={addProthese} style={btn}>
          ➕ Envoyer au labo
        </button>
      </div>

      {/* LISTE */}
      <div style={{ marginTop: 30 }}>
        <h3>📋 Commandes labo</h3>

        {items.length === 0 && <p>Aucune commande</p>}

        {items.map((p) => (
          <div key={p.id} style={card}>
            <div>
              <b>👤 {p.patient}</b>
              <p>🧪 {p.type}</p>
              <p>📝 {p.description}</p>
              <p>📅 {p.date}</p>

              {/* STATUS */}
              <p>
                Statut :{" "}
                <b style={{ color: getColor(p.status) }}>
                  {p.status}
                </b>
              </p>

              <div style={{ display: "flex", gap: 5 }}>
                <button onClick={() => changeStatus(p.id, "EN_COURS")} style={btn1}>
                  En cours
                </button>

                <button onClick={() => changeStatus(p.id, "EN_FABRICATION")} style={btn2}>
                  Fabrication
                </button>

                <button onClick={() => changeStatus(p.id, "PRET")} style={btn3}>
                  Prêt
                </button>

                <button onClick={() => changeStatus(p.id, "LIVRE")} style={btn4}>
                  Livré
                </button>
              </div>
            </div>

            <button onClick={() => deleteItem(p.id)} style={del}>
              ❌
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

/* 🎨 HELPERS */
function getColor(status: string) {
  switch (status) {
    case "PRET":
      return "green"
    case "LIVRE":
      return "blue"
    case "EN_FABRICATION":
      return "orange"
    default:
      return "red"
  }
}

/* 🎨 STYLES */

const input = {
  display: "block",
  margin: "10px 0",
  padding: 10,
  width: 280,
}

const btn = {
  padding: 10,
  background: "#111",
  color: "white",
  border: "none",
  cursor: "pointer",
}

const card = {
  display: "flex",
  justifyContent: "space-between",
  padding: 15,
  border: "1px solid #ddd",
  marginTop: 10,
  width: 550,
}

const del = {
  background: "red",
  color: "white",
  border: "none",
  padding: 6,
  height: 30,
}

const btn1 = { background: "gray", color: "white", border: "none", padding: 5 }
const btn2 = { background: "orange", color: "white", border: "none", padding: 5 }
const btn3 = { background: "green", color: "white", border: "none", padding: 5 }
const btn4 = { background: "blue", color: "white", border: "none", padding: 5 }