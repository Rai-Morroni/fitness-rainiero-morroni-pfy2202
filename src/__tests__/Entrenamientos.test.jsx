// Pruebas de interfaz de la página de entrenamientos con dependencias REST controladas.
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import { Entrenamientos } from '../pages/Entrenamientos';
import { NoEncontrado } from '../pages/NoEncontrado';
import * as service from '../services/entrenamientosService';

const planesMock = [
  {
    id: '1',
    titulo: 'All Day Training',
    duracion: '60 min',
    categoria: 'Fuerza',
    nivel: 'Intermedio',
    destacado: true,
    descripcion: 'Musculación y pista funcional.',
  },
  {
    id: '2',
    titulo: 'Under Combat',
    duracion: '50 min',
    categoria: 'Combate',
    nivel: 'Todos los niveles',
    destacado: false,
    descripcion: 'Boxeo y kickboxing.',
  },
];

describe('Página Entrenamientos y NoEncontrado', () => {
  afterEach(() => {
    // Restaura Mocks y evita que una prueba altere las siguientes.
    jest.restoreAllMocks();
  });

  test('lista entrenamientos, filtra por categoría y muestra estado vacío al buscar sin coincidencias', async () => {
    // Controlar el servicio REST permite validar la interfaz sin llamadas externas.
    jest.spyOn(service, 'obtenerEntrenamientos').mockResolvedValue(planesMock);
    const user = userEvent.setup();

    render(
      <MemoryRouter>
        <Entrenamientos />
      </MemoryRouter>
    );

    expect(await screen.findByText('All Day Training')).toBeInTheDocument();
    expect(screen.getByText('Under Combat')).toBeInTheDocument();

    // Filtrar por categoría Combate
    await user.click(screen.getByTestId('filtro-combate'));
    expect(screen.queryByText('All Day Training')).not.toBeInTheDocument();
    expect(screen.getByText('Under Combat')).toBeInTheDocument();

    // Buscar texto inexistente para validar estado vacío
    await user.type(screen.getByTestId('input-busqueda'), 'Pilates');
    expect(screen.getByText('Sin resultados')).toBeInTheDocument();
  });

  test('muestra error cuando falla la carga y permite reintentar exitosamente', async () => {
    // La primera carga falla y la segunda entrega datos mock válidos.
    const spy = jest
      .spyOn(service, 'obtenerEntrenamientos')
      .mockRejectedValueOnce(new Error('Falla de red'))
      .mockResolvedValueOnce(planesMock);
    const user = userEvent.setup();

    render(
      <MemoryRouter>
        <Entrenamientos />
      </MemoryRouter>
    );

    expect(await screen.findByText('Error al cargar entrenamientos')).toBeInTheDocument();
    expect(screen.getByText('Falla de red')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /reintentar/i }));
    expect(await screen.findByText('All Day Training')).toBeInTheDocument();
    expect(spy).toHaveBeenCalledTimes(2);
  });

  test('valida título vacío y registra un nuevo entrenamiento desde el formulario', async () => {
    jest.spyOn(service, 'obtenerEntrenamientos').mockResolvedValue(planesMock);
    jest.spyOn(service, 'crearEntrenamiento').mockResolvedValue({
      id: '3',
      titulo: 'Circuito Full Body',
      duracion: '40 min',
      categoria: 'Cardio',
      nivel: 'Todos los niveles',
      destacado: false,
      descripcion: 'Alta intensidad',
    });
    const user = userEvent.setup();

    render(
      <MemoryRouter>
        <Entrenamientos />
      </MemoryRouter>
    );

    await screen.findByText('All Day Training');
    await user.click(screen.getByTestId('btn-toggle-formulario'));

    // Intentar guardar sin título debe mostrar alerta de validación
    await user.click(screen.getByTestId('btn-guardar-entrenamiento'));
    expect(screen.getByText('Ingresa un título para el entrenamiento.')).toBeInTheDocument();

    // Completar formulario y guardar
    await user.type(screen.getByTestId('input-titulo'), 'Circuito Full Body');
    await user.clear(screen.getByTestId('input-duracion'));
    await user.type(screen.getByTestId('input-duracion'), '40 min');
    await user.selectOptions(screen.getByTestId('select-categoria'), 'Cardio');
    await user.type(screen.getByTestId('input-descripcion'), 'Alta intensidad');
    await user.click(screen.getByTestId('btn-guardar-entrenamiento'));

    expect(await screen.findByText('Circuito Full Body')).toBeInTheDocument();
  });

  test('NoEncontrado renderiza el código 404 y el enlace de retorno', () => {
    render(
      <MemoryRouter>
        <NoEncontrado />
      </MemoryRouter>
    );

    expect(screen.getByRole('heading', { name: '404' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /volver al inicio/i })).toHaveAttribute('href', '/');
  });
});