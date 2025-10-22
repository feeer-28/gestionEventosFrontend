import { useState } from 'react'
import './App.css'
import { Routes, Route } from 'react-router-dom'
import NavBar from './components/NavBar.jsx'
import Home from './pages/Home.jsx'
import Eventos from './pages/Eventos.jsx'
import Artistas from './pages/Artistas.jsx'
import Localidades from './pages/Localidades.jsx'
import Boleteria from './pages/Boleteria.jsx'
import Busqueda from './pages/Busqueda.jsx'

function App() {
  useState(0) // keep React import used
  return (
    <>
      <NavBar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/eventos" element={<Eventos />} />
        <Route path="/artistas" element={<Artistas />} />
        <Route path="/localidades" element={<Localidades />} />
        <Route path="/boleteria" element={<Boleteria />} />
        <Route path="/busqueda" element={<Busqueda />} />
      </Routes>
    </>
  )
}

export default App
