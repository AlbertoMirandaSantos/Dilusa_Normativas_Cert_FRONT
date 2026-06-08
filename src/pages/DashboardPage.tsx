export default function DashboardPage() {
  const stats = [
    { label: 'Normativas activas',     value: '24',  sub: '+3 este mes',   color: '#1a1a1a' },
    { label: 'Certificaciones',        value: '138', sub: '12 pendientes', color: '#1a1a1a' },
    { label: 'Usuarios registrados',   value: '57',  sub: '5 nuevos',      color: '#1a1a1a' },
    { label: 'Auditorías programadas', value: '8',   sub: 'Próximos 30d',  color: '#1a1a1a' },
  ]

  const actividades = [
    { fecha: '08/06/2026', usuario: 'Ana López',    accion: 'Creó normativa ISO-9001',       estado: 'Completado' },
    { fecha: '07/06/2026', usuario: 'Carlos Vega',  accion: 'Actualizó certificación #45',   estado: 'Completado' },
    { fecha: '07/06/2026', usuario: 'María Torres', accion: 'Solicitó auditoría interna',    estado: 'Pendiente'  },
    { fecha: '06/06/2026', usuario: 'Juan Pérez',   accion: 'Revisó documento DL-2024-003',  estado: 'En revisión'},
    { fecha: '05/06/2026', usuario: 'Ana López',    accion: 'Publicó reporte mensual',       estado: 'Completado' },
  ]

  const badgeColor: Record<string, React.CSSProperties> = {
    'Completado':  { background: '#e8f5e9', color: '#2e7d32' },
    'Pendiente':   { background: '#fff3e0', color: '#e65100' },
    'En revisión': { background: '#e3f2fd', color: '#1565c0' },
  }

  return (
    <div>
      {/* Cabecera */}
      <div style={{ marginBottom: '1.4rem' }}>
        <h2 style={{ margin: 0, fontSize: '1.35rem', fontWeight: 700, color: '#1a1a1a' }}>
          📊 Dashboard
        </h2>
        <p style={{ margin: '.3rem 0 0', color: '#888', fontSize: '.88rem' }}>
          Resumen general del sistema
        </p>
      </div>

      {/* Tarjetas de estadísticas */}
      <div style={s.statsGrid}>
        {stats.map(st => (
          <div key={st.label} style={s.statCard}>
            <div style={s.statLabel}>{st.label}</div>
            <div style={s.statValue}>{st.value}</div>
            <div style={s.statSub}>{st.sub}</div>
          </div>
        ))}
      </div>

      {/* Tabla de actividad reciente */}
      <div style={s.card}>
        <h3 style={s.cardTitle}>Actividad reciente</h3>
        <div style={{ overflowX: 'auto' }}>
          <table style={s.table}>
            <thead>
              <tr style={s.thead}>
                <th style={s.th}>Fecha</th>
                <th style={s.th}>Usuario</th>
                <th style={s.th}>Acción</th>
                <th style={s.th}>Estado</th>
              </tr>
            </thead>
            <tbody>
              {actividades.map((a, i) => (
                <tr key={i} style={s.tr}>
                  <td style={s.td}>{a.fecha}</td>
                  <td style={s.td}>{a.usuario}</td>
                  <td style={s.td}>{a.accion}</td>
                  <td style={s.td}>
                    <span style={{ ...s.badge, ...badgeColor[a.estado] }}>
                      {a.estado}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

const s: Record<string, React.CSSProperties> = {
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))',
    gap: '1rem', marginBottom: '1.5rem',
  },
  statCard: {
    background: '#fff', borderRadius: 8,
    border: '1px solid #e0e0e0',
    padding: '1.2rem 1.4rem',
    boxShadow: '0 1px 4px rgba(0,0,0,.06)',
  },
  statLabel: { fontSize: '.78rem', color: '#888', textTransform: 'uppercase', letterSpacing: '.05em', marginBottom: '.3rem' },
  statValue: { fontSize: '2rem', fontWeight: 700, color: '#1a1a1a' },
  statSub:   { fontSize: '.78rem', color: '#aaa', marginTop: '.2rem' },

  card: {
    background: '#fff', borderRadius: 8,
    border: '1px solid #e0e0e0',
    padding: '1.4rem',
    boxShadow: '0 1px 4px rgba(0,0,0,.06)',
  },
  cardTitle: { margin: '0 0 1rem', fontSize: '1rem', fontWeight: 700, color: '#1a1a1a' },

  table: { width: '100%', borderCollapse: 'collapse', fontSize: '.9rem' },
  thead: { background: '#1a1a1a' },
  th: {
    padding: '.7rem 1rem', textAlign: 'left', color: '#fff',
    fontWeight: 600, fontSize: '.8rem', letterSpacing: '.04em',
    textTransform: 'uppercase', whiteSpace: 'nowrap',
  },
  tr: { borderBottom: '1px solid #ebebeb' },
  td: { padding: '.6rem 1rem', color: '#333', verticalAlign: 'middle' },
  badge: {
    display: 'inline-block', padding: '.18rem .6rem',
    borderRadius: 99, fontSize: '.75rem', fontWeight: 700,
  },
}
