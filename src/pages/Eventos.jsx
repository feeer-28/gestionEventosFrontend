import { useMemo, useState } from 'react'
import { db } from '../store/db'

const empty = { nombre: '', descripcion: '', municipio: '', departamento: '', fechaInicio: '', horaInicio: '', fechaFin: '', horaFin: '' }

export default function Eventos() {
  const [refresh, setRefresh] = useState(0)
  const [form, setForm] = useState(empty)
  const [editingId, setEditingId] = useState(null)
  const eventos = useMemo(() => db.listEventos(), [refresh])
  const artistas = useMemo(() => db.listArtistas(), [refresh])
  const [selArtistas, setSelArtistas] = useState([])

  const onSubmit = (e) => {
    e.preventDefault()
    if (!form.nombre || !form.fechaInicio || !form.horaInicio || !form.fechaFin || !form.horaFin) return
    const payload = { ...form, artistas: selArtistas.map(Number) }
    if (editingId) db.updateEvento(editingId, payload)
    else db.createEvento(payload)
    setForm(empty)
    setEditingId(null)
    setSelArtistas([])
    setRefresh(x => x + 1)
  }
  const onEdit = (ev) => {
    setEditingId(ev.id)
    setForm({
      nombre: ev.nombre || '',
      descripcion: ev.descripcion || '',
      municipio: ev.municipio || '',
      departamento: ev.departamento || '',
      fechaInicio: ev.fechaInicio || '',
      horaInicio: ev.horaInicio || '',
      fechaFin: ev.fechaFin || '',
      horaFin: ev.horaFin || '',
    })
    setSelArtistas(ev.artistas || [])
  }
  const onDelete = (id) => {
    db.deleteEvento(id)
    setRefresh(x => x + 1)
  }

  const input = (name, type = 'text') => (
    <input type={type} value={form[name]} onChange={(e)=>setForm({...form,[name]:e.target.value})} style={{ width: '100%', padding: 8, marginBottom: 8 }} />
  )

  return (
    <div style={{ padding: 12 }}>
      <h2>Eventos</h2>
      <form onSubmit={onSubmit} style={{ maxWidth: 640 }}>
        <label>Nombre</label>
        {input('nombre')}
        <label>Descripción</label>
        {input('descripcion')}
        <div style={{ display: 'flex', gap: 12 }}>
          <div style={{ flex: 1 }}>
            <label>Municipio</label>
            {input('municipio')}
          </div>
          <div style={{ flex: 1 }}>
            <label>Departamento</label>
            {input('departamento')}
          </div>
        </div>
        <div style={{ display: 'flex', gap: 12 }}>
          <div style={{ flex: 1 }}>
            <label>Fecha Inicio</label>
            {input('fechaInicio','date')}
          </div>
          <div style={{ flex: 1 }}>
            <label>Hora Inicio</label>
            {input('horaInicio','time')}
          </div>
        </div>
        <div style={{ display: 'flex', gap: 12 }}>
          <div style={{ flex: 1 }}>
            <label>Fecha Fin</label>
            {input('fechaFin','date')}
          </div>
          <div style={{ flex: 1 }}>
            <label>Hora Fin</label>
            {input('horaFin','time')}
          </div>
        </div>
        <div style={{ marginTop: 8 }}>
          <label>Artistas</label>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0,1fr))', gap: 6 }}>
            {artistas.map(a => (
              <label key={a.id} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <input
                  type="checkbox"
                  checked={selArtistas.includes(a.id)}
                  onChange={(e)=>{
                    if (e.target.checked) setSelArtistas(prev => [...prev, a.id])
                    else setSelArtistas(prev => prev.filter(id => id !== a.id))
                  }}
                />
                {a.nombres} {a.apellidos}
              </label>
            ))}
            {artistas.length===0 && <span style={{ color: '#666' }}>No hay artistas, agregue en la sección "Artistas"</span>}
          </div>
        </div>
        <button type="submit" style={{ marginTop: 8 }}>{editingId ? 'Actualizar' : 'Crear'}</button>
        {editingId ? <button type="button" onClick={()=>{setEditingId(null);setForm(empty)}} style={{ marginLeft: 8 }}>Cancelar</button> : null}
      </form>

      <h3 style={{ marginTop: 24 }}>Listado</h3>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Fechas</th>
            <th>Ubicación</th>
            <th>Artistas</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {eventos.map(ev => (
            <tr key={ev.id}>
              <td>{ev.id}</td>
              <td>{ev.nombre}</td>
              <td>{ev.fechaInicio} {ev.horaInicio} - {ev.fechaFin} {ev.horaFin}</td>
              <td>{ev.municipio} ({ev.departamento})</td>
              <td>{(ev.artistas||[]).length}</td>
              <td>
                <button onClick={()=>onEdit(ev)}>Editar</button>
                <button onClick={()=>onDelete(ev.id)} style={{ marginLeft: 6 }}>Eliminar</button>
              </td>
            </tr>
          ))}
          {eventos.length===0 && <tr><td colSpan={6} style={{ textAlign: 'center', padding: 12 }}>Sin eventos</td></tr>}
        </tbody>
      </table>
    </div>
  )
}
