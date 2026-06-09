import { useState } from 'react'

interface Usuario {
  id: number
  nombre: string
  correo: string
  rol: string
  activo: boolean
}

const MOCK: Usuario[] = []

export default function UsuariosPage() {
  const [lista]               = useState<Usuario[]>(MOCK)
  const [modal, setModal]     = useState(false)
  const [confirm, setConfirm] = useState(false)
  const [editando, setEditando] = useState<Usuario | null>(null)
  const [form, setForm]       = useState({ nombre: '', correo: '', rol: 'Auditor', activo: true })

  const abrirNuevo = () => {
    setForm({ nombre: '', correo: '', rol: 'Auditor', activo: true })
    setEditando(null)
    setModal(true)
  }

  const abrirEditar = (u: Usuario) => {
    setForm({ nombre: u.nombre, correo: u.correo, rol: u.rol, activo: u.activo })
    setEditando(u)
    setModal(true)
  }

  return (
    <div>

      {/* ── Cabecera ── */}
      <div className="page-header">
        <div>
          <h2>👤 Usuarios</h2>
          <p className="page-sub">Gestión de usuarios del sistema</p>
        </div>
        <button className="btn btn-primary" onClick={abrirNuevo}>+ Nuevo Usuario</button>
      </div>

      {/* ── Tarjeta contenedor ── */}
      <div className="card">

        {/* Tabla desktop */}
        <div className="tabla-desktop tabla-wrap">
          <table>
            <thead>
              <tr>
                <th>#</th>
                <th>Nombre</th>
                <th>Correo</th>
                <th>Rol</th>
                <th>Estado</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {lista.length === 0 && (
                <tr><td colSpan={6} className="alerta-vacio">Sin registros</td></tr>
              )}
              {lista.map(u => (
                <tr key={u.id}>
                  <td>{u.id}</td>
                  <td>{u.nombre}</td>
                  <td>{u.correo}</td>
                  <td>{u.rol}</td>
                  <td>
                    <span className={`badge ${u.activo ? 'badge-green' : 'badge-red'}`}>
                      {u.activo ? 'Activo' : 'Inactivo'}
                    </span>
                  </td>
                  <td>
                    <div className="acciones">
                      <button className="btn btn-warning btn-sm" onClick={() => abrirEditar(u)}>✏️ Editar</button>
                      <button className="btn btn-danger btn-sm"  onClick={() => setConfirm(true)}>🗑️ Eliminar</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Tarjetas móvil */}
        <div className="cards-movil">
          {lista.map(u => (
            <div key={u.id} className="card-item">
              <div className="card-item-row">
                <span className="card-item-label">Nombre</span>
                <span className="card-item-value">{u.nombre}</span>
              </div>
              <div className="card-item-row">
                <span className="card-item-label">Correo</span>
                <span className="card-item-value text-sm">{u.correo}</span>
              </div>
              <div className="card-item-row">
                <span className="card-item-label">Rol</span>
                <span className="card-item-value">{u.rol}</span>
              </div>
              <div className="card-item-row">
                <span className="card-item-label">Estado</span>
                <span className={`badge ${u.activo ? 'badge-green' : 'badge-red'}`}>
                  {u.activo ? 'Activo' : 'Inactivo'}
                </span>
              </div>
              <div className="card-item-actions">
                <button className="btn btn-warning btn-sm" onClick={() => abrirEditar(u)}>✏️ Editar</button>
                <button className="btn btn-danger btn-sm"  onClick={() => setConfirm(true)}>🗑️ Eliminar</button>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* ── Modal Formulario ── */}
      {modal && (
        <div className="modal-overlay" onClick={() => setModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3>{editando ? 'Editar Usuario' : 'Nuevo Usuario'}</h3>
              <button className="modal-close" onClick={() => setModal(false)}>✕</button>
            </div>
            <div className="modal-body">
              <div className="form-grid">
                <div className="form-group">
                  <label>Nombre *</label>
                  <input
                    value={form.nombre}
                    onChange={e => setForm(f => ({ ...f, nombre: e.target.value }))}
                    placeholder="Nombre completo"
                    autoFocus
                  />
                </div>
                <div className="form-group">
                  <label>Correo *</label>
                  <input
                    type="email"
                    value={form.correo}
                    onChange={e => setForm(f => ({ ...f, correo: e.target.value }))}
                    placeholder="correo@dilusa.com"
                  />
                </div>
                <div className="form-group">
                  <label>Rol</label>
                  <select value={form.rol} onChange={e => setForm(f => ({ ...f, rol: e.target.value }))}>
                    <option>Administrador</option>
                    <option>Auditor</option>
                    <option>Supervisor</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Estado</label>
                  <select
                    value={form.activo ? 'true' : 'false'}
                    onChange={e => setForm(f => ({ ...f, activo: e.target.value === 'true' }))}
                  >
                    <option value="true">Activo</option>
                    <option value="false">Inactivo</option>
                  </select>
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={() => setModal(false)}>Cancelar</button>
              <button className="btn btn-primary"   onClick={() => setModal(false)}>💾 Guardar</button>
            </div>
          </div>
        </div>
      )}

      {/* ── Modal Confirmar Eliminar ── */}
      {confirm && (
        <div className="modal-overlay">
          <div className="modal modal-sm">
            <div className="modal-header">
              <h3>Confirmar eliminación</h3>
            </div>
            <div className="modal-body">
              <p>¿Estás seguro de que deseas eliminar este usuario? Esta acción no se puede deshacer.</p>
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={() => setConfirm(false)}>Cancelar</button>
              <button className="btn btn-danger"    onClick={() => setConfirm(false)}>🗑️ Eliminar</button>
            </div>
          </div>
        </div>
      )}

    </div>
  )
}
