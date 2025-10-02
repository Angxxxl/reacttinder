"use client"

import { useState, useMemo } from "react"
import { useStore } from "../Store/store"
import TopBar from "../Componentes/TopBar"
import HardwareCard from "../Componentes/HardwareCard"
import componentsData from "../data/components.json"
import "./Descubrir.css"

export default function Descubrir() {
  const { state, actions } = useStore()
  const [busqueda, setBusqueda] = useState("")
  const [tipoFiltro, setTipoFiltro] = useState("Todos")
  const [anioMin, setAnioMin] = useState(1995)
  const [anioMax, setAnioMax] = useState(2025)

  const tipos = ["Todos", ...new Set(componentsData.map((c) => c.tipo))]

  const itemsFiltrados = useMemo(() => {
    return componentsData.filter((item) => {
      const matchBusqueda =
        busqueda === "" ||
        item.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
        item.fabricante.toLowerCase().includes(busqueda.toLowerCase()) ||
        item.descripcion.toLowerCase().includes(busqueda.toLowerCase())

      const matchTipo = tipoFiltro === "Todos" || item.tipo === tipoFiltro
      const matchAnio = item.anio >= anioMin && item.anio <= anioMax

      return matchBusqueda && matchTipo && matchAnio
    })
  }, [busqueda, tipoFiltro, anioMin, anioMax])

  return (
    <div className="descubrir-page">
      <TopBar />

      <main className="descubrir-main">
        <div className="container">
          <div className="descubrir-header">
            <h1 className="descubrir-title">Descubrir memorias</h1>
            <p className="descubrir-subtitle">Explora {componentsData.length} tipos de memoria diferentes</p>
          </div>

          <div className="descubrir-filtros">
            <div className="filtro-busqueda">
              <input
                type="text"
                placeholder="Buscar por nombre, fabricante..."
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
                className="filtro-input"
                aria-label="Buscar memorias"
              />
            </div>

            <div className="filtro-tipo">
              <label htmlFor="tipo-select" className="filtro-label">
                Tipo:
              </label>
              <select
                id="tipo-select"
                value={tipoFiltro}
                onChange={(e) => setTipoFiltro(e.target.value)}
                className="filtro-select"
              >
                {tipos.map((tipo) => (
                  <option key={tipo} value={tipo}>
                    {tipo}
                  </option>
                ))}
              </select>
            </div>

            <div className="filtro-anio">
              <label className="filtro-label">
                Año: {anioMin} - {anioMax}
              </label>
              <div className="filtro-range-group">
                <input
                  type="range"
                  min="1995"
                  max="2025"
                  value={anioMin}
                  onChange={(e) => setAnioMin(Number(e.target.value))}
                  className="filtro-range"
                  aria-label="Año mínimo"
                />
                <input
                  type="range"
                  min="1995"
                  max="2025"
                  value={anioMax}
                  onChange={(e) => setAnioMax(Number(e.target.value))}
                  className="filtro-range"
                  aria-label="Año máximo"
                />
              </div>
            </div>
          </div>

          <div className="descubrir-resultados">
            <p className="resultados-count">
              {itemsFiltrados.length} {itemsFiltrados.length === 1 ? "resultado" : "resultados"}
            </p>
          </div>

          <div className="descubrir-grid">
            {itemsFiltrados.map((item) => {
              const isFavorito = state.favoritos.some((f) => f.id === item.id)
              return (
                <HardwareCard
                  key={item.id}
                  item={item}
                  onToggleFavorito={actions.toggleFavorito}
                  isFavorito={isFavorito}
                />
              )
            })}
          </div>
        </div>
      </main>
    </div>
  )
}
