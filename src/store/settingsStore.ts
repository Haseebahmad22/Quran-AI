import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

export interface Reciter {
  id: string;
  name: string;
  image?: any;
}

export interface Translation {
  id: string;
  name: string;
}

export const AVAILABLE_RECITERS: Reciter[] = [
  { id: 'ar.alafasy', name: 'Mishary Alafasy', image: require('../../assets/reciters/alafasy.jpg') },
  { id: 'ar.abdulbasitmurattal', name: 'AbdulBasiṭ', image: require('../../assets/reciters/abdulbasit.jpg') },
  { id: 'ar.mahermuaiqly', name: 'Maher Al Muaiqly', image: require('../../assets/reciters/Maher_Al_Mueaqly.png') },
  { id: 'ar.minshawi', name: 'Al-Minshawi', image: require('../../assets/reciters/alminshawi.jpg') },
];

export const AVAILABLE_TRANSLATIONS: Translation[] = [
  { id: 'en.sahih', name: 'Sahih International' },
  { id: 'en.asad', name: 'Muhammad Asad' },
  { id: 'en.yusufali', name: 'Yusuf Ali' },
  { id: 'en.pickthall', name: 'Pickthall' },
];

interface SettingsState {
  reciter: string;
  translation: string;
  isDarkMode: boolean;
  setReciter: (id: string) => void;
  setTranslation: (id: string) => void;
  toggleDarkMode: () => void;
}

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      reciter: 'ar.alafasy',
      translation: 'en.sahih',
      isDarkMode: false,
      setReciter: (id) => set({ reciter: id }),
      setTranslation: (id) => set({ translation: id }),
      toggleDarkMode: () => set((state) => ({ isDarkMode: !state.isDarkMode })),
    }),
    {
      name: 'quran-settings-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
