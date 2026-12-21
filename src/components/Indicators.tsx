import type { FC } from 'react'
import type { IndicatorData } from '../types'
import { Indicator } from './Indicator'

interface Props {
  indicators: IndicatorData[]
  centered?: boolean
}

export const Indicators: FC<Props> = ({ indicators, centered }) => (
  <div className="mb-2">
    {indicators.map((indicator) => (
      <Indicator key={indicator.title} {...indicator} centered={centered} />
    ))}
  </div>
)
