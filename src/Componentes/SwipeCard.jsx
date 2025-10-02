"use client"

import { useState, useRef, useEffect } from "react"
import Badge from "./Badge"
import "./SwipeCard.css"

export default function SwipeCard({ item, onSwipe, style }) {
  const [dragState, setDragState] = useState({ x: 0, y: 0, rotation: 0 })
  const [isDragging, setIsDragging] = useState(false)
  const [swipeLabel, setSwipeLabel] = useState(null)
  const cardRef = useRef(null)
  const startPos = useRef({ x: 0, y: 0 })

  const SWIPE_THRESHOLD = 100
  const SUPER_THRESHOLD = 150

  const handlePointerDown = (e) => {
    setIsDragging(true)
    startPos.current = { x: e.clientX, y: e.clientY }
    cardRef.current.style.cursor = "grabbing"
  }

  const handlePointerMove = (e) => {
    if (!isDragging) return

    const deltaX = e.clientX - startPos.current.x
    const deltaY = e.clientY - startPos.current.y
    const rotation = deltaX * 0.1

    setDragState({ x: deltaX, y: deltaY, rotation })

    if (Math.abs(deltaX) > SUPER_THRESHOLD) {
      setSwipeLabel(deltaX > 0 ? "SUPER" : "NOPE")
    } else if (Math.abs(deltaX) > SWIPE_THRESHOLD) {
      setSwipeLabel(deltaX > 0 ? "LIKE" : "NOPE")
    } else {
      setSwipeLabel(null)
    }
  }

  const handlePointerUp = () => {
    if (!isDragging) return

    setIsDragging(false)
    cardRef.current.style.cursor = "grab"

    const absX = Math.abs(dragState.x)

    if (absX > SUPER_THRESHOLD) {
      animateSwipeOut(dragState.x > 0 ? "super" : "nope")
    } else if (absX > SWIPE_THRESHOLD) {
      animateSwipeOut(dragState.x > 0 ? "like" : "nope")
    } else {
      setDragState({ x: 0, y: 0, rotation: 0 })
      setSwipeLabel(null)
    }
  }

  const animateSwipeOut = (action) => {
    const direction = action === "nope" ? -1 : 1
    const finalX = direction * window.innerWidth

    setDragState({ x: finalX, y: dragState.y, rotation: direction * 45 })

    setTimeout(() => {
      onSwipe(action)
      setDragState({ x: 0, y: 0, rotation: 0 })
      setSwipeLabel(null)
    }, 300)
  }

  useEffect(() => {
    const handleGlobalPointerUp = () => {
      if (isDragging) {
        handlePointerUp()
      }
    }

    window.addEventListener("pointerup", handleGlobalPointerUp)
    return () => window.removeEventListener("pointerup", handleGlobalPointerUp)
  }, [isDragging, dragState])

  if (!item) return null

  return (
    <div
      ref={cardRef}
      className="swipe-card"
      style={{
        ...style,
        transform: `translate(${dragState.x}px, ${dragState.y}px) rotate(${dragState.rotation}deg)`,
        transition: isDragging ? "none" : "transform 300ms ease",
        cursor: "grab",
      }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
    >
      <div className="swipe-card-image">
        <img src={item.imagen || "/placeholder.svg"} alt={item.nombre} />
        <div className="swipe-card-gradient" />

        {swipeLabel && <div className={`swipe-label swipe-label-${swipeLabel.toLowerCase()}`}>{swipeLabel}</div>}
      </div>

      <div className="swipe-card-content">
        <div className="swipe-card-header">
          <div className="swipe-card-status">
            <span className="status-dot" />
            <span className="status-text">Disponible</span>
          </div>
        </div>

        <h2 className="swipe-card-title">
          {item.nombre} <span className="swipe-card-year">{item.anio}</span>
        </h2>

        <div className="swipe-card-badges">
          <Badge>{item.tipo}</Badge>
          <Badge>{item.fabricante}</Badge>
          <Badge>
            {item.capacidad_mb >= 1024 ? `${(item.capacidad_mb / 1024).toFixed(0)}GB` : `${item.capacidad_mb}MB`}
          </Badge>
        </div>

        <p className="swipe-card-description">{item.descripcion}</p>

        <div className="swipe-card-specs">
          <div className="spec-item">
            <span className="spec-label">Velocidad</span>
            <span className="spec-value">{item.velocidad_mhz} MHz</span>
          </div>
          <div className="spec-item">
            <span className="spec-label">Latencia</span>
            <span className="spec-value">{item.latencia_ns} ns</span>
          </div>
          <div className="spec-item">
            <span className="spec-label">Consumo</span>
            <span className="spec-value">{item.consumo_w} W</span>
          </div>
        </div>

        {item.caracteristicas && item.caracteristicas.length > 0 && (
          <div className="swipe-card-features">
            {item.caracteristicas.map((feat, idx) => (
              <span key={idx} className="feature-tag">
                ✓ {feat}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
