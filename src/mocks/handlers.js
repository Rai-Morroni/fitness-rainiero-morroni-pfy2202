// MSW simula el backend completo sin modificar los servicios utilizados por la aplicación.
import { http, HttpResponse, graphql } from 'msw';
import { entrenamientosIniciales, detallesIniciales } from './data';

let entrenamientos = [...entrenamientosIniciales];
let detalles = { ...detallesIniciales };

export function resetearDatosMock() {
  entrenamientos = [...entrenamientosIniciales];
  detalles = { ...detallesIniciales };
}

export const handlers = [
  // REST: Listar todos los entrenamientos
  http.get('*/api/entrenamientos', () => {
    return HttpResponse.json(entrenamientos);
  }),

  // REST: Obtener un entrenamiento por ID
  http.get('*/api/entrenamientos/:id', ({ params }) => {
    const encontrado = entrenamientos.find((item) => item.id === params.id);
    if (!encontrado) {
      return new HttpResponse(null, { status: 404 });
    }
    return HttpResponse.json(encontrado);
  }),

  // REST: Registrar un nuevo entrenamiento
  http.post('*/api/entrenamientos', async ({ request }) => {
    const body = await request.json();
    const nuevoId = String(entrenamientos.length + 1);
    const nuevo = {
      id: nuevoId,
      titulo: body.titulo,
      duracion: body.duracion,
      categoria: body.categoria,
      nivel: body.nivel || 'Todos los niveles',
      destacado: false,
      descripcion:
        body.descripcion || 'Plan personalizado registrado por el usuario.',
    };

    entrenamientos = [...entrenamientos, nuevo];
    detalles[nuevoId] = {
      id: nuevoId,
      caloriasQuemadas: 350,
      ejercicios: [
        {
          id: `e-${nuevoId}-1`,
          nombre: 'Circuito principal personalizado',
          series: 3,
          repeticiones: '12 reps',
          descanso: '60s',
        },
      ],
    };

    return HttpResponse.json(nuevo, { status: 201 });
  }),

  // GraphQL: Obtener detalle (ejercicios, repeticiones y calorías)
  graphql.query('ObtenerDetalleEntrenamiento', ({ variables }) => {
    const detalle = detalles[variables.entrenamientoId];
    if (!detalle) {
      return HttpResponse.json({
        errors: [{ message: 'No se encontró el detalle del entrenamiento.' }],
      });
    }
    return HttpResponse.json({
      data: {
        detalleEntrenamiento: detalle,
      },
    });
  }),
];