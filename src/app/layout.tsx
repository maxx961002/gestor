import { Outlet, NavLink } from "react-router-dom";

export function AppLayout() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Navbar superior */}
      <header className="bg-gray-800 text-white">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-14">
          {/* Título */}
          <h1 className="text-lg font-bold">Gestor Hotelero</h1>

          {/* Links */}
          <nav className="flex gap-4">
            <NavItem to="/" label="Inicio" />
            <NavItem to="/control" label="Control" />
            <NavItem to="/clientes" label="Clientes" />
            <NavItem to="/configuracion" label="Configuración" />
          </nav>

          {/* Buscador (placeholder por ahora) */}
          <div>
            <input
              type="text"
              placeholder="Buscar..."
              className="px-2 py-1 rounded text-black text-sm"
            />
            <button className="ml-2 px-3 py-1 bg-yellow-500 text-black rounded text-sm font-medium">
              Buscar
            </button>
          </div>
        </div>
      </header>

      {/* Contenido principal */}
      <main className="flex-1 bg-gray-50 p-6 overflow-hidden">
        <Outlet />
      </main>
    </div>
  );
}

function NavItem({ to, label }: { to: string; label: string }) {
  return (
    <NavLink
      to={to}
      end
      className={({ isActive }: { isActive: boolean }) =>
        `px-3 py-1 rounded-md font-medium transition-colors ${isActive
          ? "bg-blue-600 text-white"
          : "hover:bg-gray-700 hover:text-white"
        }`
      }
    >
      {label}
    </NavLink>
  );
}
