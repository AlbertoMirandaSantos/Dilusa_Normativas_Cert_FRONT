import { useState } from 'react'
import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import './Layout.css'

const NAV = [
  { to: '/dashboard', icon: '📊', label: 'Dashboard' },
  { to: '/usuarios',  icon: '👤', label: 'Usuarios'  },
]

export default function Layout() {
  const [abierto, setAbierto] = useState(false)
  const navigate = useNavigate()

  const cerrar = () => setAbierto(false)
  const logout = () => { cerrar(); navigate('/') }

  return (
    <div className="layout">

      {/* ── NAVBAR ── */}
      <header className="navbar">
        <div className="nav-left">
          <button
            className={`hamburger${abierto ? ' open' : ''}`}
            onClick={() => setAbierto(v => !v)}
            aria-label="Menú"
          >
            <span className="hline" />
            <span className="hline" />
            <span className="hline" />
          </button>
          <div className="brand">
            <span className="brand-logo">D</span>
            <span className="brand-text">DILUSA</span>
          </div>
        </div>
        <div className="nav-right">
          <span className="user-badge">👤 Administrador</span>
          <button className="logout-btn" onClick={logout}>Salir</button>
        </div>
      </header>

      <div className="layout-body">

        {/* ── SIDEBAR ── */}
        <nav className={`sidebar${abierto ? ' open' : ''}`}>
          <div className="sidebar-inner">
            <p className="sec-label">Menú principal</p>
            <ul className="nav-list">
              {NAV.map(({ to, icon, label }) => (
                <li key={to}>
                  <NavLink to={to} onClick={cerrar}>
                    <span className="nav-icon">{icon}</span>
                    {label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
          <button className="sidebar-logout" onClick={logout}>
            ⬅ Cerrar sesión
          </button>
        </nav>

        {/* Overlay móvil */}
        {abierto && <div className="overlay" onClick={cerrar} />}

        {/* ── CONTENIDO PRINCIPAL ── */}
        <main className="main-content">
          <Outlet />
        </main>

      </div>
    </div>
  )
}
