"use client"

import { X, Heart, Star, RotateCcw } from "lucide-react"
import "./Controles.css"

export default function Controles({ onNope, onLike, onSuper, onRewind, canRewind }) {
  return (
    <div className="controles">
      <button
        className="control-btn control-rewind"
        onClick={onRewind}
        disabled={!canRewind}
        aria-label="Deshacer"
        title="Deshacer"
      >
        <RotateCcw className="control-icon" size={20} />
      </button>

      <button className="control-btn control-nope" onClick={onNope} aria-label="No me gusta" title="No me gusta">
        <X className="control-icon" size={32} strokeWidth={3} />
      </button>

      <button className="control-btn control-super" onClick={onSuper} aria-label="Super Like" title="Super Like">
        <Star className="control-icon" size={24} fill="currentColor" />
      </button>

      <button className="control-btn control-like" onClick={onLike} aria-label="Me gusta" title="Me gusta">
        <Heart className="control-icon" size={28} fill="currentColor" />
      </button>
    </div>
  )
}
