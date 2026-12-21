import type { FC } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { CountryPage } from './pages/CountryPage'
import { Home } from './pages/Home'

export const App: FC = () => (
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/country/:id" element={<CountryPage />} />
    </Routes>
  </BrowserRouter>
)
