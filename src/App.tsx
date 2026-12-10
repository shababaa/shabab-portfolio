import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { Field } from './variants/field/Field'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Field />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
