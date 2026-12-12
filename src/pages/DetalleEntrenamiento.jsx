import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router';
import { useQuery } from '@apollo/client/react';
import { PlantillaPrincipal } from '../components/templates/PlantillaPrincipal';
import { Badge } from '../components/atoms/Badge';
import { Spinner } from '../components/atoms/Spinner';
import { MensajeEstado } from '../components/atoms/MensajeEstado';
import { TarjetaEjercicio } from '../components/molecules/TarjetaEjercicio';
import { obtenerEntrenamientoPorId } from '../services/entrenamientosService';
import { OBTENER_DETALLE_ENTRENAMIENTO } from '../services/queries';

export function DetalleEntrenamiento() {
  const { id } = useParams();
  const [entrenamiento, setEntrenamiento] = useState(null);
  const [cargandoRest, setCargandoRest] = useState(true);
  const [errorRest, setErrorRest] = useState('');
  const [completados, setCompletados] = useState([]);

  const [intento, setIntento] = useState(0);

useEffect(() => {
  let activo = true;

  obtenerEntrenamientoPorId(id)
    .then((data) => {
      if (activo) {
        setEntrenamiento(data);
        setErrorRest('');
      }
    })
    .catch((err) => {
      if (activo) {
        setErrorRest(err.message || 'No se pudo cargar el entrenamiento.');
      }
    })
    .finally(() => {
      if (activo) {
        setCargandoRest(false);
      }
    });

  return () => {
    activo = false;
  };
}, [id, intento]);

function reintentarResumen() {
  setCargandoRest(true);
  setErrorRest('');
  setIntento((prev) => prev + 1);
}

  const {
    data: dataGql,
    loading: cargandoGql,
    error: errorGql,
    refetch,
  } = useQuery(OBTENER_DETALLE_ENTRENAMIENTO, {
    variables: { entrenamientoId: id },
  });

  function alternarEjercicio(ejercicioId) {
    setCompletados((prev) =>
      prev.includes(ejercicioId)
        ? prev.filter((item) => item !== ejercicioId)
        : [...prev, ejercicioId]
    );
  }

  const detalle = dataGql?.detalleEntrenamiento;
  const totalEjercicios = detalle?.ejercicios?.length || 0;

  return (
    <PlantillaPrincipal>
      <Link
        to="/"
        data-testid="link-volver"
        className="inline-flex items-center gap-1 text-sm font-bold text-neutral-600 hover:text-[#c81e1e] mb-6"
      >
        ← Volver a entrenamientos
      </Link>

      {cargandoRest && <Spinner mensaje="Cargando entrenamiento..." />}

      {!cargandoRest && errorRest && (
        <MensajeEstado
          tipo="error"
          titulo="Entrenamiento no disponible"
          descripcion={errorRest}
          onReintentar={reintentarResumen}
        />
      )}

      {!cargandoRest && !errorRest && entrenamiento && (
        <div className="space-y-8">
          <section className="bg-white border border-neutral-200 rounded-2xl p-7 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Badge texto={entrenamiento.categoria} />
                <span className="text-xs font-semibold text-neutral-500">
                  {entrenamiento.nivel}
                </span>
              </div>
              <h1 className="text-3xl md:text-4xl font-black tracking-tight">
                {entrenamiento.titulo}
              </h1>
              <p className="text-sm text-neutral-600 max-w-2xl">
                {entrenamiento.descripcion}
              </p>
            </div>

            <div className="flex gap-4 shrink-0">
              <div className="bg-[#f5f6f8] rounded-xl px-5 py-3 text-center">
                <p className="text-xs font-semibold text-neutral-500">Duración</p>
                <p className="text-xl font-black text-[#181b20]">{entrenamiento.duracion}</p>
              </div>
              {detalle && (
                <div
                  data-testid="calorias-quemadas"
                  className="bg-red-50 border border-red-100 rounded-xl px-5 py-3 text-center"
                >
                  <p className="text-xs font-semibold text-red-700">Calorías</p>
                  <p className="text-xl font-black text-[#c81e1e]">
                    {detalle.caloriasQuemadas} kcal
                  </p>
                </div>
              )}
            </div>
          </section>

          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-black text-[#181b20]">Rutina de ejercicios</h2>
              {totalEjercicios > 0 && (
                <span
                  data-testid="progreso-ejercicios"
                  className="text-xs font-bold text-neutral-600 bg-white border border-neutral-200 px-3 py-1 rounded-full"
                >
                  {completados.length} de {totalEjercicios} completados
                </span>
              )}
            </div>

            {cargandoGql && <Spinner mensaje="Cargando ejercicios desde GraphQL..." />}

            {!cargandoGql && errorGql && (
              <MensajeEstado
                tipo="error"
                titulo="Error al cargar la rutina"
                descripcion={errorGql.message}
                onReintentar={() => refetch()}
              />
            )}

            {!cargandoGql && !errorGql && detalle && (
              <div className="space-y-3">
                {detalle.ejercicios.map((ej) => (
                  <TarjetaEjercicio
                    key={ej.id}
                    ejercicio={ej}
                    completado={completados.includes(ej.id)}
                    onToggle={alternarEjercicio}
                  />
                ))}
              </div>
            )}
          </section>
        </div>
      )}
    </PlantillaPrincipal>
  );
}