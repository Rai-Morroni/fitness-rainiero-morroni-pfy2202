import { useEffect, useState } from 'react';
import { PlantillaPrincipal } from '../components/templates/PlantillaPrincipal';
import { TarjetaEntrenamiento } from '../components/molecules/TarjetaEntrenamiento';
import { FormularioEntrenamiento } from '../components/organisms/FormularioEntrenamiento';
import { Spinner } from '../components/atoms/Spinner';
import { MensajeEstado } from '../components/atoms/MensajeEstado';
import {
  obtenerEntrenamientos,
  crearEntrenamiento,
} from '../services/entrenamientosService';

const FILTROS_CATEGORIA = ['Todas', 'Fuerza', 'Cardio', 'Combate', 'Funcional'];

export function Entrenamientos() {
  const [entrenamientos, setEntrenamientos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');
  const [categoriaActiva, setCategoriaActiva] = useState('Todas');
  const [busqueda, setBusqueda] = useState('');
  const [mostrarFormulario, setMostrarFormulario] = useState(false);

  const [intento, setIntento] = useState(0);

useEffect(() => {
  let activo = true;

  obtenerEntrenamientos()
    .then((datos) => {
      if (activo) {
        setEntrenamientos(datos);
        setError('');
      }
    })
    .catch((err) => {
      if (activo) {
        setError(err.message || 'Ocurrió un error al cargar los entrenamientos.');
      }
    })
    .finally(() => {
      if (activo) {
        setCargando(false);
      }
    });

  return () => {
    activo = false;
  };
}, [intento]);

function reintentarCarga() {
  setCargando(true);
  setError('');
  setIntento((prev) => prev + 1);
}

  async function manejarRegistro(nuevoPlan) {
    const creado = await crearEntrenamiento(nuevoPlan);
    setEntrenamientos((prev) => [...prev, creado]);
    setMostrarFormulario(false);
  }

  const filtrados = entrenamientos.filter((item) => {
    const coincideCategoria =
      categoriaActiva === 'Todas' || item.categoria === categoriaActiva;
    const texto = busqueda.trim().toLowerCase();
    const coincideTexto =
      !texto ||
      item.titulo.toLowerCase().includes(texto) ||
      item.categoria.toLowerCase().includes(texto);
    return coincideCategoria && coincideTexto;
  });

  return (
    <PlantillaPrincipal>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Columna izquierda: encabezado y filtros estilo Undergym */}
        <aside className="lg:col-span-4 space-y-6">
          <div>
            <h1 className="text-5xl font-black tracking-tight text-[#181b20]">Planes</h1>
            <p className="text-sm text-neutral-600 mt-3 leading-relaxed">
              Registra y sigue tus entrenamientos diarios. Selecciona cualquier plan para
              ver ejercicios, repeticiones y calorías estimadas.
            </p>
          </div>

          <hr className="border-neutral-200" />

          <div className="space-y-2">
            <label htmlFor="buscar-plan" className="block text-xs font-bold text-neutral-700">
              Buscar entrenamiento
            </label>
            <input
              id="buscar-plan"
              data-testid="input-busqueda"
              type="search"
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              placeholder="Ej. Combat, Cardio..."
              className="w-full px-3.5 py-2.5 text-sm bg-white border border-neutral-300 rounded-xl focus:outline-none focus:border-[#181b20]"
            />
          </div>

          <div className="space-y-2">
            <p className="text-xs font-bold text-neutral-700">Categoría</p>
            <div
              role="group"
              aria-label="Filtrar por categoría"
              className="flex flex-wrap gap-1.5 bg-white p-1.5 rounded-xl border border-neutral-200"
            >
              {FILTROS_CATEGORIA.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  data-testid={`filtro-${cat.toLowerCase()}`}
                  onClick={() => setCategoriaActiva(cat)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                    categoriaActiva === cat
                      ? 'bg-[#181b20] text-white'
                      : 'text-neutral-600 hover:bg-neutral-100'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <button
            type="button"
            data-testid="btn-toggle-formulario"
            onClick={() => setMostrarFormulario((prev) => !prev)}
            className="w-full py-3 bg-[#181b20] text-white text-sm font-bold rounded-xl hover:bg-neutral-800 transition"
          >
            {mostrarFormulario ? 'Cerrar formulario' : '+ Registrar entrenamiento'}
          </button>
        </aside>

        {/* Columna derecha: formulario opcional + listado */}
        <section className="lg:col-span-8 space-y-5">
          {mostrarFormulario && (
            <FormularioEntrenamiento onRegistrar={manejarRegistro} />
          )}

          {cargando && <Spinner mensaje="Cargando planes de entrenamiento..." />}

          {!cargando && error && (
            <MensajeEstado
              tipo="error"
              titulo="Error al cargar entrenamientos"
              descripcion={error}
              onReintentar={reintentarCarga}
            />
          )}

          {!cargando && !error && filtrados.length === 0 && (
            <MensajeEstado
              titulo="Sin resultados"
              descripcion="No encontramos entrenamientos que coincidan con tu filtro actual."
            />
          )}

          {!cargando && !error && filtrados.length > 0 && (
            <div data-testid="lista-entrenamientos" className="space-y-4">
              {filtrados.map((plan) => (
                <TarjetaEntrenamiento key={plan.id} entrenamiento={plan} />
              ))}
            </div>
          )}
        </section>
      </div>
    </PlantillaPrincipal>
  );
}