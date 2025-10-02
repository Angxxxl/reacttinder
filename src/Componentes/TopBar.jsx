import { Link, useLocation } from "react-router-dom"
import { Flame, Search, Star, User, Zap } from "lucide-react"
import "./TopBar.css"

export default function TopBar() {
  const location = useLocation()

  const isActive = (path) => location.pathname === path

  return (
    <header className="topbar">
      <div className="topbar-container">
        <Link to="/" className="topbar-logo">
          <Zap className="logo-icon" size={28} />
          <span className="logo-text">Hardware Match</span>
        </Link>

        <nav className="topbar-nav">
          <Link to="/swipe" className={`nav-link ${isActive("/swipe") ? "active" : ""}`} aria-label="Swipe">
            <Flame className="nav-icon" size={20} />
            <span className="nav-text">Swipe</span>
          </Link>

          <Link to="/descubrir" className={`nav-link ${isActive("/descubrir") ? "active" : ""}`} aria-label="Descubrir">
            <Search className="nav-icon" size={20} />
            <span className="nav-text">Descubrir</span>
          </Link>

          <Link to="/favoritos" className={`nav-link ${isActive("/favoritos") ? "active" : ""}`} aria-label="Favoritos">
            <Star className="nav-icon" size={20} />
            <span className="nav-text">Favoritos</span>
          </Link>

          <Link to="/perfil" className={`nav-link ${isActive("/perfil") ? "active" : ""}`} aria-label="Perfil">
            <User className="nav-icon" size={20} />
            <span className="nav-text">Perfil</span>
          </Link>
        </nav>
      </div>
    </header>
  )
}
