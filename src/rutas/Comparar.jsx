"use client"

import { useSearchParams, Link } from "react-router-dom"
import TopBar from "../Componentes/TopBar"
import componentsData from "../data/components.json"
import "./Comparar.css"

export default function Comparar() {
  const [searchParams] = useSearchParams()
  const idsParam = searchParams.get("ids")
  const ids = idsParam ? idsParam.split(",") : []
  const items = ids.map((id) => componentsData.find((c) => c.id === id)).filter(Boolean)

  if (items.length < 2) {
    return (
      <div className="comparar-page">
        <TopBar />
        <main className="comparar-main">
          <div className="container">
            <h1>Comparador de memorias</h1>
            <p>Necesitas seleccionar al menos 2 memorias para comparar.</p>
            <Link to="/favoritos" className="btn btn-primary">
              Ir a favoritos
            </Link>
          </div>
        </main>
      </div>
    )
  }

  return (
    <div className="comparar-page">
      <TopBar />

      <main className="comparar-main">
        <div className="container">
          <div className="comparar-header">
            <h1 className="comparar-title">Comparar memorias</h1>
            <p className="comparar-subtitle">Comparando {items.length} memorias</p>
          </div>

          <div className="comparar-table-wrapper">
            <table className="comparar-table">
              <thead>
                <tr>
                  <th className="comparar-th-label">Especificación</th>
                  {items.map((item) => (
                    <th key={item.id} className="comparar-th-item">
                      <div className="comparar-item-header">
                        <img
                          src={item.imagen || "/placeholder.svg"}
                          alt={item.nombre}
                          className="comparar-item-image"
                        />
                        <div className="comparar-item-info">
                          <h3 className="comparar-item-name">{item.nombre}</h3>
                          <p className="comparar-item-fabricante">{item.fabricante}</p>
                        </div>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="comparar-label">Tipo</td>
                  {items.map((item) => (
                    <td key={item.id} className="comparar-value">
                      {item.tipo}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="comparar-label">Capacidad</td>
                  {items.map((item) => (
                    <td key={item.id} className="comparar-value">
                      {item.capacidad_mb >= 1024
                        ? `${(item.capacidad_mb / 1024).toFixed(2)} GB`
                        : `${item.capacidad_mb} MB`}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="comparar-label">Velocidad</td>
                  {items.map((item) => (
                    <td key={item.id} className="comparar-value">
                      {item.velocidad_mhz} MHz
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="comparar-label">Latencia</td>
                  {items.map((item) => (
                    <td key={item.id} className="comparar-value">
                      {item.latencia_ns} ns
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="comparar-label">Consumo</td>
                  {items.map((item) => (
                    <td key={item.id} className="comparar-value">
                      {item.consumo_w} W
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="comparar-label">Interfaz</td>
                  {items.map((item) => (
                    <td key={item.id} className="comparar-value">
                      {item.interfaz}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="comparar-label">Año</td>
                  {items.map((item) => (
                    <td key={item.id} className="comparar-value">
                      {item.anio}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="comparar-label">Score teórico</td>
                  {items.map((item) => (
                    <td key={item.id} className="comparar-value">
                      <span className="comparar-score">{item.score_teorico}/100</span>
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="comparar-label">Fabricante</td>
                  {items.map((item) => (
                    <td key={item.id} className="comparar-value">
                      {item.fabricante}
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>

          <div className="comparar-actions">
            {items.map((item) => (
              <Link key={item.id} to={`/detalle/${item.id}`} className="btn btn-secondary">
                Ver detalles de {item.nombre}
              </Link>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}
