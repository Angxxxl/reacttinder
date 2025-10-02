import { Routes, Route } from "react-router-dom"
import Landing from "./rutas/Landing"
import Swipe from "./rutas/Swipe"
import Favoritos from "./rutas/Favoritos"
import Detalle from "./rutas/Detalle"
import Comparar from "./rutas/Comparar"
import Descubrir from "./rutas/Descubrir"
import Perfil from "./rutas/Perfil"
import NotFound from "./rutas/NotFound"

function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/swipe" element={<Swipe />} />
      <Route path="/favoritos" element={<Favoritos />} />
      <Route path="/detalle/:id" element={<Detalle />} />
      <Route path="/comparar" element={<Comparar />} />
      <Route path="/descubrir" element={<Descubrir />} />
      <Route path="/perfil" element={<Perfil />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}

export default App
