"use client"

import { createContext, useContext, useReducer, useEffect } from "react"
import { getFromStorage, saveToStorage } from "./storage"
import componentsData from "../data/components.json"
import perfilesData from "../data/perfiles.json"

function interleavePerfiles(list) {
  const personas = list.filter(p => p.tipoPerfil === 'persona')
  const memorias = list.filter(p => p.tipoPerfil === 'memoria')
  // Opcional: shuffle liviano para evitar siempre el mismo orden interno
  const shuffle = (arr) => arr.map(v => [Math.random(), v]).sort((a,b)=>a[0]-b[0]).map(v=>v[1])
  const a = shuffle(personas)
  const b = shuffle(memorias)
  const maxLen = Math.max(a.length, b.length)
  const result = []
  for (let i=0;i<maxLen;i++) {
    if (i < a.length) result.push(a[i])
    if (i < b.length) result.push(b[i])
  }
  return result
}

const StoreContext = createContext()

// Mezclamos las 10 personas y 10 memorias arquetipo como cola inicial solicitada
const initialState = {
  colaSwipe: interleavePerfiles(perfilesData),
  likes: [],
  superLikes: [],
  nopes: [],
  favoritos: [],
  comparacion: [],
  historial: [],
  matches: [], // solo se generan para memorias
  preferencias: {
    tiposInteres: [],
  },
}

function storeReducer(state, action) {
  switch (action.type) {
    case "HYDRATE": {
      const validIds = new Set(perfilesData.map(p => p.id))
      const incoming = action.payload?.colaSwipe || []
      const filtered = incoming.filter(i => validIds.has(i.id))
      const finalCola = filtered.length ? filtered : interleavePerfiles(perfilesData)
      return {
        ...state,
        ...action.payload,
        colaSwipe: finalCola,
        matches: (action.payload?.matches || []).filter(m => validIds.has(m.id)),
        likes: (action.payload?.likes || []).filter(m => validIds.has(m.id)),
        superLikes: (action.payload?.superLikes || []).filter(m => validIds.has(m.id)),
        nopes: (action.payload?.nopes || []).filter(m => validIds.has(m.id)),
        historial: (action.payload?.historial || []).filter(h => !h.item || validIds.has(h.item.id)),
      }
    }
    case "REORDER_INTERLEAVED": {
      return {
        ...state,
        colaSwipe: interleavePerfiles(perfilesData)
      }
    }

    case "LIKE": {
      const item = state.colaSwipe[0]
      if (!item) return state
      const isMemoria = item.tipoPerfil === "memoria" || (item.tipoPerfil !== "persona")
      return {
        ...state,
        colaSwipe: state.colaSwipe.slice(1),
        likes: [...state.likes, item],
        matches: isMemoria ? [...state.matches, item] : state.matches,
        historial: [{ action: isMemoria ? "match" : "like", item }, ...state.historial],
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
      const isMemoria = item.tipoPerfil === "memoria" || (item.tipoPerfil !== "persona")
      return {
        ...state,
        colaSwipe: state.colaSwipe.slice(1),
        superLikes: [...state.superLikes, item],
        favoritos: [...state.favoritos, item],
        matches: isMemoria ? [...state.matches, item] : state.matches,
        historial: [{ action: isMemoria ? "match" : "super", item }, ...state.historial],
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
      } else if (lastAction.action === "match") {
        // un match se originó de un like o super sobre memoria
        newState.likes = state.likes.filter((i) => i.id !== lastAction.item.id)
        newState.superLikes = state.superLikes.filter((i) => i.id !== lastAction.item.id)
        newState.favoritos = state.favoritos.filter((i) => i.id !== lastAction.item.id)
        newState.matches = state.matches.filter((i) => i.id !== lastAction.item.id)
      }

      // Si era match también estaba en matches
      if (lastAction.action === "match") {
        newState.matches = state.matches.filter((i) => i.id !== lastAction.item.id)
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

    case "CLEAR_MATCHES":
      return {
        ...state,
        matches: [],
        historial: state.historial.filter(h => h.action !== 'match'),
      }

    case "RESET":
      return { ...initialState }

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
    clearMatches: () => dispatch({ type: "CLEAR_MATCHES" }),
    reorderInterleaved: () => dispatch({ type: "REORDER_INTERLEAVED" }),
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
