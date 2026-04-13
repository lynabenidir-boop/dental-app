"use client"

import { useEffect, useState } from "react"

type Stock = {
  id: number
  name: string
  quantity: number
  min: number
}

type Movement = {
  id: number
  product: string
  type: "ENTREE" | "SORTIE"
  quantity: number
  date: string
}

export default function Stocks() {
  const [stocks, setStocks] = useState<Stock[]>([])
  const [movements, setMovements] = useState<Movement[]>([])

  const [name, setName] = useState("")
  const [quantity, setQuantity] = useState(0)
  const [min, setMin] = useState(5)

  const [selected, setSelected] = useState("")
  const [moveQty, setMoveQty] = useState(0)
  const [type, setType] = useState<"ENTREE" | "SORTIE">("SORTIE")

  useEffect(() => {
    setStocks(JSON.parse(localStorage.getItem("stocks") || "[]"))
    setMovements(JSON.parse(localStorage.getItem("movements") || "[]"))
  }, [])

  useEffect(() => {
    localStorage.setItem("stocks", JSON.stringify(stocks))
  }, [stocks])

  useEffect(() => {
    localStorage.setItem("movements", JSON.stringify(movements))
  }, [movements])

  // ➕ ajouter produit
  function addStock() {
    if (!name) return

    const newStock: Stock = {
      id: Date.now(),
      name,
      quantity,
      min,
    }

    setStocks((prev) => [newStock, ...prev])

    setName("")
    setQuantity(0)
    setMin(5)
  }

  // 🔁 mouvement stock
  function handleMovement() {
    if (!selected || moveQty <= 0) return

    setStocks((prev) =>
      prev.map((s) => {
        if (s.name !== selected) return s

        return {
          ...s,
          quantity:
            type === "ENTREE"
              ? s.quantity + moveQty
              : s.quantity - moveQty,
        }
      })
    )

    const newMove: Movement = {
      id: Date.now(),
      product: selected,
      type,
      quantity: moveQty,
      date: new Date().toLocaleDateString(),
    }

    setMovements((prev) => [newMove, ...prev])

    setMoveQty(0)
    setSelected("")
  }

  return (
    <div style={{ padding: 30, fontFamily: "Arial" }}>
      <h1>📦 Gestion des Stocks PRO</h1>

      {/* AJOUT PRODUIT */}
      <div style={{ marginTop: 20 }}>
        <h3>➕ Ajouter produit</h3>

        <input
          placeholder="Nom produit"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={input}
        />

        <input
          type="number"
          placeholder="Quantité"
          value={quantity}
          onChange={(e) => setQuantity(Number(e.target.value))}
          style={input}
        />

        <input
          type="number"
          placeholder="Stock minimum"
          value={min}
          onChange={(e) => setMin(Number(e.target.value))}
          style={input}
        />

        <button onClick={addStock} style={btn}>
          ➕ Ajouter
        </button>
      </div>

      {/* MOUVEMENT STOCK */}
      <div style={{ marginTop: 40 }}>
        <h3>🔁 Mouvement stock</h3>

        <select
          value={selected}
          onChange={(e) => setSelected(e.target.value)}
          style={input}
        >
          <option value="">-- Produit --</option>
          {stocks.map((s) => (
            <option key={s.id} value={s.name}>
              {s.name}
            </option>
          ))}
        </select>

        <input
          type="number"
          placeholder="Quantité"
          value={moveQty}
          onChange={(e) => setMoveQty(Number(e.target.value))}
          style={input}
        />

        <select
          value={type}
          onChange={(e) => setType(e.target.value as any)}
          style={input}
        >
          <option value="SORTIE">Sortie (consommation)</option>
          <option value="ENTREE">Entrée</option>
        </select>

        <button onClick={handleMovement} style={btn}>
          Valider mouvement
        </button>
      </div>

      {/* STOCK LIST */}
      <div style={{ marginTop: 40 }}>
        <h3>📋 Stock actuel</h3>

        {stocks.map((s) => (
          <div key={s.id} style={card}>
            <b>📦 {s.name}</b>

            <p>
              Quantité:{" "}
              <span
                style={{
                  color: s.quantity <= s.min ? "red" : "green",
                  fontWeight: "bold",
                }}
              >
                {s.quantity}
              </span>
            </p>

            {s.quantity <= s.min && (
              <p style={{ color: "red" }}>⚠ Stock faible</p>
            )}
          </div>
        ))}
      </div>

      {/* HISTORIQUE */}
      <div style={{ marginTop: 40 }}>
        <h3>📜 Historique mouvements</h3>

        {movements.map((m) => (
          <div key={m.id} style={moveCard}>
            <b>{m.product}</b>
            <p>
              {m.type === "ENTREE" ? "➕" : "➖"} {m.quantity}
            </p>
            <small>{m.date}</small>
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
  padding: 15,
  border: "1px solid #ddd",
  marginTop: 10,
  width: 300,
}

const moveCard = {
  padding: 10,
  border: "1px solid #ccc",
  marginTop: 10,
  width: 300,
  background: "#f9f9f9",
}