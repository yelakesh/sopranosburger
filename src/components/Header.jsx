import { useState } from 'react';
import Link from '../router/Link.jsx';
import { useRouter } from '../router/Router.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { signOut } from '../services/auth.js';
import Logo from './Logo.jsx';

const linkClass = 'py-2 text-sm font-semibold uppercase tracking-wider text-muted hover:text-text aria-[current=page]:text-accent';

export default function Header() {
  const { user, profile, isAdmin } = useAuth();
  const { path, navigate } = useRouter();
  // Se guarda la ruta en la que se abrió: al navegar, el menú se cierra solo
  const [openPath, setOpenPath] = useState(null);
  const open = openPath === path;

  async function handleSignOut() {
    await signOut().catch(() => {});
    navigate('/');
  }

  return (
    <header className="sticky top-0 z-40 border-b border-outline bg-lowest">
      <div className="wrap flex flex-wrap items-center justify-between gap-4 py-4">
        <Link to="/">
          <Logo />
        </Link>
        <button
          type="button"
          className="btn-ghost lg:hidden"
          aria-expanded={open}
          aria-controls="main-menu"
          onClick={() => setOpenPath(open ? null : path)}
        >
          Menú
        </button>
        <div id="main-menu" className={`${open ? 'flex' : 'hidden'} w-full flex-col gap-4 lg:flex lg:w-auto lg:flex-1 lg:flex-row lg:items-center lg:justify-end lg:gap-8`}>
          <nav aria-label="Navegación principal" className="flex flex-col lg:flex-row lg:gap-8">
            <Link to="/carta" className={linkClass}>La carta</Link>
            <Link to="/salon-privado" className={linkClass}>Salón privado</Link>
            <Link to="/la-famiglia" className={linkClass}>La famiglia</Link>
            {user && <Link to="/reservas" className={linkClass}>Mis reservas</Link>}
            {isAdmin && <Link to="/admin/reservas" className={linkClass}>Panel</Link>}
          </nav>
          {user ? (
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-sm text-muted">{profile?.full_name || user.email}</span>
              <button type="button" className="btn-ghost" onClick={handleSignOut}>Salir</button>
            </div>
          ) : (
            <div className="flex flex-wrap gap-3">
              <Link to="/acceso" className="btn-ghost">Entrar</Link>
              <Link to="/reservas" className="btn-primary">Reservar mesa</Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
