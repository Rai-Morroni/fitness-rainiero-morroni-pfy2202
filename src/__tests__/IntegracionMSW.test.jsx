// Integración de la SPA con respuestas REST y GraphQL interceptadas por MSW.
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import { ApolloClient, InMemoryCache, HttpLink } from '@apollo/client';
import { ApolloProvider } from '@apollo/client/react';
import { server } from '../mocks/server';
import { resetearDatosMock } from '../mocks/handlers';
import App from '../App';

// Activa MSW en las pruebas y restaura los datos mock entre casos.
beforeAll(() => server.listen({ onUnhandledRequest: 'error' }));
afterEach(() => {
  server.resetHandlers();
  resetearDatosMock();
});
afterAll(() => server.close());

function crearClienteTest() {
  return new ApolloClient({
    link: new HttpLink({ uri: 'http://localhost/graphql' }),
    cache: new InMemoryCache(),
  });
}

describe('Integración real con MSW (REST + GraphQL)', () => {
  test('carga entrenamientos desde REST mock y navega al detalle GraphQL', async () => {
    const user = userEvent.setup();

    render(
      <ApolloProvider client={crearClienteTest()}>
        <MemoryRouter initialEntries={['/']}>
          <App />
        </MemoryRouter>
      </ApolloProvider>
    );

    // Verifica datos REST reales de MSW
    expect(await screen.findByText('All Day Training')).toBeInTheDocument();
    expect(screen.getByText('Under Combat')).toBeInTheDocument();

    // Navega al detalle y verifica datos GraphQL reales de MSW
    await user.click(screen.getByTestId('btn-ver-detalle-1'));
    expect(await screen.findByText('Sentadilla con barra')).toBeInTheDocument();
    expect(screen.getByTestId('calorias-quemadas')).toHaveTextContent('540 kcal');
  });

  test('registra un nuevo plan mediante POST mock en MSW', async () => {
    const user = userEvent.setup();

    render(
      <ApolloProvider client={crearClienteTest()}>
        <MemoryRouter initialEntries={['/']}>
          <App />
        </MemoryRouter>
      </ApolloProvider>
    );

    await screen.findByText('All Day Training');
    await user.click(screen.getByTestId('btn-toggle-formulario'));
    await user.type(screen.getByTestId('input-titulo'), 'Boxeo Matutino');
    await user.click(screen.getByTestId('btn-guardar-entrenamiento'));

    expect(await screen.findByText('Boxeo Matutino')).toBeInTheDocument();
  });
});