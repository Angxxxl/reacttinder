"use client"

import App from "../src/App"
import { StoreProvider } from "../src/Store/store"
import "../src/styles/globales.css"

export default function Page() {
  return (
    <StoreProvider>
      <App />
    </StoreProvider>
  )
}
