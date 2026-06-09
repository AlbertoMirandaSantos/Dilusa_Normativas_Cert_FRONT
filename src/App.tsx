import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import LoginPage     from './pages/LoginPage'
import Layout        from './components/Layout'
import DashboardPage from './pages/DashboardPage'
import UsuariosPage  from './pages/UsuariosPage'
import DocumentosPage  from './pages/DocumentosPage'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Página inicial → Login */}
        <Route path="/" element={<LoginPage />} />

        {/* Rutas protegidas dentro del Layout */}
        <Route element={<Layout />}>
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/usuarios"  element={<UsuariosPage />} />
           <Route path="/documentos"  element={<DocumentosPage />} />
        </Route>

        {/* Cualquier ruta desconocida → Login */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
