"use client"

import { createContext, useContext, useReducer, useEffect } from "react"
import { getFromStorage, saveToStorage } from "./storage"
import componentsData from "../data/components.json"

const StoreContext = createContext()

const initialState = {
  colaSwipe: [...componentsData],
  likes: [],
  superLikes: [],
  nopes: [],
  favoritos: [],
  comparacion: [],
  historial: [],
  preferencias: {
    tiposInteres: [],
  },
}

function storeReducer(state, action) {
  switch (action.type) {
    case "HYDRATE":
      return { ...state, ...action.payload }

    case "LIKE": {
      const item = state.colaSwipe[0]
      if (!item) return state
      return {
        ...state,
        colaSwipe: state.colaSwipe.slice(1),
        likes: [...state.likes, item],
        historial: [{ action: "like", item }, ...state.historial],
      }
    }

    case "NOPE": {
      const item = state.colaSwipe[0]
      if (!item) return state
      return {
        ...state,
        colaSwipe: state.colaSwipe.slice(1),
        nopes: [...state.nopes, item],
        historial: [{ action: "nope", item }, ...state.historial],
      }
    }

    case "SUPER_LIKE": {
      const item = state.colaSwipe[0]
      if (!item) return state
      return {
        ...state,
        colaSwipe: state.colaSwipe.slice(1),
        superLikes: [...state.superLikes, item],
        favoritos: [...state.favoritos, item],
        historial: [{ action: "super", item }, ...state.historial],
      }
    }

    case "REWIND": {
      const lastAction = state.historial[0]
      if (!lastAction) return state

      const newState = {
        ...state,
        colaSwipe: [lastAction.item, ...state.colaSwipe],
        historial: state.historial.slice(1),
      }

      if (lastAction.action === "like") {
        newState.likes = state.likes.filter((i) => i.id !== lastAction.item.id)
      } else if (lastAction.action === "nope") {
        newState.nopes = state.nopes.filter((i) => i.id !== lastAction.item.id)
      } else if (lastAction.action === "super") {
        newState.superLikes = state.superLikes.filter((i) => i.id !== lastAction.item.id)
        newState.favoritos = state.favoritos.filter((i) => i.id !== lastAction.item.id)
      }

      return newState
    }

    case "TOGGLE_FAVORITO": {
      const exists = state.favoritos.find((f) => f.id === action.payload)
      if (exists) {
        return {
          ...state,
          favoritos: state.favoritos.filter((f) => f.id !== action.payload),
        }
      } else {
        const item = componentsData.find((c) => c.id === action.payload)
        return {
          ...state,
          favoritos: [...state.favoritos, item],
        }
      }
    }

    case "SET_COMPARACION":
      return {
        ...state,
        comparacion: action.payload,
      }

    case "SET_PREFERENCIAS":
      return {
        ...state,
        preferencias: action.payload,
      }

    case "RESET":
      return {
        ...initialState,
        colaSwipe: [...componentsData],
      }

    default:
      return state
  }
}

export function StoreProvider({ children }) {
  const [state, dispatch] = useReducer(storeReducer, initialState)

  useEffect(() => {
    const saved = getFromStorage("hardwareMatchState")
    if (saved) {
      dispatch({ type: "HYDRATE", payload: saved })
    }
  }, [])

  useEffect(() => {
    saveToStorage("hardwareMatchState", state)
  }, [state])

  const actions = {
    like: () => dispatch({ type: "LIKE" }),
    nope: () => dispatch({ type: "NOPE" }),
    superLike: () => dispatch({ type: "SUPER_LIKE" }),
    rewind: () => dispatch({ type: "REWIND" }),
    toggleFavorito: (id) => dispatch({ type: "TOGGLE_FAVORITO", payload: id }),
    setComparacion: (ids) => dispatch({ type: "SET_COMPARACION", payload: ids }),
    setPreferencias: (prefs) => dispatch({ type: "SET_PREFERENCIAS", payload: prefs }),
    reset: () => dispatch({ type: "RESET" }),
  }

  return <StoreContext.Provider value={{ state, actions }}>{children}</StoreContext.Provider>
}

export function useStore() {
  const context = useContext(StoreContext)
  if (!context) {
    throw new Error("useStore debe usarse dentro de StoreProvider")
  }
  return context
}
