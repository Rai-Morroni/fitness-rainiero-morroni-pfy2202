// Pruebas unitarias de los servicios REST y utilidades asociadas.
import {
  obtenerEntrenamientos,
  obtenerEntrenamientoPorId,
  crearEntrenamiento,
} from '../services/entrenamientosService';
import { obtenerEstiloCategoria } from '../utils/categoriaEstilo';

describe('entrenamientosService (API REST) y utilidades', () => {
  const fetchOriginal = globalThis.fetch;

  afterEach(() => {
    // Evita que un mock de fetch se propague a otra prueba.
    globalThis.fetch = fetchOriginal;
    jest.restoreAllMocks();
  });

  test('obtenerEntrenamientos devuelve la lista cuando la respuesta es exitosa', async () => {
    const mockLista = [{ id: '1', titulo: 'All Day Training', categoria: 'Fuerza' }];
    globalThis.fetch = jest.fn().mockResolvedValue({
      ok: true,
      json: async () => mockLista,
    });

    const resultado = await obtenerEntrenamientos();
    expect(resultado).toEqual(mockLista);
    expect(globalThis.fetch).toHaveBeenCalledWith('/api/entrenamientos');
  });

  test('obtenerEntrenamientos lanza error cuando la respuesta HTTP falla', async () => {
    globalThis.fetch = jest.fn().mockResolvedValue({ ok: false });

    await expect(obtenerEntrenamientos()).rejects.toThrow(
      'No se pudieron cargar los entrenamientos.'
    );
  });

  test('obtenerEntrenamientoPorId devuelve el entrenamiento solicitado', async () => {
    const mockPlan = { id: '2', titulo: 'Under Combat', categoria: 'Combate' };
    globalThis.fetch = jest.fn().mockResolvedValue({
      ok: true,
      json: async () => mockPlan,
    });

    const resultado = await obtenerEntrenamientoPorId('2');
    expect(resultado).toEqual(mockPlan);
    expect(globalThis.fetch).toHaveBeenCalledWith('/api/entrenamientos/2');
  });

  test('obtenerEntrenamientoPorId lanza error cuando el ID no existe', async () => {
    globalThis.fetch = jest.fn().mockResolvedValue({ ok: false });

    await expect(obtenerEntrenamientoPorId('999')).rejects.toThrow(
      'No se encontró el entrenamiento solicitado.'
    );
  });

  test('crearEntrenamiento envía un POST y devuelve el plan creado', async () => {
    const nuevo = { titulo: 'Full Body', duracion: '45 min', categoria: 'Fuerza' };
    globalThis.fetch = jest.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ id: '5', ...nuevo }),
    });

    const resultado = await crearEntrenamiento(nuevo);
    expect(resultado.id).toBe('5');
    expect(globalThis.fetch).toHaveBeenCalledWith('/api/entrenamientos', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(nuevo),
    });
  });

  test('crearEntrenamiento lanza error si falla el registro', async () => {
    globalThis.fetch = jest.fn().mockResolvedValue({ ok: false });

    await expect(crearEntrenamiento({ titulo: 'Test' })).rejects.toThrow(
      'No se pudo registrar el entrenamiento.'
    );
  });

  test('obtenerEstiloCategoria devuelve las clases correctas para cada categoría y el caso por defecto', () => {
    expect(obtenerEstiloCategoria('Fuerza')).toContain('bg-red-100');
    expect(obtenerEstiloCategoria('Cardio')).toContain('bg-amber-100');
    expect(obtenerEstiloCategoria('Combate')).toContain('bg-neutral-900');
    expect(obtenerEstiloCategoria('Funcional')).toContain('bg-emerald-100');
    expect(obtenerEstiloCategoria('Otra')).toContain('bg-neutral-100');
  });
});