import { Link } from "react-router-dom"
import TopBar from "../Componentes/TopBar"
import "./NotFound.css"

export default function NotFound() {
  return (
    <div className="notfound-page">
      <TopBar />

      <main className="notfound-main">
        <div className="notfound-content">
          <h1 className="notfound-title">404</h1>
          <h2 className="notfound-subtitle">Página no encontrada</h2>
          <p className="notfound-text">La página que buscas no existe o ha sido movida.</p>
          <Link to="/" className="btn btn-primary">
            Volver al inicio
          </Link>
        </div>
      </main>
    </div>
  )
}
