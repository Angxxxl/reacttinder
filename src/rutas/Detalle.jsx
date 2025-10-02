"use client"

import { useParams, Link } from "react-router-dom"
import { useStore } from "../Store/store"
import TopBar from "../Componentes/TopBar"
import Badge from "../Componentes/Badge"
import componentsData from "../data/components.json"
import "./Detalle.css"

export default function Detalle() {
  const { id } = useParams()
  const { state, actions } = useStore()
  const item = componentsData.find((c) => c.id === id)

  if (!item) {
    return (
      <div className="detalle-page">
        <TopBar />
        <main className="detalle-main">
          <div className="container">
            <h1>Memoria no encontrada</h1>
            <Link to="/descubrir" className="btn btn-primary">
              Volver a descubrir
            </Link>
          </div>
        </main>
      </div>
    )
  }

  const isFavorito = state.favoritos.some((f) => f.id === item.id)

  return (
    <div className="detalle-page">
      <TopBar />

      <main className="detalle-main">
        <div className="container">
          <div className="detalle-content">
            <div className="detalle-image-section">
              <div className="detalle-image">
                <img src={item.imagen || "/placeholder.svg"} alt={item.nombre} />
              </div>

              <button
                className={`detalle-fav-btn ${isFavorito ? "active" : ""}`}
                onClick={() => actions.toggleFavorito(item.id)}
              >
                {isFavorito ? "⭐ En favoritos" : "☆ Añadir a favoritos"}
              </button>
            </div>

            <div className="detalle-info-section">
              <div className="detalle-header">
                <div>
                  <h1 className="detalle-title">{item.nombre}</h1>
                  <p className="detalle-fabricante">
                    {item.fabricante} • {item.anio}
                  </p>
                </div>
                <div className="detalle-score">
                  <span className="score-value">{item.score_teorico}</span>
                  <span className="score-label">Score</span>
                </div>
              </div>

              <div className="detalle-badges">
                <Badge variant="primary">{item.tipo}</Badge>
                <Badge variant="secondary">{item.interfaz}</Badge>
              </div>

              <p className="detalle-description">{item.descripcion}</p>

              <div className="detalle-specs">
                <h2 className="specs-title">Especificaciones técnicas</h2>

                <table className="specs-table">
                  <tbody>
                    <tr>
                      <td className="spec-label">Capacidad</td>
                      <td className="spec-value">
                        {item.capacidad_mb >= 1024
                          ? `${(item.capacidad_mb / 1024).toFixed(2)} GB`
                          : `${item.capacidad_mb} MB`}
                      </td>
                    </tr>
                    <tr>
                      <td className="spec-label">Velocidad</td>
                      <td className="spec-value">{item.velocidad_mhz} MHz</td>
                    </tr>
                    <tr>
                      <td className="spec-label">Latencia</td>
                      <td className="spec-value">{item.latencia_ns} ns</td>
                    </tr>
                    <tr>
                      <td className="spec-label">Consumo</td>
                      <td className="spec-value">{item.consumo_w} W</td>
                    </tr>
                    <tr>
                      <td className="spec-label">Interfaz</td>
                      <td className="spec-value">{item.interfaz}</td>
                    </tr>
                    <tr>
                      <td className="spec-label">Año</td>
                      <td className="spec-value">{item.anio}</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {item.compatibilidad && item.compatibilidad.length > 0 && (
                <div className="detalle-compat">
                  <h3 className="compat-title">Compatibilidad</h3>
                  <div className="compat-list">
                    {item.compatibilidad.map((comp, idx) => (
                      <span key={idx} className="compat-item">
                        {comp}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {item.caracteristicas && item.caracteristicas.length > 0 && (
                <div className="detalle-features">
                  <h3 className="features-title">Características</h3>
                  <ul className="features-list">
                    {item.caracteristicas.map((feat, idx) => (
                      <li key={idx} className="feature-item">
                        ✓ {feat}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="detalle-performance">
                <h3 className="performance-title">Rendimiento teórico</h3>
                <div className="performance-bar">
                  <div className="performance-fill" style={{ width: `${item.score_teorico}%` }} />
                </div>
                <p className="performance-text">{item.score_teorico}/100 puntos</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
