import { Link } from 'react-router';
import { PlantillaPrincipal } from '../components/templates/PlantillaPrincipal';

export function NoEncontrado() {
  return (
    <PlantillaPrincipal>
      <div className="text-center py-20 space-y-4">
        <h1 className="text-6xl font-black text-[#c81e1e]">404</h1>
        <p className="text-neutral-600">La página que buscas no existe.</p>
        <Link
          to="/"
          className="inline-block px-5 py-2.5 bg-[#181b20] text-white text-sm font-bold rounded-xl hover:bg-neutral-800 transition"
        >
          Volver al inicio
        </Link>
      </div>
    </PlantillaPrincipal>
  );
}