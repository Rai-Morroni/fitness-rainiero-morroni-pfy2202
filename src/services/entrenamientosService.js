// Capa REST: centraliza las solicitudes HTTP y sus errores comunes.
import { BASE_URL } from '../utils/baseUrl';

export async function obtenerEntrenamientos() {
  const respuesta = await fetch(`${BASE_URL}api/entrenamientos`);
  if (!respuesta.ok) {
    throw new Error('No se pudieron cargar los entrenamientos.');
  }
  return respuesta.json();
}

export async function obtenerEntrenamientoPorId(id) {
  const respuesta = await fetch(`${BASE_URL}api/entrenamientos/${id}`);
  if (!respuesta.ok) {
    throw new Error('No se encontró el entrenamiento solicitado.');
  }
  return respuesta.json();
}

export async function crearEntrenamiento(nuevoPlan) {
  const respuesta = await fetch(`${BASE_URL}api/entrenamientos`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(nuevoPlan),
  });
  if (!respuesta.ok) {
    throw new Error('No se pudo registrar el entrenamiento.');
  }
  return respuesta.json();
}