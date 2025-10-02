"use client"

import { Link } from "react-router-dom"
import Badge from "./Badge"
import "./HardwareCard.css"

export default function HardwareCard({ item, onToggleFavorito, isFavorito }) {
  return (
    <div className="hardware-card">
      <Link to={`/detalle/${item.id}`} className="hardware-card-link">
        <div className="hardware-card-image">
          <img src={item.imagen || "/placeholder.svg"} alt={item.nombre} />
          <div className="hardware-card-overlay">
            <span className="hardware-card-score">{item.score_teorico}</span>
          </div>
        </div>

        <div className="hardware-card-body">
          <h3 className="hardware-card-title">{item.nombre}</h3>
          <p className="hardware-card-fabricante">
            {item.fabricante} • {item.anio}
          </p>

          <div className="hardware-card-badges">
            <Badge>{item.tipo}</Badge>
            <Badge>
              {item.capacidad_mb >= 1024 ? `${(item.capacidad_mb / 1024).toFixed(0)}GB` : `${item.capacidad_mb}MB`}
            </Badge>
          </div>

          <p className="hardware-card-description">{item.descripcion}</p>
        </div>
      </Link>

      {onToggleFavorito && (
        <button
          className={`hardware-card-fav ${isFavorito ? "active" : ""}`}
          onClick={(e) => {
            e.preventDefault()
            onToggleFavorito(item.id)
          }}
          aria-label={isFavorito ? "Quitar de favoritos" : "Añadir a favoritos"}
        >
          {isFavorito ? "⭐" : "☆"}
        </button>
      )}
    </div>
  )
}
