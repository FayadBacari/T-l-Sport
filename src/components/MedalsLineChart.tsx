import type { FC } from 'react'
import {
  Chart as ChartJS,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  LineElement,
  PointElement,
} from 'chart.js'
import { Line } from 'react-chartjs-2'

ChartJS.register(
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  LineElement,
  PointElement,
)

interface Props {
  labels: string[]
  values: number[]
}

const axis = {
  ticks: {
    color: 'white',
  },
  grid: {
    color: 'rgba(255, 255, 255, 0.1)',
  },
}

const options = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      position: 'top' as const,
      labels: {
        color: 'white',
      },
    },
  },
  scales: {
    x: axis,
    y: axis,
  },
}

export const MedalsLineChart: FC<Props> = ({ labels, values }) => {
  const data = {
    labels,
    datasets: [
      {
        label: 'Nombre de médailles',
        data: values,
        borderColor: 'rgb(75, 192, 192)',
        backgroundColor: 'rgba(75, 192, 192, 0.2)',
        tension: 0.3,
      },
    ],
  }

  return <Line data={data} options={options} />
}
