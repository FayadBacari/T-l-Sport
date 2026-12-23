import type { FC } from 'react'
import { Link } from 'react-router-dom'

interface Props {
  message: string
}

export const ErrorMessage: FC<Props> = ({ message }) => (
  <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center justify-center gap-4 p-4 text-center">
    <p role="alert" className="text-xl">
      {message}
    </p>
    <Link to="/" className="text-blue-400 underline">
      Retour au dashboard
    </Link>
  </div>
)
