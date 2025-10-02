import { Link } from "react-router-dom"
import "./Landing.css"

export default function Landing() {
  return (
    <div className="landing">
      <header className="landing-header">
        <div className="landing-logo">
          <span className="logo-icon">⚡</span>
          <span className="logo-text">Hardware Match</span>
        </div>
      </header>

      <main className="landing-main">
        <section className="hero">
          <h1 className="hero-title">
            Aprende sobre <span className="hero-highlight">memorias de hardware</span> con swipes
          </h1>
          <p className="hero-description">
            Descubre, compara y aprende sobre diferentes tipos de memoria de computadora de una forma divertida e
            interactiva. Desde DDR5 hasta SRAM, explora el mundo del hardware con gestos simples.
          </p>
          <Link to="/swipe" className="btn btn-primary btn-large">
            Empezar a explorar
          </Link>
        </section>

        <section className="features">
          <div className="feature">
            <div className="feature-icon">🔥</div>
            <h3 className="feature-title">Swipe para aprender</h3>
            <p className="feature-description">
              Desliza las tarjetas para descubrir diferentes tipos de memoria. Like si te interesa, Nope si no.
            </p>
          </div>

          <div className="feature">
            <div className="feature-icon">⭐</div>
            <h3 className="feature-title">Guarda tus favoritos</h3>
            <p className="feature-description">
              Marca con Super Like las memorias que más te interesan y accede a ellas cuando quieras.
            </p>
          </div>

          <div className="feature">
            <div className="feature-icon">📊</div>
            <h3 className="feature-title">Compara especificaciones</h3>
            <p className="feature-description">
              Compara velocidad, latencia, consumo y más entre diferentes tipos de memoria.
            </p>
          </div>

          <div className="feature">
            <div className="feature-icon">🔍</div>
            <h3 className="feature-title">Explora y filtra</h3>
            <p className="feature-description">
              Busca por tipo, fabricante, año o especificaciones técnicas específicas.
            </p>
          </div>
        </section>
      </main>

      <footer className="landing-footer">
        <p>© 2025 Hardware Match. Proyecto educativo sobre memorias de hardware.</p>
      </footer>
    </div>
  )
}
