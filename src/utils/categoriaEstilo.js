export function obtenerEstiloCategoria(categoria) {
  switch (categoria) {
    case 'Fuerza':
      return 'bg-red-100 text-red-800 border-red-200';
    case 'Cardio':
      return 'bg-amber-100 text-amber-800 border-amber-200';
    case 'Combate':
      return 'bg-neutral-900 text-white border-neutral-900';
    case 'Funcional':
      return 'bg-emerald-100 text-emerald-800 border-emerald-200';
    default:
      return 'bg-neutral-100 text-neutral-700 border-neutral-200';
  }
}