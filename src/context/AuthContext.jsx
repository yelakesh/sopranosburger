import { createContext, useContext, useEffect, useState } from 'react';
import { supabase } from '../lib/supabase.js';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  // undefined = todavía comprobando la sesión
  const [session, setSession] = useState(undefined);
  const [profile, setProfile] = useState(undefined);
  const userId = session?.user.id;

  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((_event, newSession) => setSession(newSession));
    return () => data.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (!userId) return undefined;
    let active = true;
    supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .maybeSingle()
      .then(({ data }) => {
        if (active) setProfile(data);
      });
    return () => {
      active = false;
    };
  }, [userId]);

  // Vuelve a leer el perfil después de editarlo
  async function refreshProfile() {
    const { data } = await supabase.from('profiles').select('*').eq('id', userId).maybeSingle();
    setProfile(data);
  }

  const currentProfile = profile && profile.id === userId ? profile : null;
  const loading = session === undefined || Boolean(userId && profile === undefined) || Boolean(userId && profile && profile.id !== userId);

  const value = {
    user: session?.user ?? null,
    profile: currentProfile,
    isAdmin: currentProfile?.role === 'admin',
    loading,
    refreshProfile,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
