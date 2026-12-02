import { useState, useEffect } from "react"

export function useDelay<T>(value: T, delay = 300): T {
  const [delayBusqueda, setDelayBusqueda] = useState<T>(value)

  useEffect(() => {
    const timer = setTimeout(() => {
      setDelayBusqueda(value)
    }, delay)

    return () => {
      clearTimeout(timer)
    }
  }, [value, delay])

  return delayBusqueda
}