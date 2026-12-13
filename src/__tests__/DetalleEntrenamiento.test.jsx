// Pruebas de detalle con REST y Apollo Client controlados.
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Routes, Route } from 'react-router';
import { useQuery } from '@apollo/client/react';
import { DetalleEntrenamiento } from '../pages/DetalleEntrenamiento';
import * as service from '../services/entrenamientosService';

// Mock de Apollo: permite controlar datos, carga y errores sin una red real.
jest.mock('@apollo/client/react', () => ({
  useQuery: jest.fn(),
}));

const planMock = {
  id: '1',
  titulo: 'All Day Training',
  duracion: '60 min',
  categoria: 'Fuerza',
  nivel: 'Intermedio',
  descripcion: 'Sesión completa de fuerza.',
};

const detalleGqlMock = {
  detalleEntrenamiento: {
    id: '1',
    caloriasQuemadas: 540,
    ejercicios: [
      { id: 'e1', nombre: 'Sentadilla con barra', series: 4, repeticiones: '10 reps', descanso: '90s' },
      { id: 'e2', nombre: 'Press de banca plano', series: 4, repeticiones: '8 reps', descanso: '90s' },
    ],
  },
};

function renderDetalle(ruta = '/entrenamientos/1') {
  return render(
    <MemoryRouter initialEntries={[ruta]}>
      <Routes>
        <Route path="/entrenamientos/:id" element={<DetalleEntrenamiento />} />
      </Routes>
    </MemoryRouter>
  );
}

describe('Página DetalleEntrenamiento', () => {
  afterEach(() => {
    jest.restoreAllMocks();
    jest.clearAllMocks();
  });

  test('muestra el detalle, calorías y permite marcar y desmarcar ejercicios completados', async () => {
    jest.spyOn(service, 'obtenerEntrenamientoPorId').mockResolvedValue(planMock);
    useQuery.mockReturnValue({
      data: detalleGqlMock,
      loading: false,
      error: undefined,
      refetch: jest.fn(),
    });
    const user = userEvent.setup();

    renderDetalle();

    expect(await screen.findByText('All Day Training')).toBeInTheDocument();
    expect(screen.getByTestId('calorias-quemadas')).toHaveTextContent('540 kcal');
    expect(screen.getByTestId('progreso-ejercicios')).toHaveTextContent('0 de 2 completados');

    const checkbox = screen.getByLabelText(/Marcar Sentadilla con barra como completado/i);
    await user.click(checkbox);
    expect(screen.getByTestId('progreso-ejercicios')).toHaveTextContent('1 de 2 completados');

    await user.click(checkbox);
    expect(screen.getByTestId('progreso-ejercicios')).toHaveTextContent('0 de 2 completados');
  });

  test('muestra error REST cuando el entrenamiento no existe y permite reintentar', async () => {
    const spy = jest
      .spyOn(service, 'obtenerEntrenamientoPorId')
      .mockRejectedValueOnce(new Error('No encontrado'))
      .mockResolvedValueOnce(planMock);
    useQuery.mockReturnValue({ data: null, loading: false, error: undefined, refetch: jest.fn() });
    const user = userEvent.setup();

    renderDetalle('/entrenamientos/999');

    expect(await screen.findByText('Entrenamiento no disponible')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /reintentar/i }));
    expect(await screen.findByText('All Day Training')).toBeInTheDocument();
    expect(spy).toHaveBeenCalledTimes(2);
  });

  test('muestra error GraphQL y ejecuta refetch al presionar Reintentar', async () => {
    jest.spyOn(service, 'obtenerEntrenamientoPorId').mockResolvedValue(planMock);
    const refetchMock = jest.fn();
    useQuery.mockReturnValue({
      data: null,
      loading: false,
      error: new Error('Error GraphQL simulado'),
      refetch: refetchMock,
    });
    const user = userEvent.setup();

    renderDetalle();

    expect(await screen.findByText('Error al cargar la rutina')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /reintentar/i }));
    expect(refetchMock).toHaveBeenCalledTimes(1);
  });
});