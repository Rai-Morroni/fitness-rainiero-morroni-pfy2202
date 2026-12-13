import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import { ApolloProvider } from '@apollo/client/react';
import { apolloClient } from './services/apolloClient';
import { BASE_URL } from './utils/baseUrl';
import './index.css';
import App from './App.jsx';

// Inicializa el entorno simulado antes de crear la interfaz de React.
async function iniciarApp() {
  const { worker } = await import('./mocks/browser');
  await worker.start({
    serviceWorker: {
      url: `${BASE_URL}mockServiceWorker.js`,
    },
    onUnhandledRequest: 'warn',
  });

  createRoot(document.getElementById('root')).render(
    <StrictMode>
      <ApolloProvider client={apolloClient}>
        <BrowserRouter basename={BASE_URL === '/' ? '/' : BASE_URL.replace(/\/$/, '')}>
          <App />
        </BrowserRouter>
      </ApolloProvider>
    </StrictMode>
  );
}

iniciarApp();