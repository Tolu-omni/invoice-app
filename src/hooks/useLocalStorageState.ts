import { useEffect, useState } from 'react'

type InitialValue<T> = T | (() => T)

export function useLocalStorageState<T>(key: string, initialValue: InitialValue<T>) {
  const [state, setState] = useState<T>(() => {
    try {
      const raw = localStorage.getItem(key)
      if (raw) return JSON.parse(raw) as T

      return typeof initialValue === 'function'
        ? (initialValue as () => T)()
        : initialValue
    } catch {
      return typeof initialValue === 'function'
        ? (initialValue as () => T)()
        : initialValue
    }
  })

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(state))
  }, [key, state])

  return [state, setState] as const
}