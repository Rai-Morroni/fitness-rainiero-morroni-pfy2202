import { useState } from 'react';

const CATEGORIAS = ['Fuerza', 'Cardio', 'Combate', 'Funcional'];

export function FormularioEntrenamiento({ onRegistrar }) {
  const [titulo, setTitulo] = useState('');
  const [duracion, setDuracion] = useState('45 min');
  const [categoria, setCategoria] = useState('Fuerza');
  const [descripcion, setDescripcion] = useState('');
  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState('');

  async function manejarEnvio(e) {
    e.preventDefault();
    if (!titulo.trim()) {
      setError('Ingresa un título para el entrenamiento.');
      return;
    }

    setEnviando(true);
    setError('');
    try {
      await onRegistrar({
        titulo: titulo.trim(),
        duracion: duracion.trim() || '45 min',
        categoria,
        descripcion: descripcion.trim(),
      });
      setTitulo('');
      setDuracion('45 min');
      setCategoria('Fuerza');
      setDescripcion('');
    } catch (err) {
      setError(err.message || 'No se pudo registrar el entrenamiento.');
    } finally {
      setEnviando(false);
    }
  }

  return (
    <form
      onSubmit={manejarEnvio}
      data-testid="form-nuevo-entrenamiento"
      className="bg-white border border-neutral-200 rounded-2xl p-6 space-y-4 shadow-sm"
    >
      <h3 className="text-lg font-black text-[#181b20]">Registrar nuevo plan</h3>

      {error && (
        <p role="alert" className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
          {error}
        </p>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label htmlFor="titulo-plan" className="block text-xs font-bold text-neutral-600 mb-1">
            Título
          </label>
          <input
            id="titulo-plan"
            data-testid="input-titulo"
            type="text"
            value={titulo}
            onChange={(e) => setTitulo(e.target.value)}
            placeholder="Ej. Circuito Full Body"
            className="w-full px-3 py-2 text-sm border border-neutral-300 rounded-lg focus:outline-none focus:border-[#181b20]"
          />
        </div>

        <div>
          <label htmlFor="duracion-plan" className="block text-xs font-bold text-neutral-600 mb-1">
            Duración
          </label>
          <input
            id="duracion-plan"
            data-testid="input-duracion"
            type="text"
            value={duracion}
            onChange={(e) => setDuracion(e.target.value)}
            placeholder="Ej. 45 min"
            className="w-full px-3 py-2 text-sm border border-neutral-300 rounded-lg focus:outline-none focus:border-[#181b20]"
          />
        </div>

        <div>
          <label htmlFor="categoria-plan" className="block text-xs font-bold text-neutral-600 mb-1">
            Categoría
          </label>
          <select
            id="categoria-plan"
            data-testid="select-categoria"
            value={categoria}
            onChange={(e) => setCategoria(e.target.value)}
            className="w-full px-3 py-2 text-sm border border-neutral-300 rounded-lg bg-white focus:outline-none focus:border-[#181b20]"
          >
            {CATEGORIAS.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="descripcion-plan" className="block text-xs font-bold text-neutral-600 mb-1">
          Descripción (opcional)
        </label>
        <input
          id="descripcion-plan"
          data-testid="input-descripcion"
          type="text"
          value={descripcion}
          onChange={(e) => setDescripcion(e.target.value)}
          placeholder="Objetivo o enfoque del entrenamiento"
          className="w-full px-3 py-2 text-sm border border-neutral-300 rounded-lg focus:outline-none focus:border-[#181b20]"
        />
      </div>

      <button
        type="submit"
        disabled={enviando}
        data-testid="btn-guardar-entrenamiento"
        className="px-5 py-2.5 bg-[#181b20] text-white text-sm font-bold rounded-lg hover:bg-neutral-800 transition disabled:opacity-50"
      >
        {enviando ? 'Guardando...' : 'Guardar entrenamiento'}
      </button>
    </form>
  );
}