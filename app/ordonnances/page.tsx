"use client"

import { useEffect, useState } from "react"
import jsPDF from "jspdf"

type Patient = {
  id: number
  name: string
}

type Rx = {
  id: number
  patient: string
  medication: string
  dosage: string
  instructions: string
  date: string
}

export default function Ordonnances() {
  const [patients, setPatients] = useState<Patient[]>([])
  const [rxs, setRxs] = useState<Rx[]>([])

  const [patient, setPatient] = useState("")
  const [medication, setMedication] = useState("")
  const [dosage, setDosage] = useState("")
  const [instructions, setInstructions] = useState("")

  useEffect(() => {
    setPatients(JSON.parse(localStorage.getItem("patients") || "[]"))
    setRxs(JSON.parse(localStorage.getItem("rxs") || "[]"))
  }, [])

  useEffect(() => {
    localStorage.setItem("rxs", JSON.stringify(rxs))
  }, [rxs])

  function addRx() {
    if (!patient || !medication) return

    const newRx: Rx = {
      id: Date.now(),
      patient,
      medication,
      dosage,
      instructions,
      date: new Date().toLocaleDateString(),
    }

    setRxs((prev) => [newRx, ...prev])

    setPatient("")
    setMedication("")
    setDosage("")
    setInstructions("")
  }

  function deleteRx(id: number) {
    setRxs(rxs.filter((r) => r.id !== id))
  }

  // 📄 PDF ORDONNANCE PRO
  function exportPDF(r: Rx) {
    const doc = new jsPDF()

    // HEADER CABINET
    doc.setFontSize(16)
    doc.text("CABINET DENTAIRE", 70, 15)

    doc.setFontSize(10)
    doc.text("Ordonnance médicale", 80, 22)

    // INFO PATIENT
    doc.setFontSize(12)
    doc.text(`Patient: ${r.patient}`, 10, 40)
    doc.text(`Date: ${r.date}`, 150, 40)

    // LIGNE
    doc.line(10, 45, 200, 45)

    // MEDICAMENT
    doc.setFontSize(12)
    doc.text("Prescription:", 10, 60)
    doc.text(`- Médicament: ${r.medication}`, 10, 70)
    doc.text(`- Dosage: ${r.dosage}`, 10, 80)
    doc.text(`- Instructions: ${r.instructions}`, 10, 90)

    // SIGNATURE
    doc.line(130, 130, 190, 130)
    doc.text("Dr. Cabinet Dentaire", 135, 140)

    doc.save(`ordonnance_${r.patient}.pdf`)
  }

  return (
    <div style={{ padding: 30, fontFamily: "Arial" }}>
      <h1>💊 Ordonnances & Prescriptions PRO</h1>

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
          placeholder="Médicament"
          value={medication}
          onChange={(e) => setMedication(e.target.value)}
          style={input}
        />

        <input
          placeholder="Dosage"
          value={dosage}
          onChange={(e) => setDosage(e.target.value)}
          style={input}
        />

        <textarea
          placeholder="Instructions"
          value={instructions}
          onChange={(e) => setInstructions(e.target.value)}
          style={textarea}
        />

        <button onClick={addRx} style={btn}>
          ➕ Ajouter ordonnance
        </button>
      </div>

      {/* LISTE */}
      <div style={{ marginTop: 30 }}>
        <h3>📋 Historique ordonnances</h3>

        {rxs.length === 0 && <p>Aucune ordonnance</p>}

        {rxs.map((r) => (
          <div key={r.id} style={card}>
            <div>
              <b>👤 {r.patient}</b>
              <p>💊 {r.medication}</p>
              <p>📦 {r.dosage}</p>
              <small>{r.instructions}</small>
              <br />
              <small>📅 {r.date}</small>
            </div>

            <div style={{ display: "flex", gap: 5 }}>
              <button onClick={() => exportPDF(r)} style={pdfBtn}>
                📄 PDF
              </button>

              <button onClick={() => deleteRx(r.id)} style={delBtn}>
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

const textarea = {
  display: "block",
  margin: "10px 0",
  padding: 10,
  width: 300,
  height: 80,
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

const pdfBtn = {
  background: "green",
  color: "white",
  border: "none",
  padding: 6,
}

const delBtn = {
  background: "red",
  color: "white",
  border: "none",
  padding: 6,
}