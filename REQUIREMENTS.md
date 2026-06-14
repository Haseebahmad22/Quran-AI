# Qur'an Chat — MVP Requirements & Technical Specification

**Project:** Qur'an Chat App (Technical Assessment MVP)
**Stack:** React Native (Expo) + Supabase + Vercel (Edge Functions / API layer)
**Target Platform:** iOS device (physical or simulator)
**Reference Product:** Bible Chat (iOS / Android / Web)
**Timeline:** 3 days

---

## 1. Vision & Product Summary

Qur'an Chat is a companion app for Muslims to engage with the Qur'an in a modern, calm, and trustworthy interface. The MVP focuses on four pillars:

1. **Ask** — an AI chat assistant that answers questions about the Qur'an with grounded, cited responses.
2. **Read & Listen** — full access to Qur'an chapters (Surahs) and verses (Ayahs), with Arabic text, translation, transliteration, and audio recitation.
3. **Reflect** — a daily "Verse of the Day" to build a habit of returning to the app.
4. **Discover** — a curated "Stories of the Qur'an" section highlighting the well-known prophetic and historical narratives.

The product should feel **calm, spiritual, and premium** — closer to a meditation/devotional app than a generic chat or utility app. Visual polish is a primary evaluation criterion.

---

## 2. Goals & Non-Goals (MVP Scope)

### In scope for MVP
- AI chat interface for Qur'an-related Q&A, grounded in real verse data (RAG-style: retrieve relevant ayahs, pass to LLM, return cited answer).
- Browse all 114 Surahs, view Ayahs (Arabic + translation + transliteration).
- Audio playback of recitation per Ayah and per Surah.
- Verse of the Day on the home screen, persisted per-day.
- Stories of the Qur'an section (curated list, ~8–10 popular stories e.g. Prophet Yusuf, Musa & Khidr, People of the Cave, Maryam, Prophet Nuh).
- Bookmarking / favoriting verses.
- Search across Surahs and verses (by name, number, or translated text).
- Basic onboarding and a settings screen (translation language, reciter, theme).

### Explicitly out of scope (call out as "future work" in the Loom)
- User accounts / multi-device sync (can use anonymous Supabase auth or local-only storage for MVP).
- Tafsir (deep commentary) — may stub with placeholder or single-source summary.
- Push notifications for daily verse / prayer reminders.
- Offline mode / full Qur'an caching.
- Social features (sharing, comments, community).
- Memorization (Hifz) tools, streaks, gamification.
- Multi-language UI (English only for MVP; translation *content* can still be multi-language).

---

## 3. Tech Stack & Architecture

### 3.1 Frontend
- **React Native via Expo** (managed workflow) — fastest path to a running iOS build via Expo Go or EAS dev build.
- **Navigation:** React Navigation (bottom tabs + stack navigators).
- **State management:** React Query (server state/caching) + lightweight local state (Zustand or Context) for UI/session state.
- **Styling:** a single design-system file (colors, spacing, typography) consumed via a theming hook — see Section 6.
- **Audio:** `expo-av` for streaming recitation playback with a persistent mini-player.

### 3.2 Backend / Data
- **Supabase** as the backend-as-a-service:
  - **Postgres** for: bookmarks, chat history/conversations, cached Surah/Ayah metadata, Stories content, Verse-of-the-Day schedule.
  - **Auth:** Supabase anonymous auth (device-based session) — no email/password flow required for MVP, but architecture should allow upgrading later.
  - **Edge Functions:** host the AI chat endpoint (calls the LLM provider + Qur'an data) so the API key never ships in the client.
  - **Storage:** optional, for cached audio or static story images (can also just link to the Qur'an API's CDN audio URLs directly).

### 3.3 Qur'an Data — Free APIs
Use one or a combination of:
- **AlQuran Cloud API** (`https://alquran.cloud/api`) — Surahs, Ayahs, multiple translations, multiple reciters' audio, no key required.
- **fawazahmed0/quran-api** (CDN-hosted on jsDelivr) — 400+ translations across 90+ languages, no key, good fallback/mirror.
- **quranapi.pages.dev** — no rate limit, verses/chapters/audio/Juz info, good for redundancy.

**Recommendation:** pick **one primary source** (AlQuran Cloud) for the MVP, and design the data layer with a thin adapter so a second source could be swapped in if the primary is rate-limited or down. Cache responses in Supabase Postgres on first fetch to avoid redundant calls and improve perceived performance.

### 3.4 AI Chat Layer
- **Approach:** Retrieval-augmented generation.
  1. User sends a question.
  2. A lightweight retrieval step (keyword/topic match or simple embedding search over cached Ayah translations) pulls 3–6 candidate verses.
  3. Those verses + the user's question are sent to an LLM (e.g., via the Anthropic API or OpenAI API from a Supabase Edge Function).
  4. The LLM responds in a warm, respectful tone, **citing the Surah:Ayah references it used**, and avoids issuing personal religious rulings (fatwas) — it should frame answers as "here's what the Qur'an says" plus general context, and encourage consulting a scholar for personal rulings.
- **System prompt guardrails (must-have):**
  - Always cite Surah name + Ayah number for any verse referenced.
  - Be respectful of differing schools of thought; avoid sectarian bias.
  - Decline to issue personal fatwas; redirect to qualified scholars for those.
  - Keep tone warm, humble, and non-judgmental.
- Conversation history stored in Supabase (`chat_messages` table) keyed by anonymous user/session id.

### 3.5 Deployment
- **Vercel** hosts any web-facing API layer / landing page if needed, and can also host a web build of the Expo app (`expo export:web` or Expo Router web) as a stretch goal to demo without a device.
- **iOS device:** run via Expo Go (fastest) or an EAS development build if native modules require it (e.g., custom audio behavior). Document the exact run steps in the README/Loom.

---

## 4. Functional Requirements

### 4.1 Onboarding
- Splash screen with app branding (logo, name, calm gradient/illustration).
- 1–2 swipeable intro screens: "Ask anything about the Qur'an," "Read & listen to every Surah," "A new verse, every day."
- "Get Started" → creates an anonymous Supabase session, lands on Home.

### 4.2 Home Screen
- **Verse of the Day card** — Arabic text, translation, transliteration toggle, Surah:Ayah reference, "Listen" button, "Save" (bookmark) button, "Ask about this verse" shortcut into chat.
- **Quick actions:** "Ask Qur'an Chat," "Browse Surahs," "Stories," "Your Bookmarks."
- **Continue reading** card if the user has an in-progress Surah.

### 4.3 Qur'an Chat (AI Assistant)
- Chat-style interface (message bubbles, typing indicator).
- Suggested starter prompts (e.g., "What does the Qur'an say about patience?", "Tell me about Surah Al-Kahf", "Explain this verse: 2:255").
- Each AI response that references verses renders them as **tappable verse cards** inline (Arabic + translation + reference), which deep-link to the full Surah view.
- Persistent chat history within a session; "New conversation" action.
- Empty/loading/error states designed (not just functional).

### 4.4 Qur'an Browser (Read & Listen)
- **Surah list screen:** all 114 Surahs, showing number, Arabic name, transliterated name, English meaning, number of Ayahs, revelation type (Meccan/Medinan). Searchable/filterable.
- **Surah detail screen:** scrollable list of Ayahs — each shows Arabic text (proper Arabic typeface), transliteration (toggle), translation, Ayah number, individual "play" and "bookmark" icons.
- **Audio playback:**
  - Play a single Ayah, or play the whole Surah continuously (auto-advance with highlight on current Ayah).
  - Persistent mini-player (play/pause, current Surah:Ayah, progress bar) accessible from any screen.
  - Reciter selectable in Settings (at least 1–2 reciter options from the API).

### 4.5 Verse of the Day
- Deterministic daily selection (e.g., seeded by date so it's consistent across reopens/devices) from a curated pool of meaningful verses, stored in Supabase.
- Surfaced on Home; also accessible via a dedicated "history" or "past verses" list (stretch).

### 4.6 Stories of the Qur'an
- Grid or list of ~8–10 popular stories, each with a title, short illustration/icon, and 1–2 line teaser. Suggested set:
  - Prophet Adam (AS) and the Garden
  - Prophet Nuh (AS) and the Ark
  - Prophet Yusuf (AS) and his brothers
  - Prophet Musa (AS) and Pharaoh
  - Musa (AS) and Al-Khidr
  - The People of the Cave (Ashab al-Kahf)
  - Maryam (AS) and the birth of Isa (AS)
  - Prophet Sulaiman (AS) and the Queen of Sheba
  - The People of the Elephant
  - Prophet Ibrahim (AS) and the idols
- **Story detail screen:** narrative summary written in accessible modern English, with **linked Surah:Ayah references** the user can tap to jump into the Qur'an text for that story (e.g., Surah Yusuf 12:4–101).
- Content can be pre-written and stored in Supabase (`stories` table) — does not need to be AI-generated live.

### 4.7 Search
- Global search (accessible from a tab or header icon): search by Surah name (Arabic/English/transliteration), Surah number, or keyword within translations.
- Results grouped by "Surahs" and "Verses," each tappable to navigate to the right place.

### 4.8 Bookmarks
- "Save" any verse from chat, Surah view, or Verse of the Day.
- Dedicated "Bookmarks" tab/screen listing saved verses with quick access to read/listen/remove.
- Persisted in Supabase, tied to the anonymous session.

### 4.9 Settings
- Translation selection (e.g., Sahih International, Yusuf Ali — whatever the chosen API supports).
- Reciter selection.
- Arabic font size slider.
- Theme: Light / Dark / "Night" (sepia-ish, common in devotional apps).
- About / credits (data source attribution, disclaimer about AI-generated content).

---

## 5. Non-Functional Requirements

- **Performance:** Surah list and chat screen should feel instant; cache Qur'an API responses (Supabase or local React Query cache) to avoid repeat network calls and handle the API being briefly unavailable.
- **Reliability:** graceful fallback/error states if the Qur'an API or LLM call fails (never a blank screen or raw error).
- **Accessibility:** minimum tap target sizes, sufficient color contrast (especially important for Arabic script legibility), dynamic text scaling support.
- **Respectful framing:** any AI disclaimers, "Qur'an Chat AI may make mistakes — verify with a scholar" notices, etc. shown subtly (e.g., small caption near chat input).
- **Data integrity:** Arabic text must use a correct Uthmani-script font; never modify or paraphrase Qur'anic text itself (only translations/AI commentary can be paraphrased).
- **Security:** no API keys (LLM or otherwise) bundled in the client; all sensitive calls proxied via Supabase Edge Functions.

---

## 6. UI/UX Requirements (Hard Criterion)

This is explicitly called out as a major evaluation factor, so design intent matters as much as functionality.

### 6.1 Visual Direction
- **Mood:** calm, spiritual, premium — think warm neutrals, deep greens/golds/teals, soft gradients, generous whitespace. Avoid generic "default Material/iOS" look.
- **Typography:**
  - A proper **Arabic typeface** for Qur'anic text (e.g., an Amiri/Uthmani-style font) — this single detail signals quality more than almost anything else.
  - A clean, warm sans-serif (e.g., Inter, General Sans, or similar) for English UI text.
- **Iconography:** consistent icon set (Lucide or Phosphor), custom-styled, not mismatched defaults.
- **Motion:** subtle transitions (fade/slide between screens, gentle press states, smooth audio progress animation) — avoid jarring instant cuts.

### 6.2 Design System
Define once, reuse everywhere:
- Color palette (primary, secondary, background, surface, text-primary, text-secondary, success/error states, plus a dedicated "Arabic text" color that maximizes legibility).
- Spacing scale (4/8/12/16/24/32).
- Corner radius scale (cards, buttons, chat bubbles).
- Elevation/shadow tokens for cards vs. modals vs. mini-player.
- Component library: Button (primary/secondary/ghost), Card, Chat Bubble (user vs. AI), Verse Card, Tab Bar, Mini Audio Player, Input field, Section Header.

### 6.3 Key Screens to Polish (priority order)
1. **Home** — first impression; Verse of the Day card should feel like a "hero" moment.
2. **Qur'an Chat** — the core differentiator; message bubbles, inline verse cards, and the input area need real care.
3. **Surah detail / reader** — Arabic typography and audio controls are make-or-break here.
4. **Stories list + detail** — opportunity for warmth (illustrations, soft imagery).
5. **Onboarding** — sets the tone; should feel intentional, not an afterthought.

---

## 7. Data Model (Supabase — high level)

| Table | Purpose | Key fields |
|---|---|---|
| `surahs` | Cached Surah metadata | number, name_ar, name_en, name_transliteration, ayah_count, revelation_type |
| `ayahs` | Cached verse text/translation/audio | surah_number, ayah_number, text_ar, translation, transliteration, audio_url |
| `verse_of_the_day` | Curated daily verses | date, surah_number, ayah_number, note (optional reflection) |
| `stories` | Stories of the Qur'an content | slug, title, summary, body, related_refs (array of surah:ayah ranges) |
| `bookmarks` | User-saved verses | user_id (anon), surah_number, ayah_number, created_at |
| `chat_conversations` | Chat sessions | id, user_id, created_at |
| `chat_messages` | Individual messages | conversation_id, role, content, cited_refs, created_at |
| `user_settings` | Per-user preferences | user_id, translation_id, reciter_id, theme, font_size |

---

## 8. 3-Day Build Plan (suggested)

**Day 1 — Foundations**
- Project scaffold (Expo + navigation + design system tokens).
- Supabase project setup (tables, anon auth).
- Qur'an API integration: Surah list + Surah detail + audio playback (core "Read & Listen" working end-to-end).

**Day 2 — AI Chat + Content Sections**
- Edge Function for AI chat (retrieval + LLM call + citation formatting).
- Chat UI with inline verse cards.
- Verse of the Day (Home hero card) + Stories section (list + detail, seeded content).
- Search.

**Day 3 — Polish, Bookmarks, Recording**
- Bookmarks end-to-end.
- Settings screen.
- Full UI polish pass: typography, spacing, motion, empty/error/loading states, dark mode.
- Test full flow on an iOS device.
- Record Loom walkthrough: demo each section, explain key decisions, what was cut, and what's next.

---

## 9. Loom Walkthrough — Suggested Outline
1. Quick intro: what was built and the stack used.
2. Live demo: onboarding → Home (Verse of the Day) → Surah browser + audio → AI Chat with a real question → Stories → Bookmarks → Settings.
3. **Key decisions:** why this AI architecture (RAG + citations), why this Qur'an API, why these design choices.
4. **What was cut and why:** e.g., accounts/sync, tafsir, notifications, multi-language UI.
5. **What's next with more time:** offline caching, real auth, more reciters/translations, richer stories with illustrations, embedding-based search, daily notification for Verse of the Day.

---

## 10. Open Questions / Assumptions to State Up Front
- Assuming anonymous sessions are acceptable for MVP (no email/password).
- Assuming one translation + one reciter is sufficient for MVP, with architecture supporting more later.
- Assuming AI chat responses are informational/educational, not religious rulings — and stating this disclaimer in-app.
- Assuming the chosen free Qur'an API's uptime/rate limits are sufficient for a demo; caching mitigates risk.
