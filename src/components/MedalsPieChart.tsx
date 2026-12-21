import type { FC } from 'react'
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js'
import { Pie } from 'react-chartjs-2'

ChartJS.register(ArcElement, Tooltip, Legend)

interface Props {
  labels: string[]
  values: number[]
}

const colors = [
  '255, 99, 132',
  '54, 162, 235',
  '255, 206, 86',
  '75, 192, 192',
  '153, 102, 255',
]

const options = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      position: 'bottom' as const,
      labels: {
        color: 'white',
      },
    },
  },
}

export const MedalsPieChart: FC<Props> = ({ labels, values }) => {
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
