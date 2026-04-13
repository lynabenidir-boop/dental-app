"use client"

import { useEffect, useState } from "react"

type Patient = {
  id: number
  name: string
  phone: string
}

type RDV = {
  id: number
  patient: string
  date: string
  time: string
}

export default function RDVCalendar() {
  const [patients, setPatients] = useState<Patient[]>([])
  const [rdvs, setRdvs] = useState<RDV[]>([])

  const [patient, setPatient] = useState("")
  const [date, setDate] = useState("")
  const [time, setTime] = useState("")

  const [currentDate, setCurrentDate] = useState(new Date())

  useEffect(() => {
    const savedPatients = localStorage.getItem("patients")
    const savedRDV = localStorage.getItem("rdvs")

    if (savedPatients) setPatients(JSON.parse(savedPatients))
    if (savedRDV) setRdvs(JSON.parse(savedRDV))
  }, [])

  useEffect(() => {
    localStorage.setItem("rdvs", JSON.stringify(rdvs))
  }, [rdvs])

  function addRDV() {
    if (!patient || !date || !time) return

    const newRDV: RDV = {
      id: Date.now(),
      patient,
      date,
      time,
    }

    setRdvs([...rdvs, newRDV])

    setPatient("")
    setDate("")
    setTime("")
  }

  function deleteRDV(id: number) {
    setRdvs(rdvs.filter((r) => r.id !== id))
  }

  // 📅 Générer jours du mois
  const year = currentDate.getFullYear()
  const month = currentDate.getMonth()

  const daysInMonth = new Date(year, month + 1, 0).getDate()

  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1)

  function formatDate(day: number) {
    return `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`
  }

  return (
    <div style={{ padding: 30, fontFamily: "Arial" }}>
      <h1>📅 Calendrier Cabinet Dentaire</h1>

      {/* FORM */}
      <div style={{ marginBottom: 20 }}>

        <select value={patient} onChange={(e) => setPatient(e.target.value)} style={input}>
          <option value="">-- Patient --</option>
          {patients.map((p) => (
            <option key={p.id} value={p.name}>
              {p.name}
            </option>
          ))}
        </select>

        <input type="date" value={date} onChange={(e) => setDate(e.target.value)} style={input} />

        <input type="time" value={time} onChange={(e) => setTime(e.target.value)} style={input} />

        <button onClick={addRDV} style={btn}>Ajouter RDV</button>
      </div>

      {/* NAVIGATION MOIS */}
      <div style={{ display: "flex", gap: 10, marginBottom: 20 }}>
        <button onClick={() => setCurrentDate(new Date(year, month - 1))}>
          ◀
        </button>

        <h2>
          {currentDate.toLocaleString("fr-FR", { month: "long" })} {year}
        </h2>

        <button onClick={() => setCurrentDate(new Date(year, month + 1))}>
          ▶
        </button>
      </div>

      {/* CALENDRIER */}
      <div style={calendar}>
        {days.map((day) => {
          const fullDate = formatDate(day)

          const dayRDV = rdvs.filter((r) => r.date === fullDate)

          return (
            <div key={day} style={dayBox}>
              <b>{day}</b>

              {dayRDV.map((r) => (
                <div key={r.id} style={rdvBox}>
                  <small>{r.patient}</small>
                  <br />
                  <small>{r.time}</small>

                  <button onClick={() => deleteRDV(r.id)} style={delBtn}>
                    ❌
                  </button>
                </div>
              ))}
            </div>
          )
        })}
      </div>
    </div>
  )
}

/* 🎨 STYLES */

const input = {
  margin: 5,
  padding: 8,
  width: 150,
}

const btn = {
  padding: 10,
  background: "black",
  color: "white",
  border: "none",
  marginLeft: 10,
}

const calendar = {
  display: "grid",
  gridTemplateColumns: "repeat(7, 1fr)",
  gap: 10,
}

const dayBox = {
  minHeight: 80,
  background: "white",
  border: "1px solid #ddd",
  padding: 5,
  borderRadius: 8,
  fontSize: 12,
}

const rdvBox = {
  background: "#f2f2f2",
  marginTop: 5,
  padding: 3,
  borderRadius: 5,
}

const delBtn = {
  background: "red",
  color: "white",
  border: "none",
  fontSize: 10,
  cursor: "pointer",
}