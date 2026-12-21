import type { Country } from '../types'

export const getTotalMedals = (country: Country) =>
  country.participations.reduce((sum, p) => sum + p.medalsCount, 0)

export const getTotalAthletes = (country: Country) =>
  country.participations.reduce((sum, p) => sum + p.athleteCount, 0)

export const getTotalEditions = (countries: Country[]) =>
  new Set(countries.flatMap((c) => c.participations.map((p) => p.year))).size
