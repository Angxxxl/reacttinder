import { useStore } from "../Store/store"
import TopBar from "../Componentes/TopBar"
import HardwareCard from "../Componentes/HardwareCard"
import EmptyState from "../Componentes/EmptyState"
import { Link } from "react-router-dom"
import "./Favoritos.css"

export default function Favoritos() {
  const { state, actions } = useStore()

  return (
    <div className="favoritos-page">
      <TopBar />

      <main className="favoritos-main">
        <div className="container">
          <div className="favoritos-header">
            <h1 className="favoritos-title">Mis Favoritos</h1>
            <p className="favoritos-subtitle">
              {state.favoritos.length} {state.favoritos.length === 1 ? "memoria guardada" : "memorias guardadas"}
            </p>
          </div>

          {state.favoritos.length === 0 ? (
            <EmptyState
              icon="⭐"
              title="No tienes favoritos aún"
              description="Usa Super Like en las memorias que más te interesen para guardarlas aquí."
              action={
                <Link to="/swipe" className="btn btn-primary">
                  Explorar memorias
                </Link>
              }
            />
          ) : (
            <>
              <div className="favoritos-actions">
                {state.favoritos.length >= 2 && (
                  <Link
                    to={`/comparar?ids=${state.favoritos
                      .slice(0, 3)
                      .map((f) => f.id)
                      .join(",")}`}
                    className="btn btn-secondary"
                  >
                    Comparar seleccionados
                  </Link>
                )}
              </div>

              <div className="favoritos-grid">
                {state.favoritos.map((item) => (
                  <HardwareCard key={item.id} item={item} onToggleFavorito={actions.toggleFavorito} isFavorito={true} />
                ))}
              </div>
            </>
          )}
        </div>
      </main>
    </div>
  )
}
