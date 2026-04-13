"use client"

import { useEffect, useState } from "react"

type Patient = {
  id: number
  name: string
}

type Treatment = {
  id: number
  patient: string
  step: string
  price: number
  status: "EN_ATTENTE" | "FAIT"
}

export default function Devis() {
  const [patients, setPatients] = useState<Patient[]>([])
  const [treatments, setTreatments] = useState<Treatment[]>([])

  const [patient, setPatient] = useState("")
  const [step, setStep] = useState("")
  const [price, setPrice] = useState(0)

  useEffect(() => {
    setPatients(JSON.parse(localStorage.getItem("patients") || "[]"))
    setTreatments(JSON.parse(localStorage.getItem("treatments") || "[]"))
  }, [])

  useEffect(() => {
    localStorage.setItem("treatments", JSON.stringify(treatments))
  }, [treatments])

  function addStep() {
    if (!patient || !step || !price) return

    const newStep: Treatment = {
      id: Date.now(),
      patient,
      step,
      price: Number(price),
      status: "EN_ATTENTE",
    }

    setTreatments((prev) => [newStep, ...prev])

    setStep("")
    setPrice(0)
  }

  function toggleStatus(id: number) {
    setTreatments(
      treatments.map((t) =>
        t.id === id
          ? {
              ...t,
              status: t.status === "FAIT" ? "EN_ATTENTE" : "FAIT",
            }
          : t
      )
    )
  }

  function deleteStep(id: number) {
    setTreatments(treatments.filter((t) => t.id !== id))
  }

  return (
    <div style={{ padding: 30, fontFamily: "Arial" }}>
      <h1>🦷 Devis & Plan de Traitement</h1>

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

        <input
          placeholder="Étape (ex: carie, extraction, implant)"
          value={step}
          onChange={(e) => setStep(e.target.value)}
          style={input}
        />

        <input
          type="number"
          placeholder="Prix (DA)"
          value={price}
          onChange={(e) => setPrice(Number(e.target.value))}
          style={input}
        />

        <button onClick={addStep} style={btn}>
          ➕ Ajouter étape
        </button>
      </div>

      {/* TOTAL */}
      <div style={{ marginTop: 20 }}>
        <h3>💰 Devis total</h3>
        <p>
          {treatments
            .filter((t) => t.patient === patient)
            .reduce((sum, t) => sum + t.price, 0)}{" "}
          DA
        </p>
      </div>

      {/* LISTE */}
      <div style={{ marginTop: 30 }}>
        <h3>📋 Plan de traitement</h3>

        {treatments.length === 0 && <p>Aucun traitement</p>}

        {treatments.map((t) => (
          <div key={t.id} style={card}>
            <div>
              <b>👤 {t.patient}</b>
              <p>🦷 {t.step}</p>
              <p>💰 {t.price} DA</p>
              <p>
                📌{" "}
                <span style={{ color: t.status === "FAIT" ? "green" : "red" }}>
                  {t.status}
                </span>
              </p>
            </div>

            <div style={{ display: "flex", gap: 5 }}>
              <button onClick={() => toggleStatus(t.id)} style={btnOk}>
                ✔
              </button>

              <button onClick={() => deleteStep(t.id)} style={btnDel}>
                ❌
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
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
  width: 500,
}

const btnOk = {
  background: "green",
  color: "white",
  border: "none",
  padding: 5,
}

const btnDel = {
  background: "red",
  color: "white",
  border: "none",
  padding: 5,
}