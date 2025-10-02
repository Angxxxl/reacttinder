"use client"

import { useStore } from "../Store/store"
import TopBar from "../Componentes/TopBar"
import componentsData from "../data/components.json"
import "./Perfil.css"

export default function Perfil() {
  const { state, actions } = useStore()

  const tipos = [...new Set(componentsData.map((c) => c.tipo))]

  const handleTipoToggle = (tipo) => {
    const current = state.preferencias.tiposInteres || []
    const updated = current.includes(tipo) ? current.filter((t) => t !== tipo) : [...current, tipo]

    actions.setPreferencias({
      ...state.preferencias,
      tiposInteres: updated,
    })
  }

  const handleReset = () => {
    if (confirm("¿Estás seguro de que quieres reiniciar todos los datos? Esta acción no se puede deshacer.")) {
      actions.reset()
      alert("Datos reiniciados correctamente")
    }
  }

  return (
    <div className="perfil-page">
      <TopBar />

      <main className="perfil-main">
        <div className="container">
          <div className="perfil-header">
            <h1 className="perfil-title">Mi Perfil</h1>
            <p className="perfil-subtitle">Configura tus preferencias de aprendizaje</p>
          </div>

          <div className="perfil-stats">
            <div className="stat-card">
              <div className="stat-icon">💚</div>
              <div className="stat-value">{state.likes.length}</div>
              <div className="stat-label">Likes</div>
            </div>

            <div className="stat-card">
              <div className="stat-icon">⭐</div>
              <div className="stat-value">{state.superLikes.length}</div>
              <div className="stat-label">Super Likes</div>
            </div>

            <div className="stat-card">
              <div className="stat-icon">✕</div>
              <div className="stat-value">{state.nopes.length}</div>
              <div className="stat-label">Nopes</div>
            </div>

            <div className="stat-card">
              <div className="stat-icon">⭐</div>
              <div className="stat-value">{state.favoritos.length}</div>
              <div className="stat-label">Favoritos</div>
            </div>
          </div>

          <div className="perfil-section">
            <h2 className="section-title">Tipos de memoria que me interesan</h2>
            <p className="section-description">
              Selecciona los tipos de memoria que más te interesan para personalizar tu experiencia.
            </p>

            <div className="tipos-grid">
              {tipos.map((tipo) => {
                const isSelected = state.preferencias.tiposInteres?.includes(tipo)
                return (
                  <button
                    key={tipo}
                    className={`tipo-btn ${isSelected ? "selected" : ""}`}
                    onClick={() => handleTipoToggle(tipo)}
                  >
                    {isSelected && <span className="tipo-check">✓</span>}
                    {tipo}
                  </button>
                )
              })}
            </div>
          </div>

          <div className="perfil-section">
            <h2 className="section-title">Zona de peligro</h2>
            <p className="section-description">
              Reinicia todos tus datos y preferencias. Esta acción no se puede deshacer.
            </p>

            <button onClick={handleReset} className="btn-danger">
              Reiniciar todos los datos
            </button>
          </div>
        </div>
      </main>
    </div>
  )
}
