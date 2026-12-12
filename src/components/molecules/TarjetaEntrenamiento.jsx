import { Link } from 'react-router';
import { Badge } from '../atoms/Badge';

export function TarjetaEntrenamiento({ entrenamiento }) {
  const { id, titulo, duracion, categoria, nivel, descripcion, destacado } = entrenamiento;

  return (
    <article
      data-testid={`tarjeta-entrenamiento-${id}`}
      className={`rounded-2xl p-6 md:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-6 transition shadow-sm border ${
        destacado
          ? 'bg-[#c81e1e] text-white border-[#c81e1e] shadow-md'
          : 'bg-white text-[#181b20] border-neutral-200 hover:border-neutral-300'
      }`}
    >
      <div className="space-y-2 max-w-xl">
        <div className="flex items-center gap-2 flex-wrap">
          {destacado && (
            <span className="inline-block px-2.5 py-0.5 rounded-md text-xs font-bold bg-white text-[#c81e1e]">
              Más elegido
            </span>
          )}
          <Badge texto={categoria} destacado={destacado} />
          <span
            className={`text-xs font-semibold ${
              destacado ? 'text-red-100' : 'text-neutral-500'
            }`}
          >
            {nivel}
          </span>
        </div>

        <h2 className="text-2xl md:text-3xl font-black tracking-tight">{titulo}</h2>
        <p className={`text-sm ${destacado ? 'text-red-50' : 'text-neutral-600'}`}>
          {descripcion}
        </p>
      </div>

      <div className="flex items-center justify-between sm:justify-end gap-5 shrink-0">
        <div className="text-left sm:text-right">
          <p className="text-2xl md:text-3xl font-black tracking-tight">{duracion}</p>
          <p className={`text-xs ${destacado ? 'text-red-100' : 'text-neutral-500'}`}>
            por sesión
          </p>
        </div>

        <Link
          to={`/entrenamientos/${id}`}
          data-testid={`btn-ver-detalle-${id}`}
          aria-label={`Ver detalle de ${titulo}`}
          className={`w-11 h-11 rounded-full flex items-center justify-center text-2xl font-light border transition ${
            destacado
              ? 'border-white/50 text-white hover:bg-white hover:text-[#c81e1e]'
              : 'border-neutral-300 text-[#181b20] hover:bg-[#181b20] hover:text-white'
          }`}
        >
          +
        </Link>
      </div>
    </article>
  );
}