import { create } from 'zustand';

export interface BookmarkedVerse {
  surahNumber: number;
  surahName: string;
  ayahNumber: number;
  textAr: string;
  translation: string;
}

interface BookmarksState {
  bookmarks: BookmarkedVerse[];
  addBookmark: (verse: BookmarkedVerse) => void;
  removeBookmark: (surahNumber: number, ayahNumber: number) => void;
  isBookmarked: (surahNumber: number, ayahNumber: number) => boolean;
}

export const useBookmarksStore = create<BookmarksState>((set, get) => ({
  bookmarks: [],
  
  addBookmark: (verse) => set((state) => {
    // Avoid duplicates
    if (state.bookmarks.some(b => b.surahNumber === verse.surahNumber && b.ayahNumber === verse.ayahNumber)) {
      return state;
    }
    return { bookmarks: [...state.bookmarks, verse] };
  }),
  
  removeBookmark: (surahNumber, ayahNumber) => set((state) => ({
    bookmarks: state.bookmarks.filter(
      b => !(b.surahNumber === surahNumber && b.ayahNumber === ayahNumber)
    )
  })),

  isBookmarked: (surahNumber, ayahNumber) => {
    return get().bookmarks.some(
      b => b.surahNumber === surahNumber && b.ayahNumber === ayahNumber
    );
  }
}));
