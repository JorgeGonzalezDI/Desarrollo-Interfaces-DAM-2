import { useState } from 'react';

// Ticket 06: vectores XSS de prueba (JSX los mostrará como texto, sin ejecutarlos)
const PAYLOADS_XSS = [
  { id: 'img', etiqueta: '<img onerror>', valor: `<img src=x onerror="alert('XSS img')" />` },
  { id: 'script', etiqueta: '<script>', valor: `<script>alert('XSS script')</script>` },
  { id: 'svg', etiqueta: '<svg onload>', valor: `<svg onload="alert('XSS svg')"></svg>` }
];

// ============================================================================
// [CLAVE EXPOSICIÓN 5] EVENTOS EN JSX Y SEGURIDAD AUTOMÁTICA CONTRA XSS
// ----------------------------------------------------------------------------
// 1. EVENTOS:
//    - En HTML: onclick="saludar()" (cadena de texto).
//    - En JSX:  onClick={saludar}   (referencia a función en camelCase).
//    - Si necesita argumentos: onClick={() => saludar('DAM2')}.
//      ¡ERROR TÍPICO!: escribir onClick={saludar('DAM2')} ejecuta la función
//      inmediatamente al renderizar, no al hacer clic.
// 2. PREVENCIÓN DE XSS (Cross-Site Scripting):
//    - JSX escapa automáticamente cualquier cadena insertada dentro de { }.
//    - Si un atacante introduce `<script>` o `<img onerror=...>`, React lo
//      pinta como texto plano seguro sin ejecutar código JavaScript.
// ============================================================================

export default function EventosYSeguridadXSS() {
  // Ticket 06: historial de los últimos 5 eventos (cada uno con id único para la key)
  const [historial, setHistorial] = useState([]);
  // Se corrige el literal original (comillas dobles anidadas = error de sintaxis) con un template literal
  const [entradaUsuario, setEntradaUsuario] = useState(
    `<img src=x onerror="alert('Ataque XSS')" /> <script>alert('Hack')</script>`
  );

  const registrarEvento = (texto) => {
    const evento = {
      id: crypto.randomUUID(),
      texto,
      hora: new Date().toLocaleTimeString()
    };
    // El más reciente arriba y como máximo 5
    setHistorial((prev) => [evento, ...prev].slice(0, 5));
  };

  // Manejador sin parámetros (se pasa como referencia: onClick={manejarClickSimple})
  const manejarClickSimple = () => {
    registrarEvento('Clic simple');
  };

  // Manejador con parámetros (requiere función flecha: onClick={() => manejarConParametro(...)})
  const manejarConParametro = (accion) => {
    registrarEvento(`Acción con parámetro: "${accion}"`);
  };

  return (
    <section className="card">
      <h2>5. Manejo de Eventos y Protección Nativa contra XSS</h2>
      <p className="subtitle">
        Prueba los botones de eventos y comprueba cómo JSX neutraliza automáticamente código HTML/JS malicioso.
      </p>

      <div className="grid-2">
        <div className="box box-success">
          <h3>Sintaxis de Eventos (Synthetic Events)</h3>
          <p style={{ fontSize: '0.9rem', color: '#cbd5e1' }}>Historial (últimos 5 eventos):</p>
          {historial.length === 0 ? (
            <p className="subtitle">Ninguno todavía</p>
          ) : (
            <ol className="list">
              {historial.map((ev) => (
                <li key={ev.id} className="list-item">
                  <span>{ev.texto}</span>
                  <small style={{ color: '#94a3b8' }}>{ev.hora}</small>
                </li>
              ))}
            </ol>
          )}
          <div className="btn-row">
            {/* Referencia directa a la función */}
            <button type="button" className="btn" onClick={manejarClickSimple}>
              onClick=&#123;fn&#125;
            </button>
            {/* Función flecha para pasar argumentos sin ejecutar en el render */}
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => manejarConParametro('Exportar PDF')}
            >
              onClick=&#123;() =&gt; fn(arg)&#125;
            </button>
            <button
              type="button"
              className="btn btn-danger"
              disabled={historial.length === 0}
              onClick={() => setHistorial([])}
            >
              Limpiar historial
            </button>
          </div>
        </div>

        <div className="box box-warn">
          <h3>Escapado automático contra XSS</h3>
          <label htmlFor="xss-input">Introduce HTML o un payload XSS:</label>
          <input
            id="xss-input"
            type="text"
            className="input"
            value={entradaUsuario}
            onChange={(e) => setEntradaUsuario(e.target.value)}
          />
          <div className="btn-row">
            {PAYLOADS_XSS.map((p) => (
              <button
                key={p.id}
                type="button"
                className="btn btn-secondary"
                onClick={() => {
                  setEntradaUsuario(p.valor);
                  registrarEvento(`Payload XSS cargado: ${p.etiqueta}`);
                }}
              >
                Cargar payload XSS de prueba: {p.etiqueta}
              </button>
            ))}
          </div>
          <div
            style={{
              marginTop: '0.75rem',
              padding: '0.65rem',
              backgroundColor: '#1e293b',
              borderRadius: '8px',
              fontFamily: 'Consolas, monospace',
              fontSize: '0.85rem',
              wordBreak: 'break-all'
            }}
          >
            {/* JSX escapa automáticamente esta cadena: NO se ejecuta el script */}
            Salida renderizada segura: {entradaUsuario}
          </div>
        </div>
      </div>

      <p className="file-hint">
        Archivo para mostrar en VS Code: <code className="code-inline">src/components/05_EventosYSeguridadXSS.jsx</code>
      </p>
    </section>
  );
}
