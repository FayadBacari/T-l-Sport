import type { FC } from 'react'
import { useNavigate } from 'react-router-dom'
import { Indicators } from '../components/Indicators'
import { Loading } from '../components/Loading'
import { MedalsPieChart } from '../components/MedalsPieChart'
import { useData } from '../hooks/useData'
import { getTotalEditions, getTotalMedals } from '../utils/stats'

export const Home: FC = () => {
  const { data: countries, loading } = useData()
  const navigate = useNavigate()

  if (loading) {
    return <Loading />
  }

  const indicators = [
    {
      title: 'Pays participants',
      value: countries.length,
      valueClassName: 'text-blue-400',
    },
    {
      title: 'Éditions des JO',
      value: getTotalEditions(countries),
      valueClassName: 'text-green-400',
    },
  ]

  return (
    <div className="min-h-screen bg-gray-900 text-white p-4 md:p-8">
      <div className="max-w-6xl mx-auto grid grid-cols-4 gap-4 md:grid-cols-8 md:gap-6 desktop:grid-cols-12">
        <h1 className="col-span-full text-2xl font-bold md:text-4xl">
          Historique des Jeux Olympiques - TéléSport
        </h1>

        <div className="col-span-full">
          <p className="text-lg">
            Bienvenue sur la page dédiée à l'historique des Jeux Olympiques.
            Explorez les performances des pays au fil des années.
          </p>
        </div>

        <div className="col-span-full desktop:col-span-4">
          <Indicators indicators={indicators} centered />
        </div>

        <div className="col-span-full min-w-0 bg-gray-800 p-4 md:p-8 rounded-lg shadow-xl desktop:col-span-8">
          <div style={{ height: '400px' }}>
            <MedalsPieChart
              ids={countries.map((country) => country.id)}
              labels={countries.map((country) => country.name)}
              values={countries.map(getTotalMedals)}
              onCountryClick={(id) => navigate(`/country/${id}`)}
            />
          </div>
        </div>

        <div className="col-span-full text-sm text-gray-400">
          <p>Cliquez sur un pays pour voir ses détails</p>
        </div>
      </div>
    </div>
  )
}
