"use client"

import React, { useState } from "react"
import { useStore } from "../Store/store"
import SwipeCard from "../Componentes/SwipeCard"
import "./Swipe.css"

export default function TinderSwipe() {
  const { state, actions } = useStore()
  const [toast, setToast] = useState(null)
  const [matchInfo, setMatchInfo] = useState(null)

  const currentCard = state.colaSwipe[0]
  const nextCard = state.colaSwipe[1]
  const matches = state.matches

  const handleSwipe = (action) => {
    if (!currentCard) return
    if (action === 'like') {
      const isMem = currentCard.tipoPerfil === 'memoria' || (currentCard.tipoPerfil !== 'persona')
      actions.like()
      setToast(isMem ? `¡Match con ${currentCard.nombre}! ⚡` : '¡Te gusta! 💚')
      if (isMem) setMatchInfo(currentCard)
    } else if (action === 'nope') {
      actions.nope(); setToast('No es para ti ❌')
    } else if (action === 'super') {
      const isMem = currentCard.tipoPerfil === 'memoria' || (currentCard.tipoPerfil !== 'persona')
      actions.superLike(); setToast(isMem ? `¡Match con ${currentCard.nombre}! ⚡` : '¡Super Like! ⭐')
      if (isMem) setMatchInfo(currentCard)
    }
    setTimeout(()=> setToast(null), 2000)
  }

  const handleRewind = () => {
    actions.rewind(); setToast('Acción deshecha ↩️'); setTimeout(()=> setToast(null), 2000)
  }

  return (
    <div className="tinder-app">
      <header className="tinder-header">
        <div className="header-content">
          <button className="user-avatar">
            <img src="/img/CaraJorge.jpeg" alt="Jorge" />
            <span>Jorge</span>
          </button>
          <div className="header-icons">
            <button className="header-icon active">🔥</button>
            <button className="header-icon">⚡</button>
            <button className="header-icon">🎯</button>
            <button className="header-icon">💎</button>
            <button className="header-icon">🛡️</button>
          </div>
        </div>
      </header>

      <div className="main-container">
        <aside className="sidebar">
          <div className="sidebar-tabs">
            <button className="tab active">Matches</button>
            <button className="tab">Mensajes</button>
          </div>
          <div className="matches-actions">
            <button onClick={()=> actions.clearMatches()}>Limpiar Matches</button>
            <button onClick={()=> actions.reset()}>Reiniciar</button>
          </div>
          <div className="matches-grid">
            <div className="match-card likes-card">
              <div className="match-image-container">
                <img src="/placeholder-user.jpg" alt="Likes" />
                <div className="likes-badge">{state.likes.length}</div>
              </div>
              <span className="match-name">Likes</span>
            </div>
            {matches.map(m => (
              <div key={m.id} className="match-card" onClick={()=> setMatchInfo(m)}>
                <div className="match-image-container">
                  <img src={m.imagen || '/placeholder-user.jpg'} alt={m.nombre} />
                </div>
                <span className="match-name">{m.nombre}</span>
              </div>
            ))}
          </div>
        </aside>

        <main className="main-content">
          {!currentCard ? (
            <div className="empty-state">
              <h2>¡No hay más perfiles!</h2>
              <p>Ajusta tus preferencias para ver más</p>
              <button onClick={actions.reset} className="btn-primary">Reiniciar</button>
            </div>
          ) : (
            <div className="card-container" style={{ position: 'relative', height: 650 }}>
              {nextCard && (
                <SwipeCard
                  item={nextCard}
                  isBackground={true}
                  onSwipe={()=>{}}
                />
              )}
              {currentCard && (
                <SwipeCard
                  item={currentCard}
                  onSwipe={handleSwipe}
                  onRewind={handleRewind}
                  onInfo={(item)=> setMatchInfo(item)}
                />
              )}
              <div className="bottom-controls">
                <button className="control-btn" onClick={handleRewind}>Deshacer</button>
                <button className="control-btn icon" onClick={()=> handleSwipe('nope')}>❌ No</button>
                <button className="control-btn icon" onClick={()=> handleSwipe('like')}>💚 Like</button>
                <button className="control-btn icon" onClick={()=> handleSwipe('super')}>⭐ Super</button>
              </div>
            </div>
          )}
        </main>
      </div>

      {toast && <div className="toast">{toast}</div>}

      {matchInfo && (
        <div className="match-info-panel" onClick={()=> setMatchInfo(null)}>
          <div className="match-info-content" onClick={(e)=> e.stopPropagation()}>
            <button className="close-btn" onClick={()=> setMatchInfo(null)}>×</button>
            <h3>{matchInfo.nombre}</h3>
            {matchInfo.descripcion && <p className="desc">{matchInfo.descripcion}</p>}
            {!matchInfo.descripcion && matchInfo.bio && (
              <p className="desc">{matchInfo.bio}</p>
            )}
            <ul className="mini-stats">
              {matchInfo.tipo && <li><strong>Tipo:</strong> {matchInfo.tipo}</li>}
              {matchInfo.anio && <li><strong>Año:</strong> {matchInfo.anio}</li>}
              {matchInfo.score_teorico && <li><strong>Puntaje:</strong> {matchInfo.score_teorico}</li>}
            </ul>
            {matchInfo.intereses && matchInfo.intereses.length > 0 && (
              <div className="panel-intereses">
                {matchInfo.intereses.map(i => <span key={i}>{i}</span>)}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}