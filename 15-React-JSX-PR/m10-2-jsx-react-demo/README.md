# M10.2 JSX con React — Evolución a prototipo (React y PR)

**Autor:** Jorge González Gómez · 2º DAM · Desarrollo de Interfaces (0488) · Instituto de FP Nebrija · 2026/2027

**Aplicación desplegada:** (enlace de Vercel en la entrega)

## Mejoras implementadas (10 tickets del backlog)

| Ticket | Archivo | Qué se ha hecho |
|---|---|---|
| 01 | `App.jsx`, `index.css` | Botón de tema claro/oscuro (clase CSS en el contenedor) y pie con nombre, módulo y año dinámico |
| 02 | `01_SintaxisYFragmentos.jsx` | Input controlado con `useState`; error con `role="alert"` (< 3 caracteres) y saludo en tiempo real |
| 03 | `02_ExpresionesYEstilos.jsx` | `<select>` de IVA (21/10/4 %), descuento 0-50 % y desglose con 2 decimales; total en verde si hay descuento |
| 04 | `03_RenderizadoCondicional.jsx` | Corregida la trampa del 0 (`Boolean(n) && …`), botón «Marcar todas como leídas» deshabilitado a 0 y mensaje de estado vacío |
| 05 | `04_ListasYKeys.jsx` | Control de duplicados sin distinguir mayúsculas, buscador por nombre/código y contador «Mostrando X de Y módulos» |
| 06 | `05_EventosYSeguridadXSS.jsx` | Historial de los últimos 5 eventos con `.map()` y `key` única, «Limpiar historial» y 3 payloads XSS de prueba. Corregido el literal original (comillas anidadas) |
| 07 | `06_DemoIntegradora.jsx` | Buscador por nombre combinable con «Solo aprobados», ordenación (nota ↓, nota ↑, nombre A–Z) y estado vacío |
| 08 | `06_DemoIntegradora.jsx` | `EXPEDIENTES` pasa a estado; formulario controlado de alta (nombre, nota 0-10, módulos por comas) |
| 09 | `ResumenKPIs.jsx` | Componente con props: total, nota media (2 decimales) y % de aprobados, recalculados con filtros y altas |
| 10 | `06_DemoIntegradora.jsx` | Persistencia en `localStorage` y «Restablecer datos iniciales»; consola sin errores ni avisos de `key`; `npm run build` OK |

## Proyecto base

Proyecto educativo en **React 18 + Vite** diseñado para explicar paso a paso todas las características de **JSX (JavaScript XML)** directamente desde Visual Studio Code.

## Puesta en marcha rápida (3 pasos)

1. Abre esta carpeta en **Visual Studio Code**.
2. Abre una terminal integrada (`Ctrl + ñ` o `Ctrl + \``) y ejecuta:
   ```bash
   npm install
   ```
3. Inicia el servidor de desarrollo:
   ```bash
   npm run dev
   ```
   Se abrirá automáticamente en `http://localhost:5173`.

## Guion sugerido para la exposición en clase

Cada pestaña de la aplicación corresponde a un archivo numerado dentro de `src/components/`, con comentarios guiados (`[CLAVE EXPOSICIÓN]`):

1. `01_SintaxisYFragmentos.jsx` — Nodo raíz único, Fragmentos (`<>...</>`), cierre obligatorio, `className`, `htmlFor` y componentes en Mayúscula.
2. `02_ExpresionesYEstilos.jsx` — Llaves `{ }` (expresiones vs. sentencias), estilos en línea `style={{ }}` en `camelCase` y valores ignorados por React.
3. `03_RenderizadoCondicional.jsx` — *Early return*, operador ternario (`? :`), operador `&&` y demostración en vivo de la **trampa del `0`**.
4. `04_ListasYKeys.jsx` — Transformación de arrays con `.map()` y la importancia real de la prop `key` en el algoritmo de reconciliación.
5. `05_EventosYSeguridadXSS.jsx` — Eventos `onClick={fn}` vs. `onClick={() => fn(arg)}` y demostración práctica de protección automática contra **XSS**.
6. `06_DemoIntegradora.jsx` — Ejemplo completo integrando todas las reglas de JSX en un mini-panel de módulos.
