import { NavLink } from 'react-router-dom'

export default function NavBar() {
  const linkStyle = ({ isActive }) => ({
    marginRight: 12,
    textDecoration: 'none',
    color: isActive ? '#0d6efd' : '#222',
    fontWeight: isActive ? 700 : 500,
  })
  return (
    <nav style={{ padding: 12, borderBottom: '1px solid #eee', marginBottom: 16 }}>
      <NavLink to="/" style={linkStyle}>Inicio</NavLink>
      <NavLink to="/eventos" style={linkStyle}>Eventos</NavLink>
      <NavLink to="/artistas" style={linkStyle}>Artistas</NavLink>
      <NavLink to="/localidades" style={linkStyle}>Localidades</NavLink>
      <NavLink to="/boleteria" style={linkStyle}>Boletería</NavLink>
      <NavLink to="/busqueda" style={linkStyle}>Buscar</NavLink>
    </nav>
  )
}
