import { supabase } from '../lib/supabase.js';

function unwrap({ data, error }) {
  if (error) throw error;
  return data;
}

export async function signIn(email, password) {
  return unwrap(await supabase.auth.signInWithPassword({ email, password }));
}

export async function signUp({ email, password, fullName, phone }) {
  return unwrap(
    await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { full_name: fullName, phone },
        emailRedirectTo: `${window.location.origin}/reservas`,
      },
    }),
  );
}

export async function signOut() {
  return unwrap(await supabase.auth.signOut());
}

export async function requestPasswordReset(email) {
  return unwrap(
    await supabase.auth.resetPasswordForEmail(email, { redirectTo: `${window.location.origin}/nueva-contrasena` }),
  );
}

export async function updatePassword(password) {
  return unwrap(await supabase.auth.updateUser({ password }));
}

export async function updateProfile({ fullName, phone }) {
  return unwrap(await supabase.rpc('update_my_profile', { p_full_name: fullName, p_phone: phone }));
}
