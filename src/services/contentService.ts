import { supabase } from '../lib/supabase';
import { Database } from '../types/database.types';

type Story = Database['public']['Tables']['stories']['Row'];
type VerseOfTheDay = Database['public']['Tables']['verse_of_the_day']['Row'];

export const contentService = {
  /**
   * Fetches all curated stories
   */
  async getStories(): Promise<{ data: Story[] | null; error: Error | null }> {
    const { data, error } = await supabase
      .from('stories')
      .select('*')
      .order('created_at', { ascending: false });

    return { data, error };
  },

  /**
   * Fetches a specific story by its slug
   */
  async getStoryBySlug(slug: string): Promise<{ data: Story | null; error: Error | null }> {
    const { data, error } = await supabase
      .from('stories')
      .select('*')
      .eq('slug', slug)
      .single();

    return { data, error };
  },

  /**
   * Fetches the Verse of the Day for a specific date (defaults to today)
   */
  async getVerseOfTheDay(date?: string): Promise<{ data: VerseOfTheDay | null; error: Error | null }> {
    const queryDate = date || new Date().toISOString().split('T')[0];
    
    const { data, error } = await supabase
      .from('verse_of_the_day')
      .select('*')
      .eq('date', queryDate)
      .maybeSingle();

    // If there's no specific verse for today, we might want to fetch the latest one
    if (!data && !error) {
      const { data: latestData, error: latestError } = await supabase
        .from('verse_of_the_day')
        .select('*')
        .order('date', { ascending: false })
        .limit(1)
        .maybeSingle();
        
      return { data: latestData, error: latestError };
    }

    return { data, error };
  }
};
