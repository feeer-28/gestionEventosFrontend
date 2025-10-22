import { useMemo, useState } from 'react'
import { db } from '../store/db'

const empty = { codigo: '', nombres: '', apellidos: '', genero: '', ciudad: '' }

export default function Artistas() {
  const [refresh, setRefresh] = useState(0)
  const [form, setForm] = useState(empty)
  const [editingId, setEditingId] = useState(null)
  const artistas = useMemo(() => db.listArtistas(), [refresh])

  const onSubmit = (e) => {
    e.preventDefault()
    if (!form.codigo || !form.nombres) return
    if (editingId) db.updateArtista(editingId, form)
    else db.createArtista(form)
    setForm(empty)
    setEditingId(null)
    setRefresh(x=>x+1)
  }

  const onEdit = (it) => { setEditingId(it.id); setForm({ codigo: it.codigo||'', nombres: it.nombres||'', apellidos: it.apellidos||'', genero: it.genero||'', ciudad: it.ciudad||'' }) }
  const onDelete = (id) => { db.deleteArtista(id); setRefresh(x=>x+1) }

  const input = (name) => (
    <input value={form[name]} onChange={(e)=>setForm({...form,[name]:e.target.value})} style={{ width: '100%', padding: 8, marginBottom: 8 }} />
  )

  return (
    <div style={{ padding: 12 }}>
      <h2>Artistas</h2>
      <form onSubmit={onSubmit} style={{ maxWidth: 640 }}>
        <label>Código</label>
        {input('codigo')}
        <label>Nombres</label>
        {input('nombres')}
        <label>Apellidos</label>
        {input('apellidos')}
        <div style={{ display: 'flex', gap: 12 }}>
          <div style={{ flex: 1 }}>
            <label>Género musical</label>
            {input('genero')}
          </div>
          <div style={{ flex: 1 }}>
            <label>Ciudad natal</label>
            {input('ciudad')}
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
            <th>Código</th>
            <th>Nombre</th>
            <th>Género</th>
            <th>Ciudad</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {artistas.map(a => (
            <tr key={a.id}>
              <td>{a.id}</td>
              <td>{a.codigo}</td>
              <td>{a.nombres} {a.apellidos}</td>
              <td>{a.genero}</td>
              <td>{a.ciudad}</td>
              <td>
                <button onClick={()=>onEdit(a)}>Editar</button>
                <button onClick={()=>onDelete(a.id)} style={{ marginLeft: 6 }}>Eliminar</button>
              </td>
            </tr>
          ))}
          {artistas.length===0 && <tr><td colSpan={6} style={{ textAlign: 'center', padding: 12 }}>Sin artistas</td></tr>}
        </tbody>
      </table>
    </div>
  )
}
