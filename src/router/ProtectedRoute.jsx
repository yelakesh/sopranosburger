import { useEffect } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import { useRouter } from './Router.jsx';
import Loading from '../components/Loading.jsx';

export default function ProtectedRoute({ adminOnly = false, children }) {
  const { user, isAdmin, loading } = useAuth();
  const { path, search, navigate } = useRouter();
  const allowed = Boolean(user) && (!adminOnly || isAdmin);

  useEffect(() => {
    if (loading || allowed) return;
    const target = user ? '/' : `/acceso?destino=${encodeURIComponent(path + search)}`;
    navigate(target, { replace: true });
  }, [loading, allowed, user, path, search, navigate]);

  if (loading || !allowed) return <Loading />;
  return children;
}
