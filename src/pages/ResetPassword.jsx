import { useState } from 'react';
import Link from '../router/Link.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { updatePassword } from '../services/auth.js';
import { errorMessage } from '../lib/errors.js';
import FormField from '../components/FormField.jsx';
import Loading from '../components/Loading.jsx';
import Toast from '../components/Toast.jsx';

export default function ResetPassword() {
  const { user, loading } = useAuth();
  const [notice, setNotice] = useState(null);

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    try {
      await updatePassword(new FormData(form).get('password'));
      form.reset();
      setNotice({ type: 'success', text: 'Contraseña actualizada.' });
    } catch (error) {
      setNotice({ type: 'error', text: errorMessage(error) });
    }
  }

  if (loading) return <Loading />;

  return (
    <section className="wrap flex max-w-md flex-col gap-6 py-12">
      <h1 className="text-3xl">Nueva contraseña</h1>
      {user ? (
        <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
          <FormField label="Contraseña (mín. 8 caracteres)" id="password" name="password" type="password" autoComplete="new-password" minLength={8} required />
          <button type="submit" className="btn-primary">Guardar contraseña</button>
        </form>
      ) : (
        <>
          <p className="text-muted">El enlace no es válido o ha caducado.</p>
          <Link to="/acceso" className="btn-primary">Pedir otro enlace</Link>
        </>
      )}
      <Toast notice={notice} />
    </section>
  );
}
