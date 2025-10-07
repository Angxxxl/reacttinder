import { useState } from "react"
import Landing from "./rutas/Landing"
import Swipe from "./rutas/Swipe"

function App() {
  const [currentPage, setCurrentPage] = useState("landing")

  const renderPage = () => {
    switch (currentPage) {
      case "landing":
        return <Landing onNavigate={setCurrentPage} />
      case "swipe":
        return <Swipe onNavigate={setCurrentPage} />
      default:
        return <Landing onNavigate={setCurrentPage} />
    }
  }

  return renderPage()
}

export default App
