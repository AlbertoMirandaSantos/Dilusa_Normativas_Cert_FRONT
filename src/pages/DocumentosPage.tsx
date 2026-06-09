import { useState } from 'react'

interface Documento {
  id: number
  nombre: string
  dependencia: string
  departamento: string
  autores: string
  editores: string
}

const MOCK: Documento[] = []

export default function DocumentosPage() {
  const [lista]               = useState<Documento[]>(MOCK)
  const [modal, setModal]     = useState(false)
  const [confirm, setConfirm] = useState(false)
  const [editando, setEditando] = useState<Documento | null>(null)
  const [form, setForm]       = useState({
    nombre: '', dependencia: '', departamento: '', autores: '', editores: ''
  })

  const abrirNuevo = () => {
    setForm({ nombre: '', dependencia: '', departamento: '', autores: '', editores: '' })
    setEditando(null)
    setModal(true)
  }

  const abrirEditar = (d: Documento) => {
    setForm({
      nombre: d.nombre, dependencia: d.dependencia,
      departamento: d.departamento, autores: d.autores, editores: d.editores
    })
    setEditando(d)
    setModal(true)
  }

  return (
    <div>

      {/* ── Cabecera ── */}
      <div className="page-header">
        <div>
          <h2>📄 Documentos</h2>
          <p className="page-sub">Gestión de documentos del sistema</p>
        </div>
        <button className="btn btn-primary" onClick={abrirNuevo}>+ Nuevo Documento</button>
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
                <th>Dependencia</th>
                <th>Departamento</th>
                <th>Autores</th>
                <th>Editores</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {lista.length === 0 && (
                <tr><td colSpan={7} className="alerta-vacio">Sin registros</td></tr>
              )}
              {lista.map(d => (
                <tr key={d.id}>
                  <td>{d.id}</td>
                  <td>{d.nombre}</td>
                  <td>{d.dependencia}</td>
                  <td>{d.departamento}</td>
                  <td>{d.autores}</td>
                  <td>{d.editores}</td>
                  <td>
                    <div className="acciones">
                      <button className="btn btn-warning btn-sm" onClick={() => abrirEditar(d)}>✏️ Editar</button>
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
          {lista.map(d => (
            <div key={d.id} className="card-item">
              <div className="card-item-row">
                <span className="card-item-label">Nombre</span>
                <span className="card-item-value">{d.nombre}</span>
              </div>
              <div className="card-item-row">
                <span className="card-item-label">Dependencia</span>
                <span className="card-item-value">{d.dependencia}</span>
              </div>
              <div className="card-item-row">
                <span className="card-item-label">Departamento</span>
                <span className="card-item-value">{d.departamento}</span>
              </div>
              <div className="card-item-row">
                <span className="card-item-label">Autores</span>
                <span className="card-item-value">{d.autores}</span>
              </div>
              <div className="card-item-row">
                <span className="card-item-label">Editores</span>
                <span className="card-item-value">{d.editores}</span>
              </div>
              <div className="card-item-actions">
                <button className="btn btn-warning btn-sm" onClick={() => abrirEditar(d)}>✏️ Editar</button>
                <button className="btn btn-danger btn-sm"  onClick={() => setConfirm(true)}>🗑️ Eliminar</button>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* ── Modal Formulario ── */}
      {modal && (
        <div className="modal-overlay" onClick={() => setModal(false)}>
          <div className="modal modal-lg" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3>{editando ? 'Editar Documento' : 'Nuevo Documento'}</h3>
              <button className="modal-close" onClick={() => setModal(false)}>✕</button>
            </div>
            <div className="modal-body">
              <div className="form-grid">
                <div className="form-group">
                  <label>Nombre *</label>
                  <input
                    value={form.nombre}
                    onChange={e => setForm(f => ({ ...f, nombre: e.target.value }))}
                    placeholder="Nombre del documento"
                    autoFocus
                  />
                </div>
                <div className="form-group">
                  <label>Dependencia *</label>
                  <input
                    value={form.dependencia}
                    onChange={e => setForm(f => ({ ...f, dependencia: e.target.value }))}
                    placeholder="Dependencia"
                  />
                </div>
                <div className="form-group">
                  <label>Departamento *</label>
                  <input
                    value={form.departamento}
                    onChange={e => setForm(f => ({ ...f, departamento: e.target.value }))}
                    placeholder="Departamento"
                  />
                </div>
                <div className="form-group">
                  <label>Autores</label>
                  <input
                    value={form.autores}
                    onChange={e => setForm(f => ({ ...f, autores: e.target.value }))}
                    placeholder="Autores"
                  />
                </div>
                <div className="form-group">
                  <label>Editores</label>
                  <input
                    value={form.editores}
                    onChange={e => setForm(f => ({ ...f, editores: e.target.value }))}
                    placeholder="Editores"
                  />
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
              <p>¿Estás seguro de que deseas eliminar este documento? Esta acción no se puede deshacer.</p>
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
