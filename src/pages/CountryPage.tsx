import type { FC } from 'react'
import { useData } from '../hooks/useData'
import { useParams } from 'react-router-dom'
import { Loading } from '../components/Loading'
import { Indicators } from '../components/Indicators'
import { MedalsLineChart } from '../components/MedalsLineChart'
import { getTotalAthletes, getTotalMedals } from '../utils/stats'

export const CountryPage: FC = () => {
  const { id } = useParams()
  const { data: countries, loading } = useData()

  if (loading) {
    return <Loading />
  }

  const country = countries.find((c) => c.id === Number(id))

  if (!country) {
    return <div>Pays introuvable</div>
  }

  const indicators = [
    {
      title: 'Participations',
      value: country.participations.length,
      valueClassName: 'text-blue-400',
    },
    {
      title: 'Total médailles',
      value: getTotalMedals(country),
      valueClassName: 'text-yellow-400',
    },
    {
      title: 'Total athlètes',
      value: getTotalAthletes(country),
      valueClassName: 'text-green-400',
    },
  ]

  return (
    <div className="min-h-screen bg-gray-900 text-white p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold mb-8">{country.name}</h1>

        <Indicators indicators={indicators} />

        <div className="bg-gray-800 p-8 rounded-lg shadow-xl">
          <div style={{ height: '400px' }}>
            <MedalsLineChart
              labels={country.participations.map((p) => p.year.toString())}
              values={country.participations.map((p) => p.medalsCount)}
            />
          </div>
        </div>

        <div className="text-sm text-gray-400">
          <p>Données des 5 dernières éditions des Jeux Olympiques</p>
        </div>
      </div>
    </div>
  )
}
