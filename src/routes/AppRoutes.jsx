import { Routes, Route } from 'react-router-dom'
import Home from '../pages/Home'
import Json from '../pages/Json'

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/json" element={<Json />} />
    </Routes>
  )
}
