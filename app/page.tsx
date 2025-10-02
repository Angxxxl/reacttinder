"use client"

import { BrowserRouter } from "react-router-dom"
import App from "../src/App"
import { StoreProvider } from "../src/Store/store"
import "../src/styles/globales.css"

export default function Page() {
  return (
    <StoreProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </StoreProvider>
  )
}
