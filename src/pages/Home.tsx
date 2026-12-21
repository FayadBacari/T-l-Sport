import type { FC } from 'react'
import { Indicators } from '../components/Indicators'
import { MedalsPieChart } from '../components/MedalsPieChart'
import { useOlympics } from '../hooks/useOlympics'
import { getTotalMedals } from '../utils/stats'

const totalGamesEditions = 5

export const Home: FC = () => {
  const { countries, loading } = useOlympics()

  if (loading) {
    return <div>Chargement...</div>
  }

  const indicators = [
    {
      title: 'Pays participants',
      value: countries.length,
      valueClassName: 'text-blue-400',
    },
    {
      title: 'Éditions des JO',
      value: totalGamesEditions,
      valueClassName: 'text-green-400',
    },
  ]

  return (
    <div className="min-h-screen bg-gray-900 text-white p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold mb-8">
          Historique des Jeux Olympiques - TéléSport
        </h1>

        <div className="mb-8">
          <p className="text-lg">
            Bienvenue sur la page dédiée à l'historique des Jeux Olympiques.
            Explorez les performances des pays au fil des années.
          </p>
        </div>

        <Indicators indicators={indicators} centered />

        <div className="bg-gray-800 p-8 rounded-lg shadow-xl">
          <div style={{ height: '400px' }}>
            <MedalsPieChart
              labels={countries.map((country) => country.name)}
              values={countries.map(getTotalMedals)}
            />
          </div>
        </div>

        <div className="text-sm text-gray-400">
          <p>Cliquez sur un pays pour voir ses détails</p>
        </div>
      </div>
    </div>
  )
}
