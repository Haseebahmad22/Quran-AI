import { supabase } from '../lib/supabase';
import { Database } from '../types/database.types';

type UserSettings = Database['public']['Tables']['user_settings']['Row'];

export const settingsService = {
  /**
   * Fetches the user's settings. Creates default settings if none exist.
   */
  async getSettings(): Promise<{ data: UserSettings | null; error: Error | null }> {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error('Not authenticated');

    let { data, error } = await supabase
      .from('user_settings')
      .select('*')
      .eq('user_id', user.id)
      .maybeSingle();

    // If no settings exist for this user, insert defaults
    if (!data && !error) {
      const { data: newData, error: insertError } = await supabase
        .from('user_settings')
        .insert({ user_id: user.id } as any)
        .select()
        .single();
        
      data = newData;
      error = insertError;
    }

    return { data, error };
  },

  /**
   * Updates specific fields in the user's settings
   */
  async updateSettings(updates: Partial<Omit<UserSettings, 'user_id' | 'updated_at'>>) {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error('Not authenticated');

    const { data, error } = await (supabase as any)
      .from('user_settings')
      .update(updates)
      .eq('user_id', user.id)
      .select()
      .single();

    return { data, error };
  }
};
