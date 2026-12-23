import type { FC } from 'react'
import { useData } from '../hooks/useData'
import { Link, useParams } from 'react-router-dom'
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

  if (!country || country.participations.length === 0) {
    return (
      <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center justify-center gap-4 p-4 text-center">
        <p role="alert" className="text-xl">
          {country ? 'Aucune donnée disponible pour ce pays' : 'Pays introuvable'}
        </p>
        <Link to="/" className="text-blue-400 underline">
          Retour au dashboard
        </Link>
      </div>
    )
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
    <div className="min-h-screen bg-gray-900 text-white p-4 md:p-8">
      <div className="max-w-6xl mx-auto grid grid-cols-4 gap-4 md:grid-cols-8 md:gap-6 desktop:grid-cols-12">
        <Link to="/" className="col-span-full justify-self-start text-blue-400 underline">
          ← Retour
        </Link>

        <h1 className="col-span-full text-2xl font-bold md:text-4xl">
          {country.name}
        </h1>

        <div className="col-span-full desktop:col-span-4">
          <Indicators indicators={indicators} />
        </div>

        <div className="col-span-full min-w-0 bg-gray-800 p-4 md:p-8 rounded-lg shadow-xl desktop:col-span-8">
          <div style={{ height: '400px' }}>
            <MedalsLineChart
              labels={country.participations.map((p) => p.year.toString())}
              values={country.participations.map((p) => p.medalsCount)}
            />
          </div>
        </div>

        <div className="col-span-full text-sm text-gray-400">
          <p>Données des 5 dernières éditions des Jeux Olympiques</p>
        </div>
      </div>
    </div>
  )
}
