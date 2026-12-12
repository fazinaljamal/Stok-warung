import { useEffect, useState } from 'react'

export function usePublicProducts() {
  const [items, setItems] = useState([])
  const [status, setStatus] = useState('loading')

  useEffect(() => {
    let active = true

    fetch('https://dummyjson.com/products/category/groceries?limit=4')
      .then((response) => {
        if (!response.ok) throw new Error('API tidak merespons')
        return response.json()
      })
      .then((data) => {
        if (active) {
          setItems(data.products ?? [])
          setStatus('success')
        }
      })
      .catch(() => {
        if (active) setStatus('error')
      })

    return () => {
      active = false
    }
  }, [])

  return { items, status }
}
