import { useState } from 'react'
import './UsuariosPage.css'

interface Usuario {
  id: number
  nombre: string
  correo: string
  rol: string
  activo: boolean
}

const MOCK: Usuario[] = [
  { id: 1, nombre: 'Ana López',    correo: 'ana@dilusa.com',    rol: 'Administrador', activo: true  },
  { id: 2, nombre: 'Carlos Vega',  correo: 'carlos@dilusa.com', rol: 'Auditor',       activo: true  },
  { id: 3, nombre: 'María Torres', correo: 'maria@dilusa.com',  rol: 'Supervisor',    activo: true  },
  { id: 4, nombre: 'Juan Pérez',   correo: 'juan@dilusa.com',   rol: 'Auditor',       activo: false },
  { id: 5, nombre: 'Laura Díaz',   correo: 'laura@dilusa.com',  rol: 'Supervisor',    activo: true  },
]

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

  const badgeStyle = (activo: boolean): React.CSSProperties =>
    activo ? { background: '#e8f5e9', color: '#2e7d32' }
           : { background: '#fde8e8', color: '#b71c1c' }

  return (
    <div>
      {/* Cabecera */}
      <div style={s.header}>
        <div>
          <h2 style={s.title}>👤 Usuarios</h2>
          <p style={s.sub}>Gestión de usuarios del sistema</p>
        </div>
        <button style={s.btnPrimary} onClick={abrirNuevo}>+ Nuevo Usuario</button>
      </div>

      <div style={s.card}>

        {/* ── Tabla desktop ── */}
        <div className="tabla-desktop" style={{ overflowX: 'auto' }}>
          <table style={s.table}>
            <thead>
              <tr style={s.thead}>
                <th style={s.th}>#</th>
                <th style={s.th}>Nombre</th>
                <th style={s.th}>Correo</th>
                <th style={s.th}>Rol</th>
                <th style={s.th}>Estado</th>
                <th style={s.th}>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {lista.map(u => (
                <tr key={u.id} style={s.tr}>
                  <td style={s.td}>{u.id}</td>
                  <td style={s.td}>{u.nombre}</td>
                  <td style={s.td}>{u.correo}</td>
                  <td style={s.td}>{u.rol}</td>
                  <td style={s.td}>
                    <span style={{ ...s.badge, ...badgeStyle(u.activo) }}>
                      {u.activo ? 'Activo' : 'Inactivo'}
                    </span>
                  </td>
                  <td style={s.td}>
                    <div style={{ display: 'flex', gap: '.35rem' }}>
                      <button style={s.btnWarning} onClick={() => abrirEditar(u)}>✏️ Editar</button>
                      <button style={s.btnDanger}  onClick={() => setConfirm(true)}>🗑️ Eliminar</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* ── Tarjetas móvil ── */}
        <div className="cards-movil">
          {lista.map(u => (
            <div key={u.id} style={s.cardItem}>
              <div style={s.cardRow}><span style={s.cardLabel}>Nombre</span><span style={s.cardValue}>{u.nombre}</span></div>
              <div style={s.cardRow}><span style={s.cardLabel}>Correo</span><span style={{ ...s.cardValue, fontSize: '.83rem' }}>{u.correo}</span></div>
              <div style={s.cardRow}><span style={s.cardLabel}>Rol</span><span style={s.cardValue}>{u.rol}</span></div>
              <div style={s.cardRow}>
                <span style={s.cardLabel}>Estado</span>
                <span style={{ ...s.badge, ...badgeStyle(u.activo) }}>{u.activo ? 'Activo' : 'Inactivo'}</span>
              </div>
              <div style={{ display: 'flex', gap: '.5rem', marginTop: '.6rem' }}>
                <button style={{ ...s.btnWarning, flex: 1, justifyContent: 'center' as const }} onClick={() => abrirEditar(u)}>✏️ Editar</button>
                <button style={{ ...s.btnDanger,  flex: 1, justifyContent: 'center' as const }} onClick={() => setConfirm(true)}>🗑️ Eliminar</button>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* ── Modal Formulario ── */}
      {modal && (
        <div style={s.overlay} onClick={() => setModal(false)}>
          <div style={s.modal} onClick={e => e.stopPropagation()}>
            <div style={s.modalHeader}>
              <h3 style={s.modalTitle}>{editando ? 'Editar Usuario' : 'Nuevo Usuario'}</h3>
              <button style={s.modalClose} onClick={() => setModal(false)}>✕</button>
            </div>
            <div style={s.modalBody}>
              <div style={s.formGrid}>
                <div style={s.group}>
                  <label style={s.label}>Nombre *</label>
                  <input style={s.input} value={form.nombre}
                    onChange={e => setForm(f => ({ ...f, nombre: e.target.value }))}
                    placeholder="Nombre completo" autoFocus />
                </div>
                <div style={s.group}>
                  <label style={s.label}>Correo *</label>
                  <input style={s.input} type="email" value={form.correo}
                    onChange={e => setForm(f => ({ ...f, correo: e.target.value }))}
                    placeholder="correo@dilusa.com" />
                </div>
                <div style={s.group}>
                  <label style={s.label}>Rol</label>
                  <select style={s.input} value={form.rol}
                    onChange={e => setForm(f => ({ ...f, rol: e.target.value }))}>
                    <option>Administrador</option>
                    <option>Auditor</option>
                    <option>Supervisor</option>
                  </select>
                </div>
                <div style={s.group}>
                  <label style={s.label}>Estado</label>
                  <select style={s.input} value={form.activo ? 'true' : 'false'}
                    onChange={e => setForm(f => ({ ...f, activo: e.target.value === 'true' }))}>
                    <option value="true">Activo</option>
                    <option value="false">Inactivo</option>
                  </select>
                </div>
              </div>
            </div>
            <div style={s.modalFooter}>
              <button style={s.btnSecondary} onClick={() => setModal(false)}>Cancelar</button>
              <button style={s.btnPrimary}   onClick={() => setModal(false)}>💾 Guardar</button>
            </div>
          </div>
        </div>
      )}

      {/* ── Modal Confirmar Eliminar ── */}
      {confirm && (
        <div style={s.overlay}>
          <div style={{ ...s.modal, maxWidth: 380 }}>
            <div style={s.modalHeader}>
              <h3 style={s.modalTitle}>Confirmar eliminación</h3>
            </div>
            <div style={s.modalBody}>
              <p style={{ color: '#444', fontSize: '.95rem', margin: 0 }}>
                ¿Estás seguro de que deseas eliminar este usuario? Esta acción no se puede deshacer.
              </p>
            </div>
            <div style={s.modalFooter}>
              <button style={s.btnSecondary} onClick={() => setConfirm(false)}>Cancelar</button>
              <button style={s.btnDanger}    onClick={() => setConfirm(false)}>🗑️ Eliminar</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

/* ── Estilos ── */
const base: React.CSSProperties = {
  display: 'inline-flex', alignItems: 'center', gap: '.4rem',
  padding: '.42rem .85rem', border: 'none', borderRadius: 6,
  fontSize: '.82rem', fontWeight: 600, cursor: 'pointer',
}
const s: Record<string, React.CSSProperties> = {
  header:   { display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '.75rem', marginBottom: '1.25rem' },
  title:    { margin: 0, fontSize: '1.35rem', fontWeight: 700, color: '#1a1a1a' },
  sub:      { margin: '.3rem 0 0', color: '#888', fontSize: '.88rem' },

  card:     { background: '#fff', borderRadius: 8, border: '1px solid #e0e0e0', padding: '1.2rem', boxShadow: '0 1px 4px rgba(0,0,0,.06)' },
  table:    { width: '100%', borderCollapse: 'collapse', fontSize: '.9rem' },
  thead:    { background: '#1a1a1a' },
  th:       { padding: '.7rem 1rem', textAlign: 'left', color: '#fff', fontWeight: 600, fontSize: '.8rem', letterSpacing: '.04em', textTransform: 'uppercase', whiteSpace: 'nowrap' },
  tr:       { borderBottom: '1px solid #ebebeb' },
  td:       { padding: '.6rem 1rem', color: '#333', verticalAlign: 'middle' },
  badge:    { display: 'inline-block', padding: '.18rem .6rem', borderRadius: 99, fontSize: '.75rem', fontWeight: 700 },

  cardItem:  { background: '#fafafa', border: '1px solid #e0e0e0', borderRadius: 8, padding: '.9rem' },
  cardRow:   { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '.2rem 0' },
  cardLabel: { fontSize: '.75rem', color: '#999', textTransform: 'uppercase', letterSpacing: '.03em' },
  cardValue: { fontWeight: 600, color: '#1a1a1a', fontSize: '.9rem' },

  btnPrimary:   { ...base, background: '#1a1a1a', color: '#fff' },
  btnSecondary: { ...base, background: '#e0e0e0', color: '#333' },
  btnWarning:   { ...base, background: '#555',    color: '#fff' },
  btnDanger:    { ...base, background: '#111',    color: '#fff', border: '1px solid #888' },

  overlay:     { position: 'fixed', inset: 0, background: 'rgba(0,0,0,.55)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 200, padding: '1rem' },
  modal:       { background: '#fff', borderRadius: 10, boxShadow: '0 8px 32px rgba(0,0,0,.22)', width: '100%', maxWidth: 540, maxHeight: '90vh', overflowY: 'auto' },
  modalHeader: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1.1rem 1.4rem', borderBottom: '1px solid #e8e8e8', background: '#1a1a1a', borderRadius: '10px 10px 0 0' },
  modalTitle:  { margin: 0, fontSize: '1rem', color: '#fff', fontWeight: 700 },
  modalClose:  { background: 'none', border: 'none', cursor: 'pointer', color: '#aaa', fontSize: '1.3rem', lineHeight: 1 },
  modalBody:   { padding: '1.4rem' },
  modalFooter: { padding: '1rem 1.4rem', borderTop: '1px solid #ebebeb', display: 'flex', justifyContent: 'flex-end', gap: '.6rem' },
  formGrid:    { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '1rem' },
  group:       { display: 'flex', flexDirection: 'column', gap: '.3rem' },
  label:       { fontSize: '.82rem', fontWeight: 600, color: '#555', letterSpacing: '.02em' },
  input:       { padding: '.5rem .75rem', border: '1px solid #ccc', borderRadius: 6, fontSize: '.93rem', background: '#fafafa', color: '#1a1a1a', width: '100%', boxSizing: 'border-box' },
}
