import { useMemo, useState } from 'react'
import { db } from '../store/db'

export default function Boleteria() {
  const [refresh, setRefresh] = useState(0)
  const eventos = useMemo(() => db.listEventos(), [refresh])
  const localidades = useMemo(() => db.listLocalidades(), [refresh])
  const [eventoId, setEventoId] = useState('')

  const evento = useMemo(() => eventos.find(e => String(e.id) === String(eventoId)), [eventos, eventoId])
  const [row, setRow] = useState({ localidadId: '', precio: '', cupos: '' })

  const addRow = () => {
    if (!evento) return
    if (!row.localidadId || !row.precio || !row.cupos) return
    const exists = (evento.ubicaciones||[]).some(u => String(u.localidadId) === String(row.localidadId))
    const updated = exists
      ? (evento.ubicaciones||[]).map(u => String(u.localidadId)===String(row.localidadId)?{...u, precio: Number(row.precio), cupos: Number(row.cupos)}:u)
      : [...(evento.ubicaciones||[]), { localidadId: Number(row.localidadId), precio: Number(row.precio), cupos: Number(row.cupos) }]
    db.setUbicaciones(evento.id, updated)
    setRefresh(x=>x+1)
    setRow({ localidadId: '', precio: '', cupos: '' })
  }

  const removeRow = (localidadId) => {
    if (!evento) return
    const updated = (evento.ubicaciones||[]).filter(u => String(u.localidadId)!==String(localidadId))
    db.setUbicaciones(evento.id, updated)
    setRefresh(x=>x+1)
  }

  return (
    <div style={{ padding: 12 }}>
      <h2>Boletería por evento</h2>
      <div style={{ maxWidth: 720 }}>
        <label>Evento</label>
        <select value={eventoId} onChange={(e)=>setEventoId(e.target.value)} style={{ width: '100%', padding: 8, marginBottom: 12 }}>
          <option value="">Seleccione un evento</option>
          {eventos.map(e => <option key={e.id} value={e.id}>{e.nombre}</option>)}
        </select>

        {evento && (
          <>
            <div style={{ display: 'flex', gap: 8, marginBottom: 8 }}>
              <select value={row.localidadId} onChange={(e)=>setRow({...row, localidadId: e.target.value})} style={{ flex: 2, padding: 8 }}>
                <option value="">Localidad</option>
                {localidades.map(l => <option key={l.id} value={l.id}>{l.nombre}</option>)}
              </select>
              <input placeholder="Precio" value={row.precio} onChange={(e)=>setRow({...row, precio: e.target.value})} style={{ flex: 1, padding: 8 }} />
              <input placeholder="Cupos" value={row.cupos} onChange={(e)=>setRow({...row, cupos: e.target.value})} style={{ flex: 1, padding: 8 }} />
              <button onClick={addRow}>Agregar/Actualizar</button>
            </div>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr>
                  <th>Localidad</th>
                  <th>Precio</th>
                  <th>Cupos</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {(evento.ubicaciones||[]).map(u => (
                  <tr key={u.localidadId}>
                    <td>{localidades.find(l=>l.id===u.localidadId)?.nombre||u.localidadId}</td>
                    <td>${u.precio}</td>
                    <td>{u.cupos}</td>
                    <td><button onClick={()=>removeRow(u.localidadId)}>Eliminar</button></td>
                  </tr>
                ))}
                {(evento.ubicaciones||[]).length===0 && <tr><td colSpan={4} style={{ textAlign: 'center', padding: 12 }}>Sin localidades</td></tr>}
              </tbody>
            </table>
          </>
        )}
      </div>
    </div>
  )
}
