import { useState } from 'react';
import Link from '../router/Link.jsx';
import { useRouter } from '../router/Router.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import Logo from './Logo.jsx';
import UserMenu from './UserMenu.jsx';

const linkClass = 'nav-link py-2 text-sm font-semibold uppercase tracking-wider text-muted hover:text-text aria-[current=page]:text-accent';

const links = [
  { to: '/', label: 'Inicio' },
  { to: '/carta', label: 'La carta' },
  { to: '/salon-privado', label: 'Salón privado' },
  { to: '/la-famiglia', label: 'La famiglia' },
  { to: '/contacto', label: 'Contacto' },
];

export default function Header() {
  const { user, isAdmin } = useAuth();
  const { path } = useRouter();
  // Se guarda la ruta en la que se abrió: al navegar, el menú se cierra solo
  const [openPath, setOpenPath] = useState(null);
  const open = openPath === path;

  return (
    <header className="sticky top-0 z-40 border-b border-outline bg-lowest">
      <div className="wrap flex flex-wrap items-center justify-between gap-4 py-4">
        <Link to="/">
          <Logo />
        </Link>
        <button
          type="button"
          className="btn-ghost xl:hidden"
          aria-expanded={open}
          aria-controls="main-menu"
          onClick={() => setOpenPath(open ? null : path)}
        >
          Menú
        </button>
        <div id="main-menu" className={`${open ? 'flex' : 'hidden'} w-full flex-col gap-4 xl:flex xl:w-auto xl:flex-1 xl:flex-row xl:items-center xl:justify-end xl:gap-8`}>
          <nav aria-label="Navegación principal" className="flex flex-col items-start xl:flex-row xl:gap-6">
            {links.map((link) => (
              <Link key={link.to} to={link.to} className={linkClass}>{link.label}</Link>
            ))}
          </nav>
          <div className="flex flex-wrap items-center gap-3">
            {user ? <UserMenu /> : <Link to="/acceso" className="btn-ghost">Entrar</Link>}
            {!isAdmin && <Link to="/reservas" className="btn-primary">Reservar mesa</Link>}
          </div>
        </div>
      </div>
    </header>
  );
}
