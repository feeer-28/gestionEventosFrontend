// Simple localStorage-backed store for Events, Artists, Localidades, and Ticketing
// Entities:
// - Evento: { id, nombre, descripcion, municipio, departamento, fechaInicio, horaInicio, fechaFin, horaFin, artistas: [artistId], ubicaciones: [{ localidadId, precio, cupos }] }
// - Localidad: { id, codigo, nombre }
// - Artista: { id, codigo, nombres, apellidos, genero, ciudad }

const KEY = 'eventos_app_store_v1';

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return { seq: 1, eventos: [], localidades: [], artistas: [] };
    return JSON.parse(raw);
  } catch {
    return { seq: 1, eventos: [], localidades: [], artistas: [] };
  }
}

function save(state) {
  localStorage.setItem(KEY, JSON.stringify(state));
}

function nextId(state) {
  const id = state.seq;
  state.seq += 1;
  return id;
}

export const db = {
  getAll() {
    return load();
  },

  // Eventos
  listEventos() {
    return load().eventos;
  },
  getEvento(id) {
    return load().eventos.find(e => e.id === id);
  },
  createEvento(data) {
    const st = load();
    const entity = { id: nextId(st), artistas: [], ubicaciones: [], ...data };
    st.eventos.push(entity);
    save(st);
    return entity;
  },
  updateEvento(id, patch) {
    const st = load();
    const idx = st.eventos.findIndex(e => e.id === id);
    if (idx === -1) return null;
    st.eventos[idx] = { ...st.eventos[idx], ...patch };
    save(st);
    return st.eventos[idx];
  },
  deleteEvento(id) {
    const st = load();
    st.eventos = st.eventos.filter(e => e.id !== id);
    save(st);
  },

  // Localidades
  listLocalidades() {
    return load().localidades;
  },
  createLocalidad(data) {
    const st = load();
    const entity = { id: nextId(st), ...data };
    st.localidades.push(entity);
    save(st);
    return entity;
  },
  updateLocalidad(id, patch) {
    const st = load();
    const idx = st.localidades.findIndex(l => l.id === id);
    if (idx === -1) return null;
    st.localidades[idx] = { ...st.localidades[idx], ...patch };
    save(st);
    return st.localidades[idx];
  },
  deleteLocalidad(id) {
    const st = load();
    st.localidades = st.localidades.filter(l => l.id !== id);
    // Remove from ubicaciones in eventos
    st.eventos = st.eventos.map(ev => ({
      ...ev,
      ubicaciones: ev.ubicaciones.filter(u => u.localidadId !== id),
    }));
    save(st);
  },

  // Artistas
  listArtistas() {
    return load().artistas;
  },
  createArtista(data) {
    const st = load();
    const entity = { id: nextId(st), ...data };
    st.artistas.push(entity);
    save(st);
    return entity;
  },
  updateArtista(id, patch) {
    const st = load();
    const idx = st.artistas.findIndex(a => a.id === id);
    if (idx === -1) return null;
    st.artistas[idx] = { ...st.artistas[idx], ...patch };
    save(st);
    return st.artistas[idx];
  },
  deleteArtista(id) {
    const st = load();
    st.artistas = st.artistas.filter(a => a.id !== id);
    // Remove artist references from eventos
    st.eventos = st.eventos.map(ev => ({
      ...ev,
      artistas: ev.artistas.filter(aid => aid !== id),
    }));
    save(st);
  },

  // Boletería (ubicaciones por evento)
  setUbicaciones(eventoId, ubicaciones) {
    const st = load();
    const idx = st.eventos.findIndex(e => e.id === eventoId);
    if (idx === -1) return null;
    st.eventos[idx].ubicaciones = ubicaciones;
    save(st);
    return st.eventos[idx];
  },
};
