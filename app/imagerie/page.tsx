"use client"

import { useEffect, useState } from "react"

type Patient = {
  id: number
  name: string
}

type Image = {
  id: number
  patient: string
  title: string
  type: string
  url: string
}

export default function Imagerie() {
  const [patients, setPatients] = useState<Patient[]>([])
  const [images, setImages] = useState<Image[]>([])

  const [patient, setPatient] = useState("")
  const [title, setTitle] = useState("")
  const [type, setType] = useState("Panoramique")
  const [file, setFile] = useState<any>(null)

  useEffect(() => {
    setPatients(JSON.parse(localStorage.getItem("patients") || "[]"))
    setImages(JSON.parse(localStorage.getItem("images") || "[]"))
  }, [])

  useEffect(() => {
    localStorage.setItem("images", JSON.stringify(images))
  }, [images])

  function handleUpload(e: any) {
    const file = e.target.files[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = () => {
      setFile(reader.result)
    }
    reader.readAsDataURL(file)
  }

  function addImage() {
    if (!patient || !file) return

    const newImage: Image = {
      id: Date.now(),
      patient,
      title,
      type,
      url: file,
    }

    setImages((prev) => [newImage, ...prev])

    setPatient("")
    setTitle("")
    setType("Panoramique")
    setFile(null)
  }

  function deleteImage(id: number) {
    setImages(images.filter((i) => i.id !== id))
  }

  return (
    <div style={{ padding: 30, fontFamily: "Arial" }}>
      <h1>🩻 Imagerie & Radiologie</h1>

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
          placeholder="Titre (ex: Radio molaire)"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={input}
        />

        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
          style={input}
        >
          <option>Panoramique</option>
          <option>Rétro-alvéolaire</option>
          <option>CBCT</option>
          <option>Scanner</option>
        </select>

        <input type="file" onChange={handleUpload} />

        <button onClick={addImage} style={btn}>
          ➕ Ajouter radio
        </button>
      </div>

      {/* LISTE */}
      <div style={{ marginTop: 30 }}>
        <h3>📋 Imagerie patients</h3>

        {images.length === 0 && <p>Aucune image</p>}

        <div style={grid}>
          {images.map((img) => (
            <div key={img.id} style={card}>
              <p>👤 {img.patient}</p>
              <p>📌 {img.title}</p>
              <p>🧠 {img.type}</p>

              {/* 🖼 VIEWER PRO (ZOOM SIMPLE) */}
              <img
                src={img.url}
                style={{
                  width: "100%",
                  borderRadius: 8,
                  cursor: "zoom-in",
                  transition: "0.3s",
                }}
                onClick={(e) => {
                  const el = e.target as HTMLImageElement
                  if (el.style.transform === "scale(2)") {
                    el.style.transform = "scale(1)"
                  } else {
                    el.style.transform = "scale(2)"
                  }
                }}
              />

              <button onClick={() => deleteImage(img.id)} style={delBtn}>
                ❌
              </button>
            </div>
          ))}
        </div>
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

const grid = {
  display: "grid",
  gridTemplateColumns: "repeat(3, 1fr)",
  gap: 15,
}

const card = {
  padding: 10,
  border: "1px solid #ddd",
  borderRadius: 10,
}

const delBtn = {
  marginTop: 10,
  background: "red",
  color: "white",
  border: "none",
  padding: 6,
  cursor: "pointer",
}