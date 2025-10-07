import "./Landing.css"

export default function Landing({ onNavigate }) {
  return (
    <div className="landing">
      {/* Header Navigation */}
      <header className="landing-header">
        <nav className="landing-nav">
          <div className="landing-logo">
            <span className="logo-icon"></span>
            <span className="logo-text">Hardware Match</span>
          </div>
          <div className="nav-links">
            <a href="#productos" className="nav-link">Productos</a>
            <a href="#info" className="nav-link">Más información</a>
            <a href="#seguridad" className="nav-link">Seguridad</a>
            <a href="#ayuda" className="nav-link">Asistencia</a>
            <a href="#descarga" className="nav-link">Descarga</a>
          </div>
          <div className="nav-actions">
            <button className="btn-language">🌐 Idioma</button>
            <button className="btn-login">Ingresar</button>
          </div>
        </nav>
      </header>

      {/* Hero Content */}
      <div className="hero-content">
        <h1 className="hero-title">
          Desliza a la derecha
        </h1>
        <button 
          onClick={() => onNavigate("swipe")} 
          className="btn-create-account"
        >
          Empezar a hacer swipe
        </button>
      </div>

      {/* Footer */}
      <footer className="landing-footer">
        <p>En todas las fotos salen modelos y se utilizan solo para fines ilustrativos</p>
      </footer>
    </div>
  )
} 


