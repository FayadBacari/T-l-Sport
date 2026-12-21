import type { Country } from '../types'
import { useEffect, useState } from 'react'
import olympicsData from '../data/olympics.json'

// Seul point d'accès aux données : à remplacer par un appel à l'API REST plus tard.
export function useData() {
  const [data, setData] = useState<Country[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Simule le temps de réponse du back-end.
    const timer = setTimeout(() => {
      setData(olympicsData)
      setLoading(false)
    }, 500)

    return () => clearTimeout(timer)
  }, [])

  return { data, loading }
}
