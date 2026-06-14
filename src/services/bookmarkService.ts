import { supabase } from '../lib/supabase';
import { Database } from '../types/database.types';

type Bookmark = Database['public']['Tables']['bookmarks']['Row'];

export const bookmarkService = {
  /**
   * Fetches all bookmarks for the current authenticated user
   */
  async getBookmarks(): Promise<{ data: Bookmark[] | null; error: Error | null }> {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error('Not authenticated');

    const { data, error } = await supabase
      .from('bookmarks')
      .select('*')
      .order('created_at', { ascending: false });

    return { data, error };
  },

  /**
   * Adds a new bookmark for the current user
   */
  async addBookmark(surah_number: number, ayah_number: number) {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error('Not authenticated');

    const { error } = await supabase
      .from('bookmarks')
      .insert({
        user_id: user.id,
        surah_number,
        ayah_number,
      } as any);

    return { error };
  },

  /**
   * Removes a bookmark for the current user
   */
  async removeBookmark(surah_number: number, ayah_number: number) {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error('Not authenticated');

    const { error } = await supabase
      .from('bookmarks')
      .delete()
      .match({ user_id: user.id, surah_number, ayah_number });

    return { error };
  },

  /**
   * Checks if a specific ayah is bookmarked
   */
  async isBookmarked(surah_number: number, ayah_number: number): Promise<boolean> {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return false;

    const { data, error } = await supabase
      .from('bookmarks')
      .select('id')
      .match({ user_id: user.id, surah_number, ayah_number })
      .maybeSingle();

    if (error || !data) return false;
    return true;
  }
};
