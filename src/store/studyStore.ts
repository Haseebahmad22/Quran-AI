import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

export interface ActivePlan {
  id: string;
  title: string;
  totalDays: number;
  currentDay: number;
  targetDescription: string;
}

interface StudyState {
  activePlan: ActivePlan | null;
  streak: number;
  lastCompletedDate: string | null;
  startPlan: (id: string) => void;
  createCustomPlan: (title: string, days: number, target: string) => void;
  markDayComplete: () => void;
  resetProgress: () => void;
}

export const useStudyStore = create<StudyState>()(
  persist(
    (set, get) => ({
      activePlan: null,
      streak: 0,
      lastCompletedDate: null,

      startPlan: (id: string) => {
        let plan: ActivePlan | null = null;
        if (id === 'khatam-30') {
          plan = {
            id,
            title: '30-Day Khatam (Ramadan Plan)',
            totalDays: 30,
            currentDay: 1,
            targetDescription: '1 Juz (Approx. 20 Pages)',
          };
        } else if (id === 'memorize-kahf') {
          plan = {
            id,
            title: 'Memorize Surah Al-Kahf',
            totalDays: 14,
            currentDay: 1,
            targetDescription: 'Memorize 7-8 Ayahs',
          };
        }

        if (plan) {
          set({ activePlan: plan });
        }
      },

      createCustomPlan: (title: string, days: number, target: string) => {
        set({
          activePlan: {
            id: 'custom-' + Date.now().toString(),
            title,
            totalDays: days,
            currentDay: 1,
            targetDescription: target,
          }
        });
      },

      markDayComplete: () => {
        const state = get();
        const today = new Date().toISOString().split('T')[0];
        
        // Don't double count if already completed today
        if (state.lastCompletedDate === today) return;

        // Check if streak is continuous
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        const yesterdayStr = yesterday.toISOString().split('T')[0];
        
        const newStreak = state.lastCompletedDate === yesterdayStr ? state.streak + 1 : 1;

        if (state.activePlan) {
          const newDay = Math.min(state.activePlan.currentDay + 1, state.activePlan.totalDays);
          set({
            streak: newStreak,
            lastCompletedDate: today,
            activePlan: {
              ...state.activePlan,
              currentDay: newDay,
            }
          });
        } else {
          set({
            streak: newStreak,
            lastCompletedDate: today,
          });
        }
      },

      resetProgress: () => {
        set({
          activePlan: null,
          streak: 0,
          lastCompletedDate: null,
        });
      }
    }),
    {
      name: 'quran-study-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
