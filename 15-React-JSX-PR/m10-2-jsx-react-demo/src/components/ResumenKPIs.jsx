// ============================================================================
// Ticket 09: componente reutilizable de cuadro de mando (KPIs)
// Recibe la lista de alumnos por props y calcula los indicadores en cada render,
// así se actualiza solo cuando el padre añade alumnos o aplica filtros.
// ============================================================================

export default function ResumenKPIs({ alumnos }) {
  const total = alumnos.length;
  const notaMedia = total > 0 ? alumnos.reduce((suma, a) => suma + a.nota, 0) / total : 0;
  const aprobados = alumnos.filter((a) => a.nota >= 5).length;
  const porcentajeAprobados = total > 0 ? (aprobados / total) * 100 : 0;

  return (
    <div className="kpi-grid" aria-label="Resumen de expedientes">
      <div className="kpi">
        <span>Total de alumnos</span>
        <strong>{total}</strong>
      </div>
      <div className="kpi">
        <span>Nota media del grupo</span>
        <strong>{notaMedia.toFixed(2)}</strong>
      </div>
      <div className="kpi">
        <span>Porcentaje de aprobados</span>
        <strong>{porcentajeAprobados.toFixed(0)}%</strong>
      </div>
    </div>
  );
}
