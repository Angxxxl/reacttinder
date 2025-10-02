"use client"

import { useState } from "react"
import { useStore } from "../Store/store"
import TopBar from "../Componentes/TopBar"
import SwipeCard from "../Componentes/SwipeCard"
import Controles from "../Componentes/Controles"
import EmptyState from "../Componentes/EmptyState"
import Toast from "../Componentes/Toast"
import { Link } from "react-router-dom"
import "./Swipe.css"

export default function Swipe() {
  const { state, actions } = useStore()
  const [toast, setToast] = useState(null)

  const currentCard = state.colaSwipe[0]
  const nextCard = state.colaSwipe[1]

  const handleSwipe = (action) => {
    if (action === "like") {
      actions.like()
      setToast("¡Te gusta! 💚")
    } else if (action === "nope") {
      actions.nope()
      setToast("No es para ti ✕")
    } else if (action === "super") {
      actions.superLike()
      setToast("¡Super Like! ⭐ Añadido a favoritos")
    }
  }

  const handleRewind = () => {
    actions.rewind()
    setToast("Acción deshecha ↩️")
  }

  return (
    <div className="swipe-page">
      <TopBar />

      <main className="swipe-main">
        {state.colaSwipe.length === 0 ? (
          <EmptyState
            icon="🎉"
            title="¡Has visto todas las memorias!"
            description="Has explorado todas las memorias disponibles. Revisa tus favoritos o reinicia para volver a empezar."
            action={
              <div className="empty-actions">
                <Link to="/favoritos" className="btn btn-primary">
                  Ver favoritos
                </Link>
                <button onClick={actions.reset} className="btn btn-secondary">
                  Reiniciar
                </button>
              </div>
            }
          />
        ) : (
          <>
            <div className="swipe-container">
              <div className="swipe-stack">
                {nextCard && (
                  <SwipeCard
                    item={nextCard}
                    onSwipe={() => {}}
                    style={{ zIndex: 1, opacity: 0.5, transform: "scale(0.95)" }}
                  />
                )}
                {currentCard && <SwipeCard item={currentCard} onSwipe={handleSwipe} style={{ zIndex: 2 }} />}
              </div>
            </div>

            <Controles
              onNope={() => handleSwipe("nope")}
              onLike={() => handleSwipe("like")}
              onSuper={() => handleSwipe("super")}
              onRewind={handleRewind}
              canRewind={state.historial.length > 0}
            />

            <div className="swipe-counter">{state.colaSwipe.length} memorias restantes</div>
          </>
        )}
      </main>

      {toast && <Toast message={toast} onClose={() => setToast(null)} />}
    </div>
  )
}
