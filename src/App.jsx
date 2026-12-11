import { useRouter } from './router/Router.jsx';
import ProtectedRoute from './router/ProtectedRoute.jsx';
import PublicLayout from './components/PublicLayout.jsx';
import AdminLayout from './components/AdminLayout.jsx';
import Home from './pages/Home.jsx';
import Menu from './pages/Menu.jsx';
import PrivateRoom from './pages/PrivateRoom.jsx';
import History from './pages/History.jsx';
import Auth from './pages/Auth.jsx';
import ResetPassword from './pages/ResetPassword.jsx';
import Reservations from './pages/Reservations.jsx';
import Profile from './pages/Profile.jsx';
import Contact from './pages/Contact.jsx';
import NotFound from './pages/NotFound.jsx';
import AdminReservations from './pages/admin/AdminReservations.jsx';
import AdminMenu from './pages/admin/AdminMenu.jsx';

const publicPages = {
  '/': <Home />,
  '/carta': <Menu />,
  '/salon-privado': <PrivateRoom />,
  '/la-famiglia': <History />,
  '/contacto': <Contact />,
  '/mis-datos': (
    <ProtectedRoute>
      <Profile />
    </ProtectedRoute>
  ),
  '/acceso': <Auth />,
  '/nueva-contrasena': <ResetPassword />,
  '/reservas': (
    <ProtectedRoute>
      <Reservations />
    </ProtectedRoute>
  ),
};

const adminPages = {
  '/admin': <AdminReservations />,
  '/admin/reservas': <AdminReservations />,
  '/admin/carta': <AdminMenu />,
};

export default function App() {
  const { path } = useRouter();

  if (adminPages[path]) {
    return (
      <ProtectedRoute adminOnly>
        <AdminLayout>{adminPages[path]}</AdminLayout>
      </ProtectedRoute>
    );
  }
  return <PublicLayout>{publicPages[path] ?? <NotFound />}</PublicLayout>;
}
