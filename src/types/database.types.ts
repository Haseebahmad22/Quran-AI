export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      surahs: {
        Row: {
          number: number
          name_ar: string
          name_en: string
          name_transliteration: string
          ayah_count: number
          revelation_type: string
        }
        Insert: {
          number: number
          name_ar: string
          name_en: string
          name_transliteration: string
          ayah_count: number
          revelation_type: string
        }
        Update: {
          number?: number
          name_ar?: string
          name_en?: string
          name_transliteration?: string
          ayah_count?: number
          revelation_type?: string
        }
      }
      ayahs: {
        Row: {
          id: string
          surah_number: number
          ayah_number: number
          text_ar: string
          translation: string
          transliteration: string | null
          audio_url: string | null
        }
        Insert: {
          id?: string
          surah_number: number
          ayah_number: number
          text_ar: string
          translation: string
          transliteration?: string | null
          audio_url?: string | null
        }
        Update: {
          id?: string
          surah_number?: number
          ayah_number?: number
          text_ar?: string
          translation?: string
          transliteration?: string | null
          audio_url?: string | null
        }
      }
      stories: {
        Row: {
          slug: string
          title: string
          summary: string
          body: string
          related_refs: Json | null
          created_at: string
        }
        Insert: {
          slug: string
          title: string
          summary: string
          body: string
          related_refs?: Json | null
          created_at?: string
        }
        Update: {
          slug?: string
          title?: string
          summary?: string
          body?: string
          related_refs?: Json | null
          created_at?: string
        }
      }
      verse_of_the_day: {
        Row: {
          date: string
          surah_number: number
          ayah_number: number
          note: string | null
          created_at: string
        }
        Insert: {
          date: string
          surah_number: number
          ayah_number: number
          note?: string | null
          created_at?: string
        }
        Update: {
          date?: string
          surah_number?: number
          ayah_number?: number
          note?: string | null
          created_at?: string
        }
      }
      user_settings: {
        Row: {
          user_id: string
          translation_id: string
          reciter_id: string
          theme: string
          font_size: number
          updated_at: string
        }
        Insert: {
          user_id: string
          translation_id?: string
          reciter_id?: string
          theme?: string
          font_size?: number
          updated_at?: string
        }
        Update: {
          user_id?: string
          translation_id?: string
          reciter_id?: string
          theme?: string
          font_size?: number
          updated_at?: string
        }
      }
      bookmarks: {
        Row: {
          id: string
          user_id: string
          surah_number: number
          ayah_number: number
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          surah_number: number
          ayah_number: number
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          surah_number?: number
          ayah_number?: number
          created_at?: string
        }
      }
      chat_conversations: {
        Row: {
          id: string
          user_id: string
          title: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          title?: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          title?: string
          created_at?: string
          updated_at?: string
        }
      }
      chat_messages: {
        Row: {
          id: string
          conversation_id: string
          role: 'user' | 'assistant'
          content: string
          cited_refs: Json | null
          created_at: string
        }
        Insert: {
          id?: string
          conversation_id: string
          role: 'user' | 'assistant'
          content: string
          cited_refs?: Json | null
          created_at?: string
        }
        Update: {
          id?: string
          conversation_id?: string
          role?: 'user' | 'assistant'
          content?: string
          cited_refs?: Json | null
          created_at?: string
        }
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}
