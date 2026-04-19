import { useEffect, useMemo, useState } from 'react'

export function useLocalStorage<T>(key: string, initialValue: T) {
  const initial = useMemo(() => {
    try {
      const raw = localStorage.getItem(key)
      if (!raw) return initialValue
      return JSON.parse(raw) as T
    } catch {
      return initialValue
    }
  }, [initialValue, key])

  const [value, setValue] = useState<T>(initial)

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // ignore write failures (private mode / quota)
    }
  }, [key, value])

  return [value, setValue] as const
}

