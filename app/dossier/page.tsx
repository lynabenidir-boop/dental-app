"use client"

import { useEffect, useState } from "react"

type Patient = {
  id: number
  name: string
  phone: string
}

type Dossier = {
  id: number
  patient: string
  note: string
  date: string
}

export default function DossierMedical() {
  const [patients, setPatients] = useState<Patient[]>([])
  const [dossiers, setDossiers] = useState<Dossier[]>([])

  const [patient, setPatient] = useState("")
  const [note, setNote] = useState("")

  // 📥 load patients + dossiers
  useEffect(() => {
    const p = localStorage.getItem("patients")
    const d = localStorage.getItem("dossiers")

    if (p) setPatients(JSON.parse(p))
    if (d) setDossiers(JSON.parse(d))
  }, [])

  // 💾 save dossiers
  useEffect(() => {
    localStorage.setItem("dossiers", JSON.stringify(dossiers))
  }, [dossiers])

  function addDossier() {
    if (!patient || !note) return

    const newDossier: Dossier = {
      id: Date.now(),
      patient,
      note,
      date: new Date().toLocaleDateString(),
    }

    setDossiers([...dossiers, newDossier])

    setNote("")
    setPatient("")
  }

  function deleteDossier(id: number) {
    setDossiers(dossiers.filter((d) => d.id !== id))
  }

  return (
    <div style={{ padding: 30, fontFamily: "Arial" }}>
      <h1>🧾 Dossier Médical</h1>

      {/* FORM */}
      <div style={{ marginTop: 20 }}>

        <select
          value={patient}
          onChange={(e) => setPatient(e.target.value)}
          style={input}
        >
          <option value="">-- Choisir patient --</option>

          {patients.map((p) => (
            <option key={p.id} value={p.name}>
              {p.name}
            </option>
          ))}
        </select>

        <textarea
          placeholder="Note médicale / traitement..."
          value={note}
          onChange={(e) => setNote(e.target.value)}
          style={textarea}
        />

        <button onClick={addDossier} style={btn}>
          Ajouter dossier
        </button>
      </div>

      {/* LISTE */}
      <div style={{ marginTop: 30 }}>
        <h3>Historique médical</h3>

        {dossiers.length === 0 && <p>Aucun dossier</p>}

        {dossiers.map((d) => (
          <div key={d.id} style={card}>
            <div>
              <b>{d.patient}</b>
              <p>{d.note}</p>
              <small>{d.date}</small>
            </div>

            <button onClick={() => deleteDossier(d.id)} style={delBtn}>
              ❌
            </button>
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
  width: 250,
}

const textarea = {
  display: "block",
  margin: "10px 0",
  padding: 10,
  width: 300,
  height: 80,
}

const btn = {
  padding: 10,
  background: "black",
  color: "white",
  border: "none",
  cursor: "pointer",
}

const card = {
  display: "flex",
  justifyContent: "space-between",
  padding: 10,
  border: "1px solid #ccc",
  marginTop: 10,
  width: 400,
}

const delBtn = {
  background: "red",
  color: "white",
  border: "none",
  padding: 5,
  cursor: "pointer",
}