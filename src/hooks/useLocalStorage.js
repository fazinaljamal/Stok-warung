import { useEffect, useState } from 'react'

export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const saved = localStorage.getItem(key)
      const parsed = saved ? JSON.parse(saved) : null
      if (!parsed) return initialValue

      if (Array.isArray(parsed) && Array.isArray(initialValue)) {
        const migrationKey = `${key}-catalog-v2`
        if (!localStorage.getItem(migrationKey)) {
          const existingIds = new Set(parsed.map((item) => item.id))
          const additions = initialValue.filter((item) => !existingIds.has(item.id))
          localStorage.setItem(migrationKey, 'done')
          return additions.length > 0 ? [...parsed, ...additions] : parsed
        }
      }

      return parsed
    } catch {
      return initialValue
    }
  })

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value))
  }, [key, value])

  return [value, setValue]
}
