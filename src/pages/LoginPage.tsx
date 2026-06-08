import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './LoginPage.css'

export default function LoginPage() {
  const navigate = useNavigate()
  const [correo, setCorreo] = useState('')
  const [pwd, setPwd]       = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    navigate('/dashboard')
  }

  return (
    <div className="login-wrap">

      {/* Panel izquierdo — branding */}
      <div className="login-left">
        <div className="login-brand">
          <div className="login-logo">D</div>
          <h1 className="login-brand-name">DILUSA</h1>
          <p className="login-brand-sub">
            Sistema de Normativas y Certificaciones
          </p>
        </div>
        <div className="login-left-footer">
          © {new Date().getFullYear()} Dilusa · Todos los derechos reservados
        </div>
      </div>

      {/* Panel derecho — formulario */}
      <div className="login-right">
        <form className="login-form" onSubmit={handleSubmit}>
          <div>
            <h2 className="login-form-title">Bienvenido</h2>
            <p className="login-form-sub">Ingresa tus credenciales para continuar</p>
          </div>

          <div className="login-group">
            <label className="login-label">Correo electrónico</label>
            <input
              className="login-input"
              type="email"
              placeholder="usuario@dilusa.com"
              value={correo}
              onChange={e => setCorreo(e.target.value)}
              autoFocus
            />
          </div>

          <div className="login-group">
            <label className="login-label">Contraseña</label>
            <input
              className="login-input"
              type="password"
              placeholder="••••••••"
              value={pwd}
              onChange={e => setPwd(e.target.value)}
            />
          </div>

          <button type="submit" className="login-btn">
            Iniciar Sesión →
          </button>
        </form>
      </div>

    </div>
  )
}
