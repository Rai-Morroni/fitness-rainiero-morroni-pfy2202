export function MensajeEstado({ titulo, descripcion, tipo = 'info', onReintentar }) {
  const estilos =
    tipo === 'error'
      ? 'bg-red-50 border-red-200 text-red-900'
      : 'bg-white border-neutral-200 text-neutral-700';

  return (
    <div
      role={tipo === 'error' ? 'alert' : 'status'}
      className={`border rounded-2xl p-6 text-center max-w-lg mx-auto my-8 ${estilos}`}
    >
      <h3 className="text-lg font-extrabold mb-1">{titulo}</h3>
      <p className="text-sm opacity-90">{descripcion}</p>
      {onReintentar && (
        <button
          type="button"
          onClick={onReintentar}
          className="mt-4 px-5 py-2 bg-[#181b20] text-white text-sm font-bold rounded-lg hover:bg-neutral-800 transition"
        >
          Reintentar
        </button>
      )}
    </div>
  );
}