import { gql } from '@apollo/client';

export const OBTENER_DETALLE_ENTRENAMIENTO = gql`
  query ObtenerDetalleEntrenamiento($entrenamientoId: ID!) {
    detalleEntrenamiento(entrenamientoId: $entrenamientoId) {
      id
      caloriasQuemadas
      ejercicios {
        id
        nombre
        series
        repeticiones
        descanso
      }
    }
  }
`;