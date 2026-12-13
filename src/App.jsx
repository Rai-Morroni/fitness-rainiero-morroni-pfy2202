import { Routes, Route } from 'react-router';
import { Entrenamientos } from './pages/Entrenamientos';
import { DetalleEntrenamiento } from './pages/DetalleEntrenamiento';
import { NoEncontrado } from './pages/NoEncontrado';

// Define las rutas públicas y la página mostrada para rutas desconocidas.
export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Entrenamientos />} />
      <Route path="/entrenamientos/:id" element={<DetalleEntrenamiento />} />
      <Route path="*" element={<NoEncontrado />} />
    </Routes>
  );
}