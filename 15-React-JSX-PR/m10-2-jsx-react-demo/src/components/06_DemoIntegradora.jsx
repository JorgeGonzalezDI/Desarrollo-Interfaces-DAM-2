import { useEffect, useState } from 'react';
import ResumenKPIs from './ResumenKPIs.jsx';

// ============================================================================
// [CLAVE EXPOSICIÓN 6] DEMO INTEGRADORA DE TODAS LAS CARACTERÍSTICAS DE JSX
// ----------------------------------------------------------------------------
// Este componente reúne en un caso real de aula:
// - Fragmentos (<>...</>) y atributos camelCase (className, onClick, onChange)
// - Expresiones JS { } y estilos en línea dinámicos style={{ }}
// - Renderizado condicional (ternario + && booleano seguro)
// - Listas con .map() y key única estable
// - Comunicación mediante props y composición de componentes
// ============================================================================

// Clave de localStorage (Ticket 10)
const CLAVE_STORAGE = 'expedientes-dam2';

// Datos iniciales (se recuperan con "Restablecer datos iniciales")
const EXPEDIENTES = [
  { id: 101, nombre: 'Lucía Serrano', nota: 8.7, modulos: ['DI', 'PSP', 'AD'] },
  { id: 102, nombre: 'Marcos Vega', nota: 4.3, modulos: ['DI', 'SGE'] },
  { id: 103, nombre: 'Sofía Navarro', nota: 9.5, modulos: ['DI', 'PSP', 'AD', 'PMDM'] }
];

function TarjetaExpediente({ alumno, seleccionado, onSeleccionar }) {
  const aprobado = alumno.nota >= 5;

  return (
    <article
      className="box"
      style={{
        borderColor: seleccionado ? '#38bdf8' : '#334155',
        borderWidth: seleccionado ? '2px' : '1px'
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h3 style={{ margin: 0 }}>{alumno.nombre}</h3>
        <span className={`badge ${aprobado ? 'badge-ok' : 'badge-fail'}`}>
          {aprobado ? `Aprobado (${alumno.nota})` : `Pendiente (${alumno.nota})`}
        </span>
      </div>

      {alumno.modulos.length > 0 && (
        <div className="btn-row" style={{ marginTop: '0.6rem' }}>
          {alumno.modulos.map((mod) => (
            <span key={`${alumno.id}-${mod}`} className="code-inline">
              {mod}
            </span>
          ))}
        </div>
      )}

      <div className="btn-row">
        <button type="button" className="btn" onClick={() => onSeleccionar(alumno)}>
          {seleccionado ? 'Expediente seleccionado' : 'Seleccionar expediente'}
        </button>
      </div>
    </article>
  );
}

// Ticket 10: lee los expedientes guardados; si no hay (o están corruptos), usa los iniciales
function cargarExpedientes() {
  try {
    const guardados = localStorage.getItem(CLAVE_STORAGE);
    return guardados ? JSON.parse(guardados) : EXPEDIENTES;
  } catch {
    return EXPEDIENTES;
  }
}

const ORDENES = {
  'nota-desc': (a, b) => b.nota - a.nota,
  'nota-asc': (a, b) => a.nota - b.nota,
  nombre: (a, b) => a.nombre.localeCompare(b.nombre, 'es')
};

export default function DemoIntegradora() {
  // Ticket 08: el array constante pasa a ser estado (inicialización perezosa desde localStorage)
  const [expedientes, setExpedientes] = useState(cargarExpedientes);
  const [soloAprobados, setSoloAprobados] = useState(false);
  const [seleccionado, setSeleccionado] = useState(null);
  // Ticket 07: buscador y ordenación
  const [busqueda, setBusqueda] = useState('');
  const [orden, setOrden] = useState('nota-desc');
  // Ticket 08: formulario controlado
  const [form, setForm] = useState({ nombre: '', nota: '', modulos: '' });
  const [errorForm, setErrorForm] = useState('');

  // Ticket 10: guarda automáticamente cada vez que cambia la lista
  useEffect(() => {
    localStorage.setItem(CLAVE_STORAGE, JSON.stringify(expedientes));
  }, [expedientes]);

  const termino = busqueda.trim().toLowerCase();
  const listaFiltrada = expedientes
    .filter((a) => !soloAprobados || a.nota >= 5)
    .filter((a) => a.nombre.toLowerCase().includes(termino))
    .sort(ORDENES[orden]);

  const cambiarCampo = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const darDeAlta = (e) => {
    e.preventDefault();
    const nombre = form.nombre.trim();
    const nota = Number(form.nota);
    if (!nombre) {
      setErrorForm('El nombre completo es obligatorio.');
      return;
    }
    if (form.nota === '' || Number.isNaN(nota) || nota < 0 || nota > 10) {
      setErrorForm('La nota debe ser un número entre 0 y 10.');
      return;
    }
    const nuevo = {
      id: Date.now(), // id único
      nombre,
      nota,
      modulos: form.modulos
        .split(',')
        .map((m) => m.trim().toUpperCase())
        .filter(Boolean)
    };
    setExpedientes((prev) => [...prev, nuevo]);
    setForm({ nombre: '', nota: '', modulos: '' });
    setErrorForm('');
  };

  const restablecer = () => {
    localStorage.removeItem(CLAVE_STORAGE);
    setExpedientes(EXPEDIENTES);
    setSeleccionado(null);
  };

  return (
    <>
      <section className="card">
        <h2>6. Ejemplo Integrador: Panel de Expedientes DAM2</h2>
        <p className="subtitle">
          Composición de componentes reutilizables aplicando todas las reglas de JSX.
        </p>

        {/* Ticket 09: KPIs calculados sobre la lista actual (filtrada) */}
        <ResumenKPIs alumnos={listaFiltrada} />

        {/* Ticket 08: alta de expedientes */}
        <form className="form-grid" onSubmit={darDeAlta} noValidate>
          <div>
            <label htmlFor="alta-nombre">Nombre completo *</label>
            <input id="alta-nombre" name="nombre" className="input" value={form.nombre} onChange={cambiarCampo} />
          </div>
          <div>
            <label htmlFor="alta-nota">Nota (0-10)</label>
            <input
              id="alta-nota"
              name="nota"
              type="number"
              min="0"
              max="10"
              step="0.1"
              className="input"
              value={form.nota}
              onChange={cambiarCampo}
            />
          </div>
          <div>
            <label htmlFor="alta-modulos">Módulos (separados por comas)</label>
            <input
              id="alta-modulos"
              name="modulos"
              className="input"
              placeholder="DI, PSP, AD"
              value={form.modulos}
              onChange={cambiarCampo}
            />
          </div>
          <button type="submit" className="btn">Dar de alta</button>
        </form>
        {errorForm && (
          <p role="alert" className="error-text">
            {errorForm}
          </p>
        )}

        <div className="btn-row" style={{ marginBottom: '1rem', alignItems: 'center' }}>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => setSoloAprobados((prev) => !prev)}
          >
            {soloAprobados ? 'Mostrar todos los alumnos' : 'Filtrar solo aprobados (>= 5)'}
          </button>

          {/* Ticket 07: buscador por nombre (se combina con el filtro de aprobados) */}
          <input
            type="search"
            className="input"
            style={{ flex: '1 1 200px', marginTop: 0 }}
            aria-label="Buscar alumno por nombre"
            placeholder="Buscar por nombre..."
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
          />

          {/* Ticket 07: ordenación */}
          <select
            className="input"
            style={{ flex: '0 1 220px', marginTop: 0 }}
            aria-label="Ordenar expedientes"
            value={orden}
            onChange={(e) => setOrden(e.target.value)}
          >
            <option value="nota-desc">Nota (mayor a menor)</option>
            <option value="nota-asc">Nota (menor a mayor)</option>
            <option value="nombre">Nombre (A–Z)</option>
          </select>

          {/* Ticket 10: restablecer datos */}
          <button type="button" className="btn btn-danger" onClick={restablecer}>
            Restablecer datos iniciales
          </button>
        </div>

        {seleccionado && (
          <p className="pill" style={{ display: 'inline-block', marginBottom: '0.75rem' }}>
            Seleccionado: {seleccionado.nombre} (ID #{seleccionado.id})
          </p>
        )}

        {listaFiltrada.length === 0 ? (
          <p className="subtitle" role="status">
            No se encontraron expedientes con esos criterios
          </p>
        ) : (
          <div className="grid-2">
            {listaFiltrada.map((alumno) => (
              <TarjetaExpediente
                key={alumno.id}
                alumno={alumno}
                seleccionado={seleccionado?.id === alumno.id}
                onSeleccionar={setSeleccionado}
              />
            ))}
          </div>
        )}

        <p className="file-hint">
          Archivo para mostrar en VS Code: <code className="code-inline">src/components/06_DemoIntegradora.jsx</code>
        </p>
      </section>
    </>
  );
}
