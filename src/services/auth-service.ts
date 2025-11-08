import { supabase } from '@/libs/supabase';

export const authService = {
  signInWithGoogle: async () => {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: window.location.origin,
      },
    });

    if (error) throw error;
  },
  getUser: async () => {
    const {
      data: { session },
      error,
    } = await supabase.auth.getSession();

    if (error) throw error;

    return session?.user ?? null;
  },
  logout: async () => {
    const { error } = await supabase.auth.signOut();

    if (error) throw error;
  },
};
