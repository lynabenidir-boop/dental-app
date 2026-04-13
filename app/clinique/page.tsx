"use client"

import { useEffect, useState } from "react"
import jsPDF from "jspdf"

type Patient = {
  id: number
  name: string
}

type Dossier = {
  id: number
  patient: string
  diagnostic: string
  traitement: string
  evolution: string
  notes: string
  date: string
}

type Image = {
  id: number
  patient: string
  title: string
  url: string
}

export default function Clinique() {
  const [patients, setPatients] = useState<Patient[]>([])
  const [dossiers, setDossiers] = useState<Dossier[]>([])
  const [images, setImages] = useState<Image[]>([])

  const [patient, setPatient] = useState("")
  const [diagnostic, setDiagnostic] = useState("")
  const [traitement, setTraitement] = useState("")
  const [evolution, setEvolution] = useState("")
  const [notes, setNotes] = useState("")

  // 📥 load data
  useEffect(() => {
    setPatients(JSON.parse(localStorage.getItem("patients") || "[]"))
    setDossiers(JSON.parse(localStorage.getItem("dossiers") || "[]"))

    const savedImages = localStorage.getItem("images")
    if (savedImages) setImages(JSON.parse(savedImages))
  }, [])

  // 💾 save dossiers
  useEffect(() => {
    localStorage.setItem("dossiers", JSON.stringify(dossiers))
  }, [dossiers])

  function addDossier() {
    if (!patient || !diagnostic) return

    const newDossier: Dossier = {
      id: Date.now(),
      patient,
      diagnostic,
      traitement,
      evolution,
      notes,
      date: new Date().toLocaleDateString(),
    }

    setDossiers((prev) => [newDossier, ...prev])

    setPatient("")
    setDiagnostic("")
    setTraitement("")
    setEvolution("")
    setNotes("")
  }

  function deleteDossier(id: number) {
    setDossiers(dossiers.filter((d) => d.id !== id))
  }

  // 📄 EXPORT PDF COMPLET
  function exportPDF(d: Dossier, images: Image[]) {
    const doc = new jsPDF()

    doc.setFontSize(16)
    doc.text("DOSSIER MEDICAL DENTAIRE", 10, 10)

    doc.setFontSize(12)
    doc.text(`Patient: ${d.patient}`, 10, 25)
    doc.text(`Diagnostic: ${d.diagnostic}`, 10, 35)
    doc.text(`Traitement: ${d.traitement}`, 10, 45)
    doc.text(`Evolution: ${d.evolution}`, 10, 55)
    doc.text(`Notes: ${d.notes}`, 10, 65)
    doc.text(`Date: ${d.date}`, 10, 75)

    let y = 90
    doc.text("Imagerie:", 10, y)
    y += 10

    images
      .filter((img) => img.patient === d.patient)
      .forEach((img, i) => {
        doc.text(`${i + 1}. ${img.title}`, 10, y)
        y += 10
      })

    doc.save(`dossier_${d.patient}.pdf`)
  }

  return (
    <div style={{ padding: 30, fontFamily: "Arial" }}>
      <h1>🧾 Clinique + PDF + Imagerie</h1>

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
          placeholder="Diagnostic"
          value={diagnostic}
          onChange={(e) => setDiagnostic(e.target.value)}
          style={input}
        />

        <input
          placeholder="Traitement"
          value={traitement}
          onChange={(e) => setTraitement(e.target.value)}
          style={input}
        />

        <input
          placeholder="Evolution"
          value={evolution}
          onChange={(e) => setEvolution(e.target.value)}
          style={input}
        />

        <textarea
          placeholder="Notes"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          style={textarea}
        />

        <button onClick={addDossier} style={btn}>
          ➕ Ajouter dossier
        </button>
      </div>

      {/* LISTE */}
      <div style={{ marginTop: 30 }}>
        <h3>📋 Historique clinique</h3>

        {dossiers.length === 0 && <p>Aucun dossier</p>}

        {dossiers.map((d) => (
          <div key={d.id} style={card}>
            <div>
              <b>👤 {d.patient}</b>
              <p>🦷 {d.diagnostic}</p>
              <p>💊 {d.traitement}</p>
              <p>📈 {d.evolution}</p>
              <small>{d.notes}</small>
              <br />
              <small>📅 {d.date}</small>

              {/* 🩻 IMAGERIE */}
              <div style={{ marginTop: 10 }}>
                <b>🩻 Imagerie :</b>

                {images
                  .filter((img) => img.patient === d.patient)
                  .map((img) => (
                    <div key={img.id} style={{ marginTop: 5 }}>
                      📌 {img.title}
                    </div>
                  ))}
              </div>

              {/* 📄 PDF BUTTON */}
              <button
                onClick={() => exportPDF(d, images)}
                style={pdfBtn}
              >
                📄 Export PDF
              </button>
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

const pdfBtn = {
  marginTop: 10,
  background: "green",
  color: "white",
  border: "none",
  padding: 8,
  cursor: "pointer",
}

const card = {
  padding: 15,
  border: "1px solid #ddd",
  marginTop: 10,
  width: 500,
  borderRadius: 8,
}

const delBtn = {
  background: "red",
  color: "white",
  border: "none",
  padding: 6,
  cursor: "pointer",
}