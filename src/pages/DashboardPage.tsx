export default function DashboardPage() {
  const stats = [
    { label: 'Normativas activas',     value: '24',  sub: '+3 este mes'   },
    { label: 'Certificaciones',        value: '138', sub: '12 pendientes' },
    { label: 'Usuarios registrados',   value: '57',  sub: '5 nuevos'      },
    { label: 'Auditorías programadas', value: '8',   sub: 'Próximos 30d'  },
  ]

  const actividades = [
    { fecha: '08/06/2026', usuario: 'Ana López',    accion: 'Creó normativa ISO-9001',       estado: 'Completado'  },
    { fecha: '07/06/2026', usuario: 'Carlos Vega',  accion: 'Actualizó certificación #45',   estado: 'Completado'  },
    { fecha: '07/06/2026', usuario: 'María Torres', accion: 'Solicitó auditoría interna',    estado: 'Pendiente'   },
    { fecha: '06/06/2026', usuario: 'Juan Pérez',   accion: 'Revisó documento DL-2024-003',  estado: 'En revisión' },
    { fecha: '05/06/2026', usuario: 'Ana López',    accion: 'Publicó reporte mensual',       estado: 'Completado'  },
  ]

  const badgeClass: Record<string, string> = {
    'Completado':  'badge badge-green',
    'Pendiente':   'badge badge-orange',
    'En revisión': 'badge badge-blue',
  }

  return (
    <div>
      {/* Cabecera */}
      <div className="page-header">
        <div>
          <h2>📊 Dashboard</h2>
          <p className="page-sub">Resumen general del sistema</p>
        </div>
      </div>

      {/* Tarjetas de estadísticas */}
      <div className="stats-grid">
        {stats.map(st => (
          <div key={st.label} className="stat-card">
            <div className="stat-label">{st.label}</div>
            <div className="stat-value">{st.value}</div>
            <div className="stat-sub">{st.sub}</div>
          </div>
        ))}
      </div>

      {/* Tabla de actividad reciente */}
      <div className="card">
        <h3 className="card-title">Actividad reciente</h3>
        <div className="tabla-wrap">
          <table>
            <thead>
              <tr>
                <th>Fecha</th>
                <th>Usuario</th>
                <th>Acción</th>
                <th>Estado</th>
              </tr>
            </thead>
            <tbody>
              {actividades.map((a, i) => (
                <tr key={i}>
                  <td>{a.fecha}</td>
                  <td>{a.usuario}</td>
                  <td>{a.accion}</td>
                  <td><span className={badgeClass[a.estado]}>{a.estado}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
