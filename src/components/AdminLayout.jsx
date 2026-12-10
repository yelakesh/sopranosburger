import Link from '../router/Link.jsx';
import { useRouter } from '../router/Router.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { signOut } from '../services/auth.js';
import Logo from './Logo.jsx';

const linkClass = 'flex min-h-11 items-center rounded px-4 text-sm font-semibold uppercase tracking-wider text-muted hover:bg-high aria-[current=page]:bg-crimson aria-[current=page]:text-white';

export default function AdminLayout({ children }) {
  const { profile } = useAuth();
  const { navigate } = useRouter();

  async function handleSignOut() {
    await signOut().catch(() => {});
    navigate('/');
  }

  return (
    <div className="grid min-h-screen content-start lg:grid-cols-[26rem_1fr] lg:content-stretch">
      <aside className="flex flex-col gap-6 border-b border-outline bg-lowest p-4 lg:border-r lg:border-b-0 lg:p-6">
        <Link to="/"><Logo /></Link>
        <p className="text-sm text-muted">
          {profile?.full_name || profile?.email} · <strong className="text-accent">Admin</strong>
        </p>
        <nav aria-label="Navegación de administración" className="flex flex-wrap gap-2 lg:flex-col">
          <Link to="/admin/reservas" className={linkClass}>Reservas</Link>
          <Link to="/admin/carta" className={linkClass}>Gestión de carta</Link>
        </nav>
        <div className="flex flex-wrap gap-3 lg:mt-auto lg:flex-col">
          <Link to="/" className="btn-ghost">Ver web pública</Link>
          <button type="button" className="btn-ghost" onClick={handleSignOut}>Cerrar sesión</button>
        </div>
      </aside>
      <main className="flex min-w-0 flex-col gap-8 p-4 md:p-8">{children}</main>
    </div>
  );
}
