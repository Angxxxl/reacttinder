"use client"

import { useState, useRef, useEffect } from "react"
import "./SwipeCard.css"

export default function SwipeCard({ item, onSwipe, onRewind, onInfo, isBackground = false }) {
  const [dragState, setDragState] = useState({ x: 0, y: 0, rotation: 0 })
  const [isDragging, setIsDragging] = useState(false)
  const [swipeLabel, setSwipeLabel] = useState(null)
  const cardRef = useRef(null)
  const startPos = useRef({ x: 0, y: 0 })

  const SWIPE_THRESHOLD = 100
  const SUPER_THRESHOLD = 150 // horizontal strong
  const UP_SUPER_THRESHOLD = -140 // deltaY negativo (arriba)

  const handlePointerDown = (e) => {
    if (isBackground) return
    setIsDragging(true)
    startPos.current = { x: e.clientX, y: e.clientY }
    cardRef.current.style.cursor = "grabbing"
  }

  const handlePointerMove = (e) => {
    if (!isDragging || isBackground) return

    const deltaX = e.clientX - startPos.current.x
    const deltaY = e.clientY - startPos.current.y
    const rotation = deltaX * 0.1

    setDragState({ x: deltaX, y: deltaY, rotation })

    // Prioridad al super like vertical
    if (deltaY < UP_SUPER_THRESHOLD && Math.abs(deltaX) < 80) {
      setSwipeLabel("SUPER")
    } else if (Math.abs(deltaX) > SUPER_THRESHOLD) {
      setSwipeLabel(deltaX > 0 ? "LIKE" : "NOPE")
    } else if (Math.abs(deltaX) > SWIPE_THRESHOLD) {
      setSwipeLabel(deltaX > 0 ? "LIKE" : "NOPE")
    } else {
      setSwipeLabel(null)
    }
  }

  const handlePointerUp = () => {
    if (!isDragging || isBackground) return

    setIsDragging(false)
    cardRef.current.style.cursor = "grab"

    const absX = Math.abs(dragState.x)
    const deltaY = dragState.y

    if (deltaY < UP_SUPER_THRESHOLD && absX < 100) {
      animateSwipeOut("super", { vertical: true })
    } else if (absX > SUPER_THRESHOLD) {
      animateSwipeOut(dragState.x > 0 ? "super" : "nope")
    } else if (absX > SWIPE_THRESHOLD) {
      animateSwipeOut(dragState.x > 0 ? "like" : "nope")
    } else {
      setDragState({ x: 0, y: 0, rotation: 0 })
      setSwipeLabel(null)
    }
  }

  const animateSwipeOut = (action, opts = {}) => {
    if (opts.vertical) {
      const finalY = -window.innerHeight
      setDragState({ x: dragState.x * 0.3, y: finalY, rotation: 0 })
    } else {
      const direction = action === "nope" ? -1 : 1
      const finalX = direction * window.innerWidth
      setDragState({ x: finalX, y: dragState.y, rotation: direction * 45 })
    }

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

  // Mock interests based on hardware type
  const getInterests = (item) => {
    const interests = []
    if (item.tipo === "DDR5") interests.push("Música rock", "Desarrollo personal")
    if (item.fabricante === "Samsung") interests.push("Gimnasio", "Leer")
    if (item.velocidad_mhz > 3000) interests.push("Autocuidado")
    interests.push("Dungeons & Dragons", "Películas")
    return interests.slice(0, 5)
  }

  const interests = getInterests(item)

  return (
    <div
      ref={cardRef}
      className={`tinder-card ${isBackground ? 'tinder-card-background' : ''}`}
      style={{
        transform: isBackground 
          ? `translate(-50%, -50%) scale(0.95)` 
          : `translate(-50%, -50%) translate(${dragState.x}px, ${dragState.y}px) rotate(${dragState.rotation}deg)`,
        transition: isDragging ? "none" : "transform 300ms ease",
        cursor: isBackground ? "default" : "grab",
      }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
    >
      {/* Main Image */}
      <div className="tinder-card-image">
        <img src={item.imagen || "/placeholder.svg"} alt={item.nombre} />
        
        {/* Swipe Labels */}
        {swipeLabel && !isBackground && (
          <div className="swipe-label-wrapper">
            <div className={`swipe-badge swipe-${swipeLabel.toLowerCase()}`}>
              {swipeLabel === 'LIKE' && <span>💚 Like</span>}
              {swipeLabel === 'NOPE' && <span>✖ Nope</span>}
              {swipeLabel === 'SUPER' && <span>⭐ Super</span>}
            </div>
          </div>
        )}

        {/* Gradient Overlay */}
        <div className="tinder-card-overlay" />

        {/* Activity Status */}
        <div className="activity-status">
          <span className="activity-dot"></span>
          <span>Actividad reciente</span>
        </div>
      </div>

      {/* Card Info */}
      <div className="tinder-card-info">
        <div className="tinder-card-main">
          <h2 className="tinder-card-name">
            {item.nombre} <span className="tinder-card-age">{item.anio || '2023'}</span>
            <span className="verified-badge">✓</span>
          </h2>
          
          {/* Interests Section */}
          {interests.length > 0 && (
            <div className="interests-section">
              <div className="interests-header">
                <span className="interests-icon">🎯</span>
                <span>Intereses</span>
              </div>
              <div className="interests-tags">
                {interests.map((interest, index) => (
                  <span key={index} className="interest-tag">
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="card-action-buttons">
            <button
              className="card-action-btn rewind"
              onClick={(e)=> { e.stopPropagation(); onRewind && onRewind(); }}
              title="Deshacer"
            >
              <span>↩️</span>
            </button>
            <button
              className="card-action-btn nope"
              onClick={(e)=> { e.stopPropagation(); onSwipe && onSwipe('nope'); }}
              title="Nope"
            >
              <span>❌</span>
            </button>
            <button
              className="card-action-btn star"
              onClick={(e)=> { e.stopPropagation(); onSwipe && onSwipe('super'); }}
              title="Super Like"
            >
              <span>⭐</span>
            </button>
            <button
              className="card-action-btn like"
              onClick={(e)=> { e.stopPropagation(); onSwipe && onSwipe('like'); }}
              title="Like"
            >
              <span>💚</span>
            </button>
            <button
              className="card-action-btn boost"
              onClick={(e)=> { e.stopPropagation(); /* reservado para booster futuro */ }}
              title="Boost"
            >
              <span>⚡</span>
            </button>
          </div>
        </div>
        
        {/* Info Button */}
        <button
          className="tinder-info-btn"
          onClick={(e)=> { e.stopPropagation(); onInfo && onInfo(item); }}
          title="Ver más"
        >
          <span>⬆️</span>
        </button>
      </div>
    </div>
  )
}
