import { obtenerEstiloCategoria } from '../../utils/categoriaEstilo';

export function Badge({ texto, destacado = false }) {
  const clases = destacado
    ? 'bg-white text-[#c81e1e] border-white'
    : obtenerEstiloCategoria(texto);

  return (
    <span
      className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-bold border ${clases}`}
    >
      {texto}
    </span>
  );
}