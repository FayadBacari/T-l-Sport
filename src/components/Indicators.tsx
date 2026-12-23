import type { FC } from 'react'
import type { IndicatorData } from '../types'

interface Props {
  indicators: IndicatorData[]
  centered?: boolean
}

export const Indicators: FC<Props> = ({ indicators, centered = false }) => (
  <div className="flex flex-col gap-4 md:flex-row desktop:flex-col">
    {indicators.map(({ title, value, valueClassName }) => (
      <div
        key={title}
        className={`bg-gray-800 p-6 rounded-lg shadow-lg md:flex-1 desktop:flex-none ${centered ? 'text-center' : ''}`}
      >
        <h3 className="text-xl font-semibold mb-2">{title}</h3>
        <p className={`text-4xl font-bold ${valueClassName}`}>{value}</p>
      </div>
    ))}
  </div>
)
