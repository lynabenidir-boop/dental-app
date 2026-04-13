"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"

export default function Dashboard() {
  const router = useRouter()
  const [role, setRole] = useState("")

  useEffect(() => {
    const cookie = document.cookie
      .split("; ")
      .find((row) => row.startsWith("role="))
      ?.split("=")[1]

    if (!cookie) {
      router.push("/login")
      return
    }

    setRole(cookie)

    if (cookie !== "admin") {
      router.push("/portail")
    }
  }, [])

  return (
    <div style={{ padding: 30 }}>
      <h1>📊 Dashboard Admin</h1>

      <p>🔐 Rôle: {role}</p>
      <p>✔ Accès sécurisé OK</p>
    </div>
  )
}