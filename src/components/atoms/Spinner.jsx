export function Spinner({ mensaje = 'Cargando...' }) {
  return (
    <div
      role="status"
      aria-label={mensaje}
      className="flex flex-col items-center justify-center py-14 gap-3 text-neutral-600"
    >
      <div className="w-9 h-9 border-4 border-neutral-200 border-t-[#c81e1e] rounded-full animate-spin" />
      <p className="text-sm font-medium">{mensaje}</p>
    </div>
  );
}