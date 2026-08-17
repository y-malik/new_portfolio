import { createContext, useCallback, useContext, useMemo, useState } from 'react'

const LightboxContext = createContext(null)

export function LightboxProvider({ children }) {
  const [state, setState] = useState(null) // { images: [{full, alt, protect}], index }

  const open = useCallback((images, index = 0) => {
    setState({ images, index })
  }, [])

  const close = useCallback(() => setState(null), [])

  const next = useCallback(() => {
    setState((s) => (s ? { ...s, index: (s.index + 1) % s.images.length } : s))
  }, [])

  const prev = useCallback(() => {
    setState((s) => (s ? { ...s, index: (s.index - 1 + s.images.length) % s.images.length } : s))
  }, [])

  const value = useMemo(() => ({ state, open, close, next, prev }), [state, open, close, next, prev])

  return <LightboxContext.Provider value={value}>{children}</LightboxContext.Provider>
}

export function useLightbox() {
  const ctx = useContext(LightboxContext)
  if (!ctx) throw new Error('useLightbox must be used within a LightboxProvider')
  return ctx
}
