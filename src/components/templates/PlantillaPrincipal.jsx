import { CabeceraSitio } from '../organisms/CabeceraSitio';
import { PieSitio } from '../organisms/PieSitio';

export function PlantillaPrincipal({ children }) {
  return (
    <div className="min-h-screen flex flex-col bg-[#f5f6f8] text-[#181b20]">
      <CabeceraSitio />
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-10">{children}</main>
      <PieSitio />
    </div>
  );
}