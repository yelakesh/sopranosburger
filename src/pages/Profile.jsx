import { useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import { updatePassword, updateProfile } from '../services/auth.js';
import { errorMessage } from '../lib/errors.js';
import FormField from '../components/FormField.jsx';
import Toast from '../components/Toast.jsx';

export default function Profile() {
  const { user, profile, refreshProfile } = useAuth();
  const [notice, setNotice] = useState(null);
  const [busy, setBusy] = useState(false);

  async function run(action, successText) {
    setBusy(true);
    setNotice(null);
    try {
      await action();
      setNotice({ type: 'success', text: successText });
    } catch (error) {
      setNotice({ type: 'error', text: errorMessage(error) });
    } finally {
      setBusy(false);
    }
  }

  function handleData(event) {
    event.preventDefault();
    const form = Object.fromEntries(new FormData(event.currentTarget));
    run(async () => {
      await updateProfile(form);
      await refreshProfile();
    }, 'Tus datos se han guardado.');
  }

  function handlePassword(event) {
    event.preventDefault();
    const formElement = event.currentTarget;
    const { password } = Object.fromEntries(new FormData(formElement));
    run(async () => {
      await updatePassword(password);
      formElement.reset();
    }, 'Contraseña actualizada.');
  }

  return (
    <div className="wrap flex flex-col gap-8 py-12">
      <header>
        <p className="eyebrow">Zona de clientes</p>
        <h1 className="text-3xl md:text-4xl">Mis datos</h1>
      </header>

      <Toast notice={notice} onClose={() => setNotice(null)} />

      <div className="grid gap-8 lg:grid-cols-2 lg:items-start">
        <section className="card flex flex-col gap-4 p-6" aria-labelledby="data-title">
          <h2 id="data-title" className="text-2xl">Datos personales</h2>
          <form key={profile?.id} className="flex flex-col gap-4" onSubmit={handleData}>
            <FormField label="Nombre completo" id="full-name" name="fullName" maxLength={80} autoComplete="name" defaultValue={profile?.full_name} required />
            <FormField label="Teléfono" id="phone" name="phone" type="tel" maxLength={20} autoComplete="tel" defaultValue={profile?.phone} />
            <FormField label="Correo electrónico (no se puede cambiar)" id="email" type="email" value={user.email} readOnly />
            <button type="submit" className="btn-primary" disabled={busy}>Guardar datos</button>
          </form>
        </section>

        <section className="card flex flex-col gap-4 p-6" aria-labelledby="password-title">
          <h2 id="password-title" className="text-2xl">Cambiar contraseña</h2>
          <form className="flex flex-col gap-4" onSubmit={handlePassword}>
            <FormField label="Nueva contraseña (mín. 8 caracteres)" id="new-password" name="password" type="password" minLength={8} autoComplete="new-password" required />
            <button type="submit" className="btn-ghost" disabled={busy}>Actualizar contraseña</button>
          </form>
        </section>
      </div>
    </div>
  );
}
