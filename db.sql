-- ==============================================================================
-- Qur'an Chat App - Supabase Schema
-- This script sets up the entire database schema, including tables, relationships,
-- and Row Level Security (RLS) policies for Anonymous Auth.
-- ==============================================================================

-- 1. Enable pgcrypto for UUID generation
CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- ==============================================================================
-- CACHED QUR'AN DATA
-- ==============================================================================

-- Table: surahs
CREATE TABLE public.surahs (
  number INTEGER PRIMARY KEY,
  name_ar TEXT NOT NULL,
  name_en TEXT NOT NULL,
  name_transliteration TEXT NOT NULL,
  ayah_count INTEGER NOT NULL,
  revelation_type TEXT NOT NULL
);

-- Table: ayahs
CREATE TABLE public.ayahs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  surah_number INTEGER REFERENCES public.surahs(number) ON DELETE CASCADE,
  ayah_number INTEGER NOT NULL,
  text_ar TEXT NOT NULL,
  translation TEXT NOT NULL,
  transliteration TEXT,
  audio_url TEXT,
  UNIQUE(surah_number, ayah_number)
);

-- Allow read-only access to everyone for cached Qur'an data
ALTER TABLE public.surahs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ayahs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read access on surahs" ON public.surahs FOR SELECT USING (true);
CREATE POLICY "Allow public read access on ayahs" ON public.ayahs FOR SELECT USING (true);

-- ==============================================================================
-- CURATED CONTENT (Stories & Verse of the Day)
-- ==============================================================================

-- Table: stories
CREATE TABLE public.stories (
  slug TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  summary TEXT NOT NULL,
  body TEXT NOT NULL,
  related_refs JSONB, -- Array of { surah: number, startAyah: number, endAyah: number }
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Table: verse_of_the_day
CREATE TABLE public.verse_of_the_day (
  date DATE PRIMARY KEY,
  surah_number INTEGER NOT NULL,
  ayah_number INTEGER NOT NULL,
  note TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Allow read-only access to curated content
ALTER TABLE public.stories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.verse_of_the_day ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read access on stories" ON public.stories FOR SELECT USING (true);
CREATE POLICY "Allow public read access on verse_of_the_day" ON public.verse_of_the_day FOR SELECT USING (true);

-- ==============================================================================
-- USER DATA (Secured by Anonymous Auth)
-- ==============================================================================

-- Table: user_settings
CREATE TABLE public.user_settings (
  user_id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  translation_id TEXT DEFAULT 'en.asad',
  reciter_id TEXT DEFAULT 'ar.alafasy',
  theme TEXT DEFAULT 'light',
  font_size INTEGER DEFAULT 20,
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Table: bookmarks
CREATE TABLE public.bookmarks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  surah_number INTEGER NOT NULL,
  ayah_number INTEGER NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now(),
  UNIQUE(user_id, surah_number, ayah_number)
);

-- Table: chat_conversations
CREATE TABLE public.chat_conversations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  title TEXT DEFAULT 'New Conversation',
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Table: chat_messages
CREATE TABLE public.chat_messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  conversation_id UUID NOT NULL REFERENCES public.chat_conversations(id) ON DELETE CASCADE,
  role TEXT NOT NULL CHECK (role IN ('user', 'assistant')),
  content TEXT NOT NULL,
  cited_refs JSONB, -- Array of { surah: number, ayah: number }
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Enable RLS for user data
ALTER TABLE public.user_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.bookmarks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.chat_conversations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.chat_messages ENABLE ROW LEVEL SECURITY;

-- Policies for user_settings
CREATE POLICY "Users can view own settings" ON public.user_settings FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own settings" ON public.user_settings FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own settings" ON public.user_settings FOR UPDATE USING (auth.uid() = user_id);

-- Policies for bookmarks
CREATE POLICY "Users can view own bookmarks" ON public.bookmarks FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own bookmarks" ON public.bookmarks FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can delete own bookmarks" ON public.bookmarks FOR DELETE USING (auth.uid() = user_id);

-- Policies for chat_conversations
CREATE POLICY "Users can view own conversations" ON public.chat_conversations FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own conversations" ON public.chat_conversations FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own conversations" ON public.chat_conversations FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can delete own conversations" ON public.chat_conversations FOR DELETE USING (auth.uid() = user_id);

-- Policies for chat_messages
-- Messages belong to a conversation, which belongs to a user
CREATE POLICY "Users can view messages in own conversations" ON public.chat_messages FOR SELECT 
  USING (EXISTS (SELECT 1 FROM public.chat_conversations WHERE id = chat_messages.conversation_id AND user_id = auth.uid()));

CREATE POLICY "Users can insert messages in own conversations" ON public.chat_messages FOR INSERT 
  WITH CHECK (EXISTS (SELECT 1 FROM public.chat_conversations WHERE id = chat_messages.conversation_id AND user_id = auth.uid()));

-- ==============================================================================
-- TRIGGERS
-- ==============================================================================

-- Auto-update updated_at for user_settings
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = now();
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_user_settings_modtime
    BEFORE UPDATE ON public.user_settings
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_chat_conversations_modtime
    BEFORE UPDATE ON public.chat_conversations
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();
