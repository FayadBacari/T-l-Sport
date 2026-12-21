import type { FC } from 'react'

export const Loading: FC = () => (
  <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center">
    <p className="text-xl animate-pulse">Chargement...</p>
  </div>
)
