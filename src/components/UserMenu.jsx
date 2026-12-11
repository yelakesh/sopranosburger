import { useEffect, useRef, useState } from 'react';
import Link from '../router/Link.jsx';
import { useRouter } from '../router/Router.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { signOut } from '../services/auth.js';

const itemClass = 'flex min-h-11 w-full items-center rounded px-4 text-left text-sm font-semibold text-muted hover:bg-high hover:text-accent';

// Nombre del usuario con su desplegable de opciones
export default function UserMenu() {
  const { user, profile, isAdmin } = useAuth();
  const { path, navigate } = useRouter();
  // Se guarda la ruta en la que se abrió: al navegar se cierra solo
  const [openPath, setOpenPath] = useState(null);
  const open = openPath === path;
  const ref = useRef(null);
  const name = profile?.full_name || user.email;

  const options = isAdmin
    ? [{ to: '/admin/reservas', label: 'Ir al Dashboard' }]
    : [
        { to: '/mis-datos', label: 'Mis datos' },
        { to: '/reservas#mis-reservas', label: 'Mis reservas' },
      ];

  useEffect(() => {
    if (!open) return undefined;
    const handlePointer = (event) => !ref.current.contains(event.target) && setOpenPath(null);
    const handleKey = (event) => event.key === 'Escape' && setOpenPath(null);
    document.addEventListener('pointerdown', handlePointer);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('pointerdown', handlePointer);
      document.removeEventListener('keydown', handleKey);
    };
  }, [open]);

  async function handleSignOut() {
    setOpenPath(null);
    await signOut().catch(() => {});
    navigate('/');
  }

  return (
    <div ref={ref} className="relative">
      <button type="button" className="btn-ghost normal-case" aria-expanded={open} onClick={() => setOpenPath(open ? null : path)}>
        <span className="flex size-7 items-center justify-center rounded-full bg-crimson text-xs text-white uppercase" aria-hidden="true">
          {name.charAt(0)}
        </span>
        <span className="max-w-40 truncate">{name}</span>
        <span className={`text-accent transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden="true">▾</span>
      </button>
      {open && (
        <ul className="menu-pop card absolute left-0 z-50 mt-2 w-56 p-2 shadow-2xl xl:right-0 xl:left-auto">
          {options.map((option) => (
            <li key={option.to}>
              <Link to={option.to} className={itemClass} onClick={() => setOpenPath(null)}>{option.label}</Link>
            </li>
          ))}
          <li className="mt-2 border-t border-outline pt-2">
            <button type="button" className={itemClass} onClick={handleSignOut}>Salir</button>
          </li>
        </ul>
      )}
    </div>
  );
}
