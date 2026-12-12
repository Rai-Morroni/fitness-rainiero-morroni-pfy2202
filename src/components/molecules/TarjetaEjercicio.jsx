export function TarjetaEjercicio({ ejercicio, completado, onToggle }) {
  return (
    <div
      data-testid={`ejercicio-${ejercicio.id}`}
      className={`rounded-xl p-4 border flex items-center justify-between gap-4 transition ${
        completado
          ? 'bg-emerald-50 border-emerald-200'
          : 'bg-white border-neutral-200'
      }`}
    >
      <div className="flex items-start gap-3">
        <input
          type="checkbox"
          id={`check-${ejercicio.id}`}
          checked={completado}
          onChange={() => onToggle(ejercicio.id)}
          aria-label={`Marcar ${ejercicio.nombre} como completado`}
          className="mt-1 w-4 h-4 accent-[#c81e1e] cursor-pointer"
        />
        <div>
          <label
            htmlFor={`check-${ejercicio.id}`}
            className={`font-bold text-base cursor-pointer ${
              completado ? 'line-through text-neutral-500' : 'text-[#181b20]'
            }`}
          >
            {ejercicio.nombre}
          </label>
          <p className="text-xs text-neutral-500 mt-0.5">
            {ejercicio.series} series · {ejercicio.repeticiones} · Descanso {ejercicio.descanso}
          </p>
        </div>
      </div>

      <span
        className={`text-xs font-bold px-2.5 py-1 rounded-full ${
          completado
            ? 'bg-emerald-100 text-emerald-800'
            : 'bg-neutral-100 text-neutral-600'
        }`}
      >
        {completado ? 'Completado' : 'Pendiente'}
      </span>
    </div>
  );
}