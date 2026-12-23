import type { FC } from 'react'
import { Pie } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  type ActiveElement,
  type ChartEvent,
  type ChartOptions,
} from 'chart.js'

ChartJS.register(ArcElement, Tooltip, Legend)

interface Props {
  ids: number[]
  labels: string[]
  values: number[]
  onCountryClick: (id: number) => void
}

const colors = [
  '255, 99, 132',
  '54, 162, 235',
  '255, 206, 86',
  '75, 192, 192',
  '153, 102, 255',
]

export const MedalsPieChart: FC<Props> = ({
  ids,
  labels,
  values,
  onCountryClick,
}) => {
  const options: ChartOptions<'pie'> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          color: 'white',
        },
      },
    },
    onClick: (_event: ChartEvent, elements: ActiveElement[]) => {
      if (elements.length > 0) {
        onCountryClick(ids[elements[0].index])
      }
    },
    // Curseur "main" au survol d'un segment, pour montrer qu'il est cliquable.
    onHover: (event: ChartEvent, elements: ActiveElement[]) => {
      const canvas = event.native?.target as HTMLCanvasElement
      canvas.style.cursor = elements.length > 0 ? 'pointer' : 'default'
    },
  }

  const data = {
    labels,
    datasets: [
      {
        label: 'Total des médailles',
        data: values,
        backgroundColor: colors.map((color) => `rgba(${color}, 0.6)`),
        borderColor: colors.map((color) => `rgba(${color}, 1)`),
        borderWidth: 1,
      },
    ],
  }

  return <Pie data={data} options={options} />
}
