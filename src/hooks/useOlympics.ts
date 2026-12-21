import { useEffect, useState } from 'react'
import olympicsData from '../data/olympics.json'
import type { Country } from '../types'

// Seul point d'accès aux données : à remplacer par un appel à l'API REST plus tard.
export function useOlympics() {
  const [countries, setCountries] = useState<Country[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Simule le temps de réponse du back-end.
    const timer = setTimeout(() => {
      setCountries(olympicsData)
      setLoading(false)
    }, 500)

    return () => clearTimeout(timer)
  }, [])

  return { countries, loading }
}
