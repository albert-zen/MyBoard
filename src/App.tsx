import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { HomePage, BoardPage } from '@/pages'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/board/:id" element={<BoardPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
