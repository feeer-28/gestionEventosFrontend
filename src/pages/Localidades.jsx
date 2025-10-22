import { useMemo, useState } from 'react'
import { db } from '../store/db'

const empty = { codigo: '', nombre: '' }

export default function Localidades() {
  const [refresh, setRefresh] = useState(0)
  const [form, setForm] = useState(empty)
  const [editingId, setEditingId] = useState(null)
  const localidades = useMemo(() => db.listLocalidades(), [refresh])

  const onSubmit = (e) => {
    e.preventDefault()
    if (!form.codigo || !form.nombre) return
    if (editingId) db.updateLocalidad(editingId, form)
    else db.createLocalidad(form)
    setForm(empty)
    setEditingId(null)
    setRefresh(x=>x+1)
  }

  const onEdit = (it) => { setEditingId(it.id); setForm({ codigo: it.codigo||'', nombre: it.nombre||'' }) }
  const onDelete = (id) => { db.deleteLocalidad(id); setRefresh(x=>x+1) }

  const input = (name) => (
    <input value={form[name]} onChange={(e)=>setForm({...form,[name]:e.target.value})} style={{ width: '100%', padding: 8, marginBottom: 8 }} />
  )

  return (
    <div style={{ padding: 12 }}>
      <h2>Localidades</h2>
      <form onSubmit={onSubmit} style={{ maxWidth: 480 }}>
        <label>Código</label>
        {input('codigo')}
        <label>Nombre</label>
        {input('nombre')}
        <button type="submit" style={{ marginTop: 8 }}>{editingId ? 'Actualizar' : 'Crear'}</button>
        {editingId ? <button type="button" onClick={()=>{setEditingId(null);setForm(empty)}} style={{ marginLeft: 8 }}>Cancelar</button> : null}
      </form>

      <h3 style={{ marginTop: 24 }}>Listado</h3>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Código</th>
            <th>Nombre</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {localidades.map(l => (
            <tr key={l.id}>
              <td>{l.id}</td>
              <td>{l.codigo}</td>
              <td>{l.nombre}</td>
              <td>
                <button onClick={()=>onEdit(l)}>Editar</button>
                <button onClick={()=>onDelete(l.id)} style={{ marginLeft: 6 }}>Eliminar</button>
              </td>
            </tr>
          ))}
          {localidades.length===0 && <tr><td colSpan={4} style={{ textAlign: 'center', padding: 12 }}>Sin localidades</td></tr>}
        </tbody>
      </table>
    </div>
  )
}
