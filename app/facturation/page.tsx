"use client"

import { useEffect, useState } from "react"
import jsPDF from "jspdf"

type Patient = {
  id: number
  name: string
}

type Facture = {
  id: number
  patient: string
  service: string
  amount: number
  status: "PAYE" | "NON_PAYE"
  date: string
}

export default function Facturation() {
  const [patients, setPatients] = useState<Patient[]>([])
  const [factures, setFactures] = useState<Facture[]>([])

  const [patient, setPatient] = useState("")
  const [service, setService] = useState("")
  const [amount, setAmount] = useState(0)

  useEffect(() => {
    setPatients(JSON.parse(localStorage.getItem("patients") || "[]"))
    setFactures(JSON.parse(localStorage.getItem("factures") || "[]"))
  }, [])

  useEffect(() => {
    localStorage.setItem("factures", JSON.stringify(factures))
  }, [factures])

  function addFacture() {
    if (!patient || !service || !amount) return

    const newFacture: Facture = {
      id: Date.now(),
      patient,
      service,
      amount: Number(amount),
      status: "NON_PAYE",
      date: new Date().toLocaleDateString(),
    }

    setFactures((prev) => [newFacture, ...prev])

    setPatient("")
    setService("")
    setAmount(0)
  }

  function toggleStatus(id: number) {
    setFactures(
      factures.map((f) =>
        f.id === id
          ? {
              ...f,
              status: f.status === "PAYE" ? "NON_PAYE" : "PAYE",
            }
          : f
      )
    )
  }

  function deleteFacture(id: number) {
    setFactures(factures.filter((f) => f.id !== id))
  }

  // 📄 PDF facture
  function exportPDF(f: Facture) {
    const doc = new jsPDF()

    doc.setFontSize(16)
    doc.text("FACTURE CABINET DENTAIRE", 10, 10)

    doc.setFontSize(12)
    doc.text(`Patient: ${f.patient}`, 10, 25)
    doc.text(`Service: ${f.service}`, 10, 35)
    doc.text(`Montant: ${f.amount} DA`, 10, 45)
    doc.text(`Statut: ${f.status}`, 10, 55)
    doc.text(`Date: ${f.date}`, 10, 65)

    doc.save(`facture_${f.patient}.pdf`)
  }

  const totalRevenue = factures
    .filter((f) => f.status === "PAYE")
    .reduce((sum, f) => sum + f.amount, 0)

  return (
    <div style={{ padding: 30, fontFamily: "Arial" }}>
      <h1>💰 Facturation & Paiements</h1>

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
          placeholder="Service (ex: consultation)"
          value={service}
          onChange={(e) => setService(e.target.value)}
          style={input}
        />

        <input
          type="number"
          placeholder="Montant"
          value={amount}
          onChange={(e) => setAmount(Number(e.target.value))}
          style={input}
        />

        <button onClick={addFacture} style={btn}>
          ➕ Ajouter facture
        </button>
      </div>

      {/* CAISSE */}
      <div style={{ marginTop: 20 }}>
        <h3>💵 Caisse</h3>
        <p>Total encaissé : <b>{totalRevenue} DA</b></p>
      </div>

      {/* LISTE */}
      <div style={{ marginTop: 30 }}>
        <h3>📋 Factures</h3>

        {factures.length === 0 && <p>Aucune facture</p>}

        {factures.map((f) => (
          <div key={f.id} style={card}>
            <div>
              <b>👤 {f.patient}</b>
              <p>💊 {f.service}</p>
              <p>💰 {f.amount} DA</p>
              <p>
                📌{" "}
                <span style={{ color: f.status === "PAYE" ? "green" : "red" }}>
                  {f.status}
                </span>
              </p>
              <small>{f.date}</small>
            </div>

            <div style={{ display: "flex", gap: 5 }}>
              <button onClick={() => toggleStatus(f.id)} style={btnPay}>
                ✔
              </button>

              <button onClick={() => exportPDF(f)} style={btnPdf}>
                📄
              </button>

              <button onClick={() => deleteFacture(f.id)} style={btnDel}>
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

const btnPay = {
  background: "green",
  color: "white",
  border: "none",
  padding: 5,
}

const btnPdf = {
  background: "blue",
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