import { supabase } from '../lib/supabase';

export const authService = {
  /**
   * Signs in the user anonymously if they don't have a session.
   * This generates a persistent auth.uid() tied to the device.
   */
  async signInAnonymously() {
    const { data: { session }, error: sessionError } = await supabase.auth.getSession();
    
    if (session) {
      return { user: session.user, error: null };
    }

    const { data, error } = await supabase.auth.signInAnonymously();
    return { user: data?.user, error };
  },

  /**
   * Retrieves the current user
   */
  async getCurrentUser() {
    const { data: { user }, error } = await supabase.auth.getUser();
    return { user, error };
  }
};
