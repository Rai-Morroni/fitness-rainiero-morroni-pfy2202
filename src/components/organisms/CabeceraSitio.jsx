import { Link } from 'react-router';

export function CabeceraSitio() {
  return (
    <header className="bg-white border-b border-neutral-200 sticky top-0 z-30">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-1 font-black text-2xl tracking-tighter italic">
          <span className="text-[#c81e1e]">UNDER</span>
          <span className="text-[#181b20]">FIT</span>
        </Link>

        <nav aria-label="Navegación principal" className="flex items-center gap-6">
          <Link
            to="/"
            className="text-sm font-semibold text-[#181b20] hover:text-[#c81e1e] transition"
          >
            Entrenamientos
          </Link>
          <Link
            to="/entrenamientos/1"
            className="px-4 py-2 bg-[#c81e1e] text-white text-sm font-bold rounded-lg hover:bg-[#a61818] transition"
          >
            Plan destacado
          </Link>
        </nav>
      </div>
    </header>
  );
}