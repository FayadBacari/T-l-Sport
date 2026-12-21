import type { FC } from 'react'
import type { IndicatorData } from '../types'

interface Props {
  indicators: IndicatorData[]
  centered?: boolean
}

export const Indicators: FC<Props> = ({ indicators, centered = false }) => (
  <div className="mb-2">
    {indicators.map(({ title, value, valueClassName }) => (
      <div
        key={title}
        className={`bg-gray-800 p-6 rounded-lg shadow-lg mb-2 last:mb-0 ${centered ? 'text-center' : ''}`}
      >
        <h3 className="text-xl font-semibold mb-2">{title}</h3>
        <p className={`text-4xl font-bold ${valueClassName}`}>{value}</p>
      </div>
    ))}
  </div>
)
