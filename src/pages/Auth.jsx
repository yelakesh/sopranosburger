import { useEffect, useState } from 'react';
import { useRouter } from '../router/Router.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { requestPasswordReset, signIn, signUp } from '../services/auth.js';
import { errorMessage } from '../lib/errors.js';
import FormField from '../components/FormField.jsx';
import Toast from '../components/Toast.jsx';

const tabs = [
  { id: 'login', label: 'Iniciar sesión' },
  { id: 'register', label: 'Crear cuenta' },
];

const submitText = { login: 'Entrar al salón', register: 'Crear cuenta de cliente', recover: 'Enviar enlace' };

export default function Auth() {
  const { user, isAdmin, loading } = useAuth();
  const { search, navigate } = useRouter();
  const [mode, setMode] = useState('login');
  const [notice, setNotice] = useState(null);
  const [busy, setBusy] = useState(false);

  // Con sesión iniciada no tiene sentido seguir en esta página
  useEffect(() => {
    if (loading || !user) return;
    const target = new URLSearchParams(search).get('destino');
    const isInternal = target?.startsWith('/') && !target.startsWith('//');
    navigate(isInternal ? target : isAdmin ? '/admin/reservas' : '/reservas', { replace: true });
  }, [loading, user, isAdmin, search, navigate]);

  function changeMode(newMode) {
    setMode(newMode);
    setNotice(null);
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const form = Object.fromEntries(new FormData(event.currentTarget));
    setBusy(true);
    setNotice(null);
    try {
      if (mode === 'login') {
        await signIn(form.email, form.password);
      } else if (mode === 'register') {
        const { session } = await signUp(form);
        if (!session) {
          setNotice({ type: 'success', text: 'Cuenta creada. Revisa tu correo para confirmarla y después inicia sesión.' });
        }
      } else {
        await requestPasswordReset(form.email);
        setNotice({ type: 'success', text: 'Si el correo está registrado, recibirás un enlace para cambiar la contraseña.' });
      }
    } catch (error) {
      setNotice({ type: 'error', text: errorMessage(error) });
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="wrap grid gap-8 py-12 lg:grid-cols-2 lg:items-start">
      <section className="flex flex-col gap-4">
        <p className="eyebrow">Zona de clientes</p>
        <h1 className="text-3xl md:text-4xl">Entra en la lista de la casa.</h1>
        <p className="text-muted">
          Regístrate como cliente para reservar mesa en segundos, comprobar los turnos disponibles y gestionar o cancelar
          tus reservas.
        </p>
      </section>

      <section className="card flex flex-col gap-6 p-6 md:p-8">
        <div className="grid grid-cols-2 gap-2" role="group" aria-label="Modo de acceso">
          {tabs.map((tab) => (
            <button key={tab.id} type="button" className="chip" aria-pressed={mode === tab.id} onClick={() => changeMode(tab.id)}>
              {tab.label}
            </button>
          ))}
        </div>

        <form key={mode} className="flex flex-col gap-4" onSubmit={handleSubmit}>
          {mode === 'recover' && <p className="text-sm text-muted">Te enviaremos un enlace para crear una contraseña nueva.</p>}
          {mode === 'register' && (
            <>
              <FormField label="Nombre completo" id="fullName" name="fullName" autoComplete="name" required />
              <FormField label="Teléfono" id="phone" name="phone" type="tel" autoComplete="tel" required />
            </>
          )}
          <FormField label="Correo electrónico" id="email" name="email" type="email" autoComplete="email" required />
          {mode !== 'recover' && (
            <FormField
              label={mode === 'register' ? 'Contraseña (mín. 8 caracteres)' : 'Contraseña'}
              id="password"
              name="password"
              type="password"
              autoComplete={mode === 'register' ? 'new-password' : 'current-password'}
              minLength={mode === 'register' ? 8 : undefined}
              required
            />
          )}
          {mode === 'login' && (
            <button type="button" className="self-end text-xs text-accent underline" onClick={() => changeMode('recover')}>
              ¿Olvidaste tu contraseña?
            </button>
          )}
          <button type="submit" className="btn-primary" disabled={busy}>{submitText[mode]}</button>
        </form>

        <Toast notice={notice} />
      </section>
    </div>
  );
}
