"use client"

import { useEffect, useState } from "react"
import { supabase } from "@/lib/supabase"

type Patient = {
  id: string
  name: string
  phone: string
}

export default function Patients() {
  const [patients, setPatients] = useState<Patient[]>([])
  const [name, setName] = useState("")
  const [phone, setPhone] = useState("")

  // 🔁 Charger depuis Supabase
  async function fetchPatients() {
    const { data, error } = await supabase
      .from("patients")
      .select("*")
      .order("created_at", { ascending: false })

    if (!error && data) {
      setPatients(data)
    }
  }

  useEffect(() => {
    fetchPatients()
  }, [])

  // ➕ Ajouter patient
  async function addPatient() {
    if (!name || !phone) return

    const { error } = await supabase.from("patients").insert([
      {
        name,
        phone,
      },
    ])

    if (!error) {
      setName("")
      setPhone("")
      fetchPatients() // refresh
    }
  }

  // ❌ Supprimer patient
  async function deletePatient(id: string) {
    const { error } = await supabase
      .from("patients")
      .delete()
      .eq("id", id)

    if (!error) {
      fetchPatients()
    }
  }

  return (
    <div style={{ padding: 30, fontFamily: "Arial" }}>
      <h1>🦷 Gestion des Patients (Supabase)</h1>

      {/* FORM */}
      <div style={{ marginTop: 20 }}>
        <input
          placeholder="Nom"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={inputStyle}
        />

        <input
          placeholder="Téléphone"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          style={inputStyle}
        />

        <button onClick={addPatient} style={btnStyle}>
          Ajouter patient
        </button>
      </div>

      {/* LISTE */}
      <div style={{ marginTop: 30 }}>
        <h3>Liste des patients</h3>

        {patients.length === 0 && <p>Aucun patient</p>}

        {patients.map((p) => (
          <div key={p.id} style={cardStyle}>
            <div>
              <b>{p.name}</b>
              <p>{p.phone}</p>
            </div>

            <button
              onClick={() => deletePatient(p.id)}
              style={deleteBtn}
            >
              ❌
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

/* STYLES */
const inputStyle = {
  display: "block",
  margin: "10px 0",
  padding: 10,
  width: 250,
}

const btnStyle = {
  padding: 10,
  background: "black",
  color: "white",
  border: "none",
  cursor: "pointer",
}

const cardStyle = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: 10,
  border: "1px solid #ccc",
  marginTop: 10,
  width: 300,
}

const deleteBtn = {
  background: "red",
  color: "white",
  border: "none",
  padding: "5px 10px",
  cursor: "pointer",
}