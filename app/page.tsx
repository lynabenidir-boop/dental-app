"use client"

import { useEffect, useState } from "react"

export default function Home() {
  const [patients, setPatients] = useState<any[]>([])

  // données simulées (remplace Firebase)
  useEffect(() => {
    const fakeData = [
      {
        id: "1",
        nom: "Ahmed Benali",
        telephone: "0555123456",
        age: 30,
        notes: "Rendez-vous contrôle"
      },
      {
        id: "2",
        nom: "Sara Ali",
        telephone: "0666789012",
        age: 25,
        notes: "Détartrage"
      }
    ]

    setPatients(fakeData)
  }, [])

  return (
    <div style={{ padding: 20 }}>
      <h1>🦷 Cabinet Dentaire - Dashboard</h1>

      <h2 style={{ marginTop: 20 }}>👤 Patients</h2>

      {patients.length === 0 ? (
        <p>Aucun patient trouvé</p>
      ) : (
        patients.map((p) => (
          <div
            key={p.id}
            style={{
              border: "1px solid #ccc",
              padding: 10,
              marginTop: 10
            }}
          >
            <p><b>Nom:</b> {p.nom}</p>
            <p><b>Téléphone:</b> {p.telephone}</p>
            <p><b>Âge:</b> {p.age}</p>
            <p><b>Notes:</b> {p.notes}</p>
          </div>
        ))
      )}
    </div>
  )
}