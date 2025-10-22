import { useMemo, useState } from 'react'
import { db } from '../store/db'

export default function Busqueda() {
  const [filters, setFilters] = useState({ fecha: '', municipio: '', departamento: '' })
  const [refresh] = useState(0)
  const eventos = useMemo(() => db.listEventos(), [refresh])
  const artistas = useMemo(() => db.listArtistas(), [refresh])
  const localidades = useMemo(() => db.listLocalidades(), [refresh])

  const filtered = eventos.filter(e => {
    const f = filters
    const fechaMatch = !f.fecha || (e.fechaInicio<=f.fecha && e.fechaFin>=f.fecha)
    const munMatch = !f.municipio || (e.municipio||'').toLowerCase().includes(f.municipio.toLowerCase())
    const depMatch = !f.departamento || (e.departamento||'').toLowerCase().includes(f.departamento.toLowerCase())
    return fechaMatch && munMatch && depMatch
  })

  const artistName = (id) => {
    const a = artistas.find(x => x.id === id)
    return a ? `${a.nombres} ${a.apellidos}` : `#${id}`
  }

  const locName = (id) => localidades.find(l=>l.id===id)?.nombre || `#${id}`

  return (
    <div style={{ padding: 12 }}>
      <h2>Buscar eventos</h2>
      <div style={{ display: 'flex', gap: 12, marginBottom: 12 }}>
        <div>
          <label>Fecha</label>
          <input type="date" value={filters.fecha} onChange={(e)=>setFilters({...filters, fecha:e.target.value})} />
        </div>
        <div>
          <label>Municipio</label>
          <input value={filters.municipio} onChange={(e)=>setFilters({...filters, municipio:e.target.value})} />
        </div>
        <div>
          <label>Departamento</label>
          <input value={filters.departamento} onChange={(e)=>setFilters({...filters, departamento:e.target.value})} />
        </div>
      </div>

      {filtered.map(e => (
        <div key={e.id} style={{ border: '1px solid #eee', padding: 12, marginBottom: 12 }}>
          <h3 style={{ margin: 0 }}>{e.nombre}</h3>
          <div>{e.descripcion}</div>
          <div>{e.municipio} ({e.departamento})</div>
          <div>{e.fechaInicio} {e.horaInicio} - {e.fechaFin} {e.horaFin}</div>
          <div>
            <strong>Artistas:</strong> {(e.artistas||[]).map(artistName).join(', ') || 'N/D'}
          </div>
          <div>
            <strong>Boletas:</strong>
            <ul>
              {(e.ubicaciones||[]).map(u => (
                <li key={u.localidadId}>{locName(u.localidadId)} - ${u.precio} - {u.cupos} disponibles</li>
              ))}
            </ul>
          </div>
        </div>
      ))}
      {filtered.length===0 && <div>Sin resultados</div>}
    </div>
  )
}
